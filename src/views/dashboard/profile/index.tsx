import { Container } from '@/components/shared'
import BottomStickyBar from '@/components/template/BottomStickyBar'
import { Button, Card, Input, Select } from '@/components/ui'
import classNames from '@/utils/classNames'
import { toastUtil } from '@/utils/toastUtil'
import { useDesignation } from '@/utils/useDesignation'
import { zodResolver } from '@hookform/resolvers/zod'
import { useEffect, useRef, useState } from 'react'
import { Controller, useForm } from 'react-hook-form'
import { TbArrowNarrowLeft, TbX } from 'react-icons/tb'
import { useNavigate } from 'react-router-dom'
import { ProfileSchema, profileValidationSchema } from './util/schemas'
import { useProfile } from './util/useProfile'
import InputWithSkeleton from '@/components/my_components/InputWithSkeleton'
import { useSessionUser } from '@/store/authStore'
import { useQueryClient } from '@tanstack/react-query'

const ProfilePage = () => {
    const navigate = useNavigate()
    const queryClient = useQueryClient()
    const { isStudent, user } = useDesignation()
    const setUser = useSessionUser((state) => state.setUser)
    const [imagePreview, setImagePreview] = useState<string>('')
    const [signaturePreview, setSignaturePreview] = useState<string>('')
    const fileInputRef = useRef<HTMLInputElement>(null)
    const signatureInputRef = useRef<HTMLInputElement>(null)

    const handleBack = () => {
        navigate(-1)
    }

    const {
        updateProfile: {
            mutate: mutateUpdateProfile,
            isPending: updateProfilePending,
        },
        getDepartments: {
            data: departmentsData,
            isLoading: departmentsLoading,
        },
    } = useProfile()

    // Extract data from React Query responses
    const departments = departmentsData?.data || []

    // Department options from API
    const departmentOptions = departments.map((department) => ({
        value: department.attributes.department_name,
        label: department.attributes.department_name,
    }))

    const {
        control,
        handleSubmit,
        formState: { errors },
        setValue,
    } = useForm<ProfileSchema>({
        defaultValues: {
            id: user?.id?.toString() || '',
            department: '',
            surname: user?.surname || '',
            firstname: user?.firstname || '',
            middlename: user?.middlename || '',
            username: user?.username || '',
            email: user?.email || user?.email_address || '',
            phoneno: user?.phoneno || '',
            address: user?.address || '',
            image: user?.image || '',
            signature: user?.signature || '',
        },
        resolver: zodResolver(profileValidationSchema),
    })

    // Set image and signature preview when user data is loaded
    useEffect(() => {
        if (user?.image) {
            setImagePreview(user.image)
            setValue('image', user.image)
        }
        if (user?.signature && !isStudent) {
            setSignaturePreview(user.signature)
            setValue('signature', user.signature)
        }
    }, [user?.image, user?.signature, setValue, isStudent])

    // Update all form fields when user data is initially loaded
    const [isFormInitialized, setIsFormInitialized] = useState(false)

    useEffect(() => {
        if (user && !isFormInitialized) {
            setValue('id', user.id?.toString() || '')
            setValue('surname', user.surname || '')
            setValue('firstname', user.firstname || '')
            setValue('middlename', user.middlename || '')
            setValue('username', user.username || '')
            setValue('email', user.email || user.email_address || '')
            setValue('phoneno', user.phoneno || '')
            setValue('address', user.address || '')

            setIsFormInitialized(true)
        }
    }, [user, setValue, isFormInitialized])

    // Handle department field separately when both user and department options are available
    useEffect(() => {
        if (
            user &&
            !isStudent &&
            user.department &&
            departmentOptions.length > 0
        ) {
            const matchedDept = departmentOptions.find(
                (dep) =>
                    dep?.label?.toLowerCase() ===
                    user?.department?.toLowerCase(),
            )
            setValue('department', matchedDept?.value || '')
        } else if (user && isStudent) {
            setValue('department', '') // Empty for students
        }
    }, [user, departmentOptions, setValue, isStudent])

    const convertToBase64 = (file: File): Promise<string> => {
        return new Promise((resolve, reject) => {
            const reader = new FileReader()
            reader.readAsDataURL(file)
            reader.onload = () => resolve(reader.result as string)
            reader.onerror = (error) => reject(error)
        })
    }

    const handleImageUpload = async (files: FileList | null) => {
        if (files && files[0]) {
            const file = files[0]
            try {
                const base64String = await convertToBase64(file)
                setValue('image', base64String)
                setImagePreview(URL.createObjectURL(file))
            } catch (error) {
                console.error('Error converting image to base64:', error)
                toastUtil(
                    'Image Upload Failed',
                    'Failed to process image',
                    'danger',
                )
            }
        }
    }

    const handleSignatureUpload = async (files: FileList | null) => {
        if (files && files[0]) {
            const file = files[0]
            try {
                const base64String = await convertToBase64(file)
                setValue('signature', base64String)
                setSignaturePreview(URL.createObjectURL(file))
            } catch (error) {
                console.error('Error converting signature to base64:', error)
                toastUtil(
                    'Signature Upload Failed',
                    'Failed to process signature',
                    'danger',
                )
            }
        }
    }

    const handleRemoveImage = () => {
        setValue('image', '')
        setImagePreview('')
        if (fileInputRef.current) {
            fileInputRef.current.value = ''
        }
    }

    const handleRemoveSignature = () => {
        setValue('signature', '')
        setSignaturePreview('')
        if (signatureInputRef.current) {
            signatureInputRef.current.value = ''
        }
    }

    const handleUpdate = (values: ProfileSchema) => {
        // For students, ensure signature and department are empty
        const updatePayload = {
            ...values,
            signature: isStudent ? '' : values.signature,
            department: isStudent ? '' : values.department,
        }

        mutateUpdateProfile(updatePayload, {
            onSuccess: () => {
                // Invalidate and refetch user-related queries
                queryClient.invalidateQueries({ queryKey: ['sessionUser'] })

                // Update the user in the session store
                setUser({
                    ...user,
                    ...updatePayload,
                })

                toastUtil(
                    'Profile Updated',
                    'Profile updated successfully',
                    'success',
                )
                navigate(-1) // Go back to previous page
            },
            //eslint-disable-next-line
            onError: (err: any) => {
                console.log({ err })
                const errorMessage =
                    err?.response?.data?.message ||
                    err?.message ||
                    'Profile update failed'
                toastUtil('Profile Not Updated', errorMessage, 'danger')
            },
        })
    }

    const renderInputField = (
        name: keyof ProfileSchema,
        label: string,
        placeholder: string,
        transform?: (val: string) => string,
        pattern?: RegExp,
        readOnly?: boolean,
        type: string = 'text',
    ) => (
        <Controller
            name={name}
            control={control}
            render={({ field }) => (
                <div className="flex flex-col space-y-3">
                    <p
                        className="whitespace-nowrap"
                        dangerouslySetInnerHTML={{
                            __html: label.replace(
                                /\*/g,
                                '<span class="text-red-500">*</span>',
                            ),
                        }}
                    ></p>
                    <InputWithSkeleton loading={updateProfilePending}>
                        <Input
                            type={type}
                            placeholder={placeholder}
                            value={field.value}
                            className={classNames({
                                'ring ring-red-500 focus:ring focus:ring-red-500':
                                    errors[name],
                                'bg-gray-100 text-gray-400 cursor-not-allowed':
                                    readOnly,
                            })}
                            readOnly={readOnly}
                            onChange={(e) => {
                                let value = e.target.value
                                if (transform) value = transform(value)
                                if (pattern && !pattern.test(value)) return
                                field.onChange(value)
                            }}
                        />
                        {errors[name]?.message && (
                            <p className="text-[13px] text-red-600 mt-[10px] whitespace-nowrap">
                                {errors[name]?.message}
                            </p>
                        )}
                    </InputWithSkeleton>
                </div>
            )}
        />
    )

    const renderPhoneField = (
        name: keyof ProfileSchema,
        label: string,
        placeholder: string,
    ) => (
        <Controller
            name={name}
            control={control}
            render={({ field }) => (
                <div className="flex flex-col space-y-3">
                    <p
                        className="whitespace-nowrap"
                        dangerouslySetInnerHTML={{
                            __html: label.replace(
                                /\*/g,
                                '<span class="text-red-500">*</span>',
                            ),
                        }}
                    ></p>
                    <InputWithSkeleton loading={updateProfilePending}>
                        <Input
                            type="tel"
                            placeholder={placeholder}
                            value={field.value}
                            className={classNames({
                                'ring ring-red-500 focus:ring focus:ring-red-500':
                                    errors[name],
                            })}
                            onChange={(e) => {
                                let value = e.target.value

                                // Allow empty value
                                if (value === '') {
                                    field.onChange('')
                                    return
                                }

                                // Ensure it always starts with +234 when not empty
                                if (!value.startsWith('+234')) {
                                    if (value.startsWith('234')) {
                                        value = '+' + value
                                    } else if (value.startsWith('0')) {
                                        value = '+234' + value.slice(1)
                                    } else {
                                        value = '+234' + value
                                    }
                                }

                                // Remove any non-digit characters except the + at the beginning
                                value = value.replace(/(?!^\+)[^\d]/g, '')

                                // Limit to +234 + 10 digits
                                if (value.length > 14) {
                                    value = value.slice(0, 14)
                                }

                                field.onChange(value)
                            }}
                        />
                        {errors[name]?.message && (
                            <p className="text-[13px] text-red-600 mt-[10px] whitespace-nowrap">
                                {errors[name]?.message}
                            </p>
                        )}
                    </InputWithSkeleton>
                </div>
            )}
        />
    )

    const renderSelectField = (
        name: keyof ProfileSchema,
        label: string,
        placeholder: string,
        options: { value: string; label: string }[],
        loading?: boolean,
    ) => (
        <Controller
            name={name}
            control={control}
            render={({ field }) => (
                <div className="flex flex-col space-y-3">
                    <p
                        className="whitespace-nowrap"
                        dangerouslySetInnerHTML={{
                            __html: label.replace(
                                /\*/g,
                                '<span class="text-red-500">*</span>',
                            ),
                        }}
                    ></p>
                    <InputWithSkeleton
                        loading={loading || updateProfilePending}
                    >
                        <Select
                            placeholder={placeholder}
                            value={options.find(
                                (option) => option.value === field.value,
                            )}
                            options={options}
                            className={classNames({
                                'ring ring-red-500 focus:ring focus:ring-red-500':
                                    errors[name],
                            })}
                            onChange={(selectedOption) => {
                                field.onChange(
                                    selectedOption ? selectedOption.value : '',
                                )
                            }}
                        />
                        {errors[name]?.message && (
                            <p className="text-[13px] text-red-600 mt-[10px] whitespace-nowrap">
                                {errors[name]?.message}
                            </p>
                        )}
                    </InputWithSkeleton>
                </div>
            )}
        />
    )

    console.log({
        user,
    })

    return (
        <Container>
            <form className="" onSubmit={handleSubmit(handleUpdate)}>
                <div className="min-h-[calc(80vh-80px)]">
                    <Card className="">
                        <div className="space-y-8">
                            {/* Personal Information Section */}
                            <div>
                                <h3 className="text-lg font-bold mb-4">
                                    Personal Information
                                </h3>
                                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                                    {renderInputField(
                                        'firstname',
                                        'First Name*',
                                        'Enter First Name',
                                        (val) =>
                                            val.charAt(0).toUpperCase() +
                                            val.slice(1),
                                    )}
                                    {renderInputField(
                                        'surname',
                                        'Last Name*',
                                        'Enter Last Name',
                                        (val) =>
                                            val.charAt(0).toUpperCase() +
                                            val.slice(1),
                                    )}
                                    {renderInputField(
                                        'middlename',
                                        'Middle Name',
                                        'Enter Middle Name',
                                        (val) =>
                                            val.charAt(0).toUpperCase() +
                                            val.slice(1),
                                    )}
                                    {renderInputField(
                                        'username',
                                        'Username*',
                                        'Enter Username',
                                        undefined,
                                        undefined,
                                        true, // Username is read-only
                                    )}
                                    {renderInputField(
                                        'email',
                                        'Email*',
                                        'Enter Email Address',
                                        undefined,
                                        undefined,
                                        false,
                                        'email',
                                    )}
                                    {renderPhoneField(
                                        'phoneno',
                                        'Phone Number',
                                        'Enter Phone Number (+234xxxxxxxxx)',
                                    )}
                                </div>
                                <div className="mt-5">
                                    {renderInputField(
                                        'address',
                                        'Address',
                                        'Enter Address',
                                    )}
                                </div>
                            </div>

                            {/* Work Information Section - Hidden for students */}
                            {!isStudent && (
                                <div>
                                    <h3 className="text-lg font-semibold mb-4">
                                        Work Information
                                    </h3>
                                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                                        {renderSelectField(
                                            'department',
                                            'Department*',
                                            'Select Department',
                                            departmentOptions,
                                            departmentsLoading,
                                        )}
                                    </div>
                                </div>
                            )}

                            {/* Profile Image Section */}
                            <div>
                                <h3 className="text-lg font-semibold mb-4">
                                    Profile Image
                                </h3>
                                <div className="flex flex-col space-y-3">
                                    <p className="whitespace-nowrap">
                                        Profile Image
                                    </p>
                                    <div className="flex flex-col space-y-[20px]">
                                        <div className="flex items-center space-x-4">
                                            <input
                                                ref={fileInputRef}
                                                type="file"
                                                accept="image/*"
                                                className="block w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-blue-50 file:cursor-pointer file:text-blue-900 hover:file:bg-blue-100"
                                                onChange={(e) =>
                                                    handleImageUpload(
                                                        e.target.files,
                                                    )
                                                }
                                            />
                                        </div>
                                        {imagePreview && (
                                            <div className="relative inline-block w-fit">
                                                <img
                                                    src={imagePreview}
                                                    alt="Preview"
                                                    className="w-32 h-32 object-cover rounded-lg border"
                                                />
                                                <button
                                                    type="button"
                                                    className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full z-10 flex items-center justify-center w-6 h-6 hover:bg-red-600 transition-colors"
                                                    onClick={handleRemoveImage}
                                                >
                                                    <TbX size={14} />
                                                </button>
                                            </div>
                                        )}
                                    </div>
                                </div>
                            </div>

                            {/* Signature Section - Hidden for students */}
                            {!isStudent && (
                                <div>
                                    <h3 className="text-lg font-semibold mb-4">
                                        Signature
                                    </h3>
                                    <div className="flex flex-col space-y-3">
                                        <p className="whitespace-nowrap">
                                            Signature
                                        </p>
                                        <div className="flex flex-col space-y-[20px]">
                                            <div className="flex items-center space-x-4">
                                                <input
                                                    ref={signatureInputRef}
                                                    type="file"
                                                    accept="image/*"
                                                    className="block w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-blue-50 file:cursor-pointer file:text-blue-900 hover:file:bg-blue-100"
                                                    onChange={(e) =>
                                                        handleSignatureUpload(
                                                            e.target.files,
                                                        )
                                                    }
                                                />
                                            </div>
                                            {signaturePreview && (
                                                <div className="relative inline-block w-fit">
                                                    <img
                                                        src={signaturePreview}
                                                        alt="Signature Preview"
                                                        className="w-32 h-32 object-cover rounded-lg border"
                                                    />
                                                    <button
                                                        type="button"
                                                        className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full z-10 flex items-center justify-center w-6 h-6 hover:bg-red-600 transition-colors"
                                                        onClick={
                                                            handleRemoveSignature
                                                        }
                                                    >
                                                        <TbX size={14} />
                                                    </button>
                                                </div>
                                            )}
                                        </div>
                                    </div>
                                </div>
                            )}
                        </div>
                    </Card>
                </div>
                <BottomStickyBar>
                    <Container>
                        <div className="flex items-center justify-between px-4 md:px-8">
                            <Button
                                className="ltr:mr-3 rtl:ml-3"
                                type="button"
                                variant="default"
                                icon={<TbArrowNarrowLeft />}
                                onClick={handleBack}
                            >
                                Back
                            </Button>
                            <div className="flex items-center">
                                <Button
                                    variant="solid"
                                    type="submit"
                                    className="w-fit md:min-w-[200px]"
                                    loading={updateProfilePending}
                                >
                                    Update
                                </Button>
                            </div>
                        </div>
                    </Container>
                </BottomStickyBar>
            </form>
        </Container>
    )
}

export default ProfilePage
