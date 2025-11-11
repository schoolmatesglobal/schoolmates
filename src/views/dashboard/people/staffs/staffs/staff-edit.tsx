import InputWithSkeleton from '@/components/my_components/InputWithSkeleton'
import BottomStickyBar from '@/components/template/BottomStickyBar'
import { Button, Card, Input, Select } from '@/components/ui'
import classNames from '@/utils/classNames'
import { toastUtil } from '@/utils/toastUtil'
import { useDesignation } from '@/utils/useDesignation'
import { zodResolver } from '@hookform/resolvers/zod'
import { useEffect, useRef, useState } from 'react'
import { Controller, useForm, useWatch } from 'react-hook-form'
import { TbArrowNarrowLeft, TbX } from 'react-icons/tb'
import { useNavigate, useParams } from 'react-router-dom'
import { StaffSchema, createStaffValidationSchema } from './util/schemas'
import { useStaffs } from './util/useStaffs'

const StaffEditPage = () => {
    const { id } = useParams()
    const navigate = useNavigate()
    const { isPreSchool } = useDesignation()
    const [imagePreview, setImagePreview] = useState<string>('')
    const fileInputRef = useRef<HTMLInputElement>(null)
    const {
        // getStaffs: { data: staffs, isFetching: fetchingStaffs },
        getStaffById: { data: filteredStaff, isLoading: fetchingStaffById },
        updateStaff: {
            mutate: mutateUpdateStaff,
            isPending: updateStaffPending,
        },
        getRoles: { data: rolesData, isLoading: rolesLoading },
        getDepartments: {
            data: departmentsData,
            isLoading: departmentsLoading,
        },
        getCampuses: { data: campusesData, isLoading: campusesLoading },
        getClasses: { data: classesData, isLoading: classesLoading },
        getPreschools: { data: preschoolsData, isLoading: preschoolsLoading },
        user: currentUser,
    } = useStaffs()

    // const filteredStaff = staffs?.filteredStaff(id)

    // Extract data from React Query responses
    const roles = rolesData?.data || []
    const departments = departmentsData?.data || []
    const campuses = campusesData?.data || []
    const preClasses = preschoolsData?.preschoolList || []
    const classes = classesData?.data || []

    const allClasses = isPreSchool ? preClasses : classes
    const allClassesLoading = preschoolsLoading || classesLoading

    const allLoading =
        rolesLoading ||
        departmentsLoading ||
        campusesLoading ||
        allClassesLoading ||
        updateStaffPending ||
        fetchingStaffById
    // fetchingStaffs

    // Function to filter role options based on current user's designation level
    const getFilteredRoleOptions = () => {
        const currentUserDesignationId = currentUser?.designation_id

        // All available roles (excluding students)
        const allRoles = [
            {
                value: '6',
                label: 'Superadmin',
                level: 6,
            },
            {
                value: '3',
                label: 'Principal',
                level: 5,
            },
            {
                value: '2',
                label: 'Account',
                level: 4,
            },
            {
                value: '1',
                label: 'Admin',
                level: 3,
            },
            {
                value: '4',
                label: 'Teacher',
                level: 2,
            },
        ]

        // If no current user designation, return empty array
        if (!currentUserDesignationId) return []

        // Role hierarchy: 6=Superadmin > 3=Principal > 2=Account > 1=Admin > 4=Teacher > 7=Student
        const roleHierarchy = {
            '6': 6, // Superadmin
            '3': 5, // Principal
            '2': 4, // Account
            '1': 3, // Admin
            '4': 2, // Teacher
            '7': 1, // Student
        }

        const currentUserLevel = roleHierarchy[currentUserDesignationId] || 0

        // Filter roles: user can assign roles with equal or lower level
        // Special case: Admin (level 3) can also see Account (level 4)
        return allRoles
            .filter((role) => {
                const roleLevel = roleHierarchy[role.value] || 0
                // Admin can see Account role in addition to equal/lower roles
                if (currentUserLevel === 3 && role.value === '2') {
                    // Admin can see Account
                    return true
                }
                return currentUserLevel >= roleLevel
            })
            .map((role) => ({
                value: role.value,
                label: role.label,
            }))
    }

    // Role options filtered based on current user's designation
    const roleOptions = getFilteredRoleOptions()

    // Department options from API
    const departmentOptions = departments.map((department) => ({
        value: department.attributes.department_name,
        // value: department.id,
        label: department.attributes.department_name,
    }))

    const teacherTypeOptions = [
        {
            value: 'subject teacher',
            label: 'Subject teacher',
        },
        {
            value: 'class teacher',
            label: 'Class teacher',
        },
    ]

    const genderOptions = [
        {
            value: 'male',
            label: 'Male',
        },
        {
            value: 'female',
            label: 'Female',
        },
    ]

    // Campus options from API
    const campusOptions =
        campuses?.map((campus) => ({
            value: campus?.attributes?.name,
            label: campus?.attributes?.name,
        })) || []

    // Class options from API
    const classOptions =
        allClasses?.map((classItem) => ({
            value: classItem?.attributes?.class_name ?? classItem?.name,
            label: classItem?.attributes?.class_name ?? classItem?.name,
        })) || []

    const classOptions2 =
        allClasses?.map((classItem) => ({
            value: classItem?.name,
            label: classItem?.name,
        })) || []

    const allClassOptions = isPreSchool ? classOptions2 : classOptions

    const dept = departmentOptions.find(
        (dep) =>
            dep?.label?.toLowerCase() ===
            filteredStaff?.department?.toLowerCase(),
    )

    const {
        control,
        handleSubmit,
        formState: { errors },
        setValue,
        getValues,
    } = useForm<StaffSchema>({
        defaultValues: {
            designation_id: filteredStaff?.designation_id || '',
            teacher_type: filteredStaff?.teacher_type || '',
            department: dept?.value || '',
            surname: filteredStaff?.surname || '',
            firstname: filteredStaff?.firstname || '',
            middlename: filteredStaff?.middlename || '',
            username: filteredStaff?.username || '',
            email: filteredStaff?.email || '',
            phoneno: filteredStaff?.phoneno || '',
            address: filteredStaff?.address || '',
            gender: filteredStaff?.gender || '',
            campus: filteredStaff?.campus || '',
            class_assigned: filteredStaff?.class_assigned || '',
        },
        resolver: zodResolver(createStaffValidationSchema(false)),
    })

    // Watch the selected role to conditionally show teacher type
    const selectedRole = useWatch({ control, name: 'designation_id' })
    const selectedRoleData = roles.find((role) => role.id === selectedRole)
    const isTeacherRole = selectedRoleData?.attributes.designation_name
        ?.toLowerCase()
        .includes('teacher') as boolean

    // Update validation schema when role changes
    useEffect(() => {
        const newSchema = createStaffValidationSchema(isTeacherRole)
        // Re-validate the form with the new schema
        control._options.resolver = zodResolver(newSchema)
    }, [isTeacherRole, control])

    // Set image preview when staff data is loaded
    useEffect(() => {
        if (filteredStaff?.image) {
            setImagePreview(filteredStaff.image)
            setValue('image', filteredStaff.image)
        }
    }, [filteredStaff?.image, setValue])

    // Update all form fields when staff data is initially loaded
    const [isFormInitialized, setIsFormInitialized] = useState(false)

    useEffect(() => {
        if (filteredStaff && !isFormInitialized) {
            setValue('designation_id', filteredStaff.designation_id || '')
            setValue('teacher_type', filteredStaff.teacher_type || '')
            setValue('surname', filteredStaff.surname || '')
            setValue('firstname', filteredStaff.firstname || '')
            setValue('middlename', filteredStaff.middlename || '')
            setValue('username', filteredStaff.username || '')
            setValue('email', filteredStaff.email || '')
            setValue('phoneno', filteredStaff.phoneno || '')
            setValue('address', filteredStaff.address || '')
            setValue('campus', filteredStaff.campus || '')
            setValue('class_assigned', filteredStaff.class_assigned || '')

            // Handle department field with options matching
            if (filteredStaff.department && departmentOptions.length > 0) {
                const matchedDept = departmentOptions.find(
                    (dep) =>
                        dep?.label?.toLowerCase() ===
                        filteredStaff?.department?.toLowerCase(),
                )
                setValue('department', matchedDept?.value || '')
            }

            setIsFormInitialized(true)
        }
    }, [filteredStaff, departmentOptions, setValue, isFormInitialized])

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

    const handleRemoveImage = () => {
        setValue('image', '')
        setImagePreview('')
        if (fileInputRef.current) {
            fileInputRef.current.value = ''
        }
    }

    const handleUpdate = (values: StaffSchema) => {
        // Remove username from the payload to prevent updates
        // eslint-disable-next-line
        const { username, ...updatePayload } = values

        mutateUpdateStaff(
            { id, ...updatePayload },
            {
                onSuccess: () => {
                    // Refetch staff data to ensure fresh data when navigating back
                    // refetchStaffs()
                    toastUtil(
                        'Staff Updated',
                        'Staff updated successfully',
                        'success',
                    )
                    navigate('/people/staffs/staffs')
                },
                //eslint-disable-next-line
                onError: (err: any) => {
                    console.log({ err })
                    const errorMessage =
                        err?.response?.data?.message ||
                        err?.message ||
                        'Staff update failed'
                    toastUtil('Staff Not Updated', errorMessage, 'danger')
                },
            },
        )
    }

    const renderInputField = (
        name: keyof StaffSchema,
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
                    <InputWithSkeleton loading={allLoading}>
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
        name: keyof StaffSchema,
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
                    <InputWithSkeleton
                        loading={fetchingStaffById || updateStaffPending}
                    >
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
                                    value = '+234'
                                }

                                // Only allow numbers after +234
                                const phoneNumber = value.slice(4) // Remove +234
                                const numbersOnly = phoneNumber.replace(
                                    /[^0-9]/g,
                                    '',
                                )

                                // Limit to 10 digits after +234
                                const limitedNumbers = numbersOnly.slice(0, 10)

                                const finalValue = '+234' + limitedNumbers
                                field.onChange(finalValue)
                            }}
                            onKeyDown={(e) => {
                                const cursorPosition =
                                    e.currentTarget.selectionStart || 0
                                const currentValue = e.currentTarget.value

                                // Allow clearing the entire field
                                if (
                                    currentValue === '+234' &&
                                    e.key === 'Backspace'
                                ) {
                                    e.preventDefault()
                                    field.onChange('')
                                    return
                                }

                                // Prevent deletion of +234 prefix when there are digits after it
                                if (
                                    currentValue.length > 4 &&
                                    cursorPosition <= 4 &&
                                    (e.key === 'Backspace' ||
                                        e.key === 'Delete')
                                ) {
                                    e.preventDefault()
                                }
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
        name: keyof StaffSchema,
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
                        loading={
                            loading || fetchingStaffById || updateStaffPending
                        }
                    >
                        <Select
                            placeholder={placeholder}
                            value={options.find(
                                (option) => option.value === field.value,
                            )}
                            className={classNames({
                                'ring ring-red-500 rounded-[10px] focus:ring focus:ring-red-500':
                                    errors[name],
                            })}
                            options={options}
                            onChange={(option) => {
                                field.onChange(option?.value || '')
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

    const handleBack = () => {
        navigate('/people/staffs/staffs')
    }

    console.log({
        filteredStaff,
        // staffs,
        id,
        roleOptions,
        departmentOptions,
        dept,
        getValues: getValues(),
        roles,
        allClassOptions,
        classOptions2,
        classOptions,
        allClasses,
        preClasses,
        classes,
        // Superadmin
    })

    return (
        <form className="" onSubmit={handleSubmit(handleUpdate)}>
            <div className="min-h-[calc(80vh-80px)]">
                <Card className="">
                    <div className="space-y-8">
                        <div>
                            <h3 className="text-lg font-bold text-gray-900 mb-4">
                                Personal Information
                            </h3>
                            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                                {renderInputField(
                                    'firstname',
                                    'First Name *',
                                    'Enter First Name',
                                )}
                                {renderInputField(
                                    'surname',
                                    'Last Name *',
                                    'Enter Last Name',
                                )}
                                {renderInputField(
                                    'middlename',
                                    'Middle Name *',
                                    'Enter Middle Name',
                                )}
                                {renderInputField(
                                    'username',
                                    'Username *',
                                    'Enter Username',
                                    undefined,
                                    undefined,
                                    true, // readOnly
                                )}
                                {renderInputField(
                                    'email',
                                    'Email *',
                                    'Enter Email Address',
                                    undefined,
                                    undefined,
                                    false,
                                    'email',
                                )}
                                {renderPhoneField(
                                    'phoneno',
                                    'Phone Number',
                                    'Enter Phone Number',
                                )}
                            </div>
                            <div className="mt-5 grid grid-cols-1 md:grid-cols-3 gap-4">
                                <div className="md:col-span-1">
                                    {renderSelectField(
                                        'gender',
                                        'Gender *',
                                        'Select Gender',
                                        genderOptions,
                                    )}
                                </div>
                                <div className="md:col-span-2">
                                    {renderInputField(
                                        'address',
                                        'Address',
                                        'Enter Address',
                                    )}
                                </div>
                            </div>
                        </div>

                        <div>
                            <h3 className="text-lg font-medium text-gray-900 mb-4">
                                Work Information
                            </h3>
                            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                                {renderSelectField(
                                    'designation_id',
                                    'Role *',
                                    'Select Role',
                                    roleOptions,
                                    rolesLoading,
                                )}
                                {renderSelectField(
                                    'department',
                                    'Department *',
                                    'Select Department',
                                    departmentOptions,
                                    departmentsLoading,
                                )}
                                {renderSelectField(
                                    'campus',
                                    'Campus *',
                                    'Select Campus',
                                    campusOptions,
                                    campusesLoading,
                                )}
                                {isTeacherRole && (
                                    <>
                                        {renderSelectField(
                                            'teacher_type',
                                            'Teacher Type *',
                                            'Select Teacher Type',
                                            teacherTypeOptions,
                                        )}
                                    </>
                                )}
                                {isTeacherRole &&
                                    renderSelectField(
                                        'class_assigned',
                                        'Class Assigned *',
                                        'Select Class Assigned',
                                        allClassOptions,
                                        allClassesLoading,
                                    )}
                            </div>
                        </div>

                        {/* Image Upload Section */}
                        <div>
                            <h3 className="text-lg font-semibold mb-4">
                                Staff Image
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
                    </div>
                </Card>
            </div>
            <BottomStickyBar>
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
                            loading={updateStaffPending}
                        >
                            Update
                        </Button>
                    </div>
                </div>
            </BottomStickyBar>
        </form>
    )
}

export default StaffEditPage
