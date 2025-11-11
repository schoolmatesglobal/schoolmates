import InputWithSkeleton from '@/components/my_components/InputWithSkeleton'
import BottomStickyBar from '@/components/template/BottomStickyBar'
import Button from '@/components/ui/Button'
import Card from '@/components/ui/Card'
import Input from '@/components/ui/Input'
import Select from '@/components/ui/Select'
import classNames from '@/utils/classNames'
import { toastUtil } from '@/utils/toastUtil'
import { useDesignation } from '@/utils/useDesignation'
import { zodResolver } from '@hookform/resolvers/zod'
import { useEffect, useRef, useState } from 'react'
import { Controller, useForm } from 'react-hook-form'
import { TbArrowNarrowLeft, TbX } from 'react-icons/tb'
import { useNavigate } from 'react-router-dom'
import { z } from 'zod'
import { useStudents } from './util/useStudents'

// Validation schema for student creation
const studentSchema = z.object({
    surname: z.string().min(1, 'Surname is required'),
    firstname: z.string().min(1, 'First name is required'),
    middlename: z.string().min(1, 'Middle name is required'),
    admission_number: z.string().min(1, 'Admission number is required'),
    genotype: z.string().optional().or(z.literal('')),
    blood_group: z.string().optional().or(z.literal('')),
    gender: z.string().min(1, 'Gender is required'),
    dob: z.string().min(1, 'Date of birth is required'),
    nationality: z.string().optional().or(z.literal('')),
    state: z.string().optional().or(z.literal('')),
    session_admitted: z.string().min(1, 'Session admitted is required'),
    class: z.string().min(1, 'Class is required'),
    present_class: z.string().min(1, 'Present class is required'),
    sub_class: z.string().optional(),
    image: z.string().optional(),
    home_address: z.string().optional(),
    phone_number: z.string().optional().or(z.literal('')),
    email_address: z.string().email('Invalid email address'),
    campus: z.string().min(1, 'Campus is required'),
})

type StudentFormData = z.infer<typeof studentSchema>

const StudentCreatePage = () => {
    const navigate = useNavigate()
    const [imagePreview, setImagePreview] = useState<string | null>(null)
    const fileInputRef = useRef<HTMLInputElement>(null)
    const { isPreSchool } = useDesignation()

    const {
        // campuses,
        // campusesLoading,
        getCampuses: { data: campusesData, isLoading: campusesLoading },
        getAcademicPeriod: {
            data: academicPeriods,
            isLoading: academicPeriodsLoading,
        },
        // allClasses,
        // allClassesLoading,
        getClasses: { data: classesData, isLoading: classesLoading },
        getPreschools: { data: preschoolsData, isLoading: preschoolsLoading },
        addStudent: { isPending: postStudentPending, mutateAsync: postStudent },
        getAdmissionNoSettings,
    } = useStudents()

    const academicPds = academicPeriods || []

    const campuses = campusesData?.data || []
    const preClasses = preschoolsData?.preschoolList || []
    const classes = classesData?.data || []

    const allClasses = isPreSchool ? preClasses : classes
    const allClassesLoading = preschoolsLoading || classesLoading

    const allLoading =
        campusesLoading ||
        classesLoading ||
        preschoolsLoading ||
        postStudentPending ||
        allClassesLoading

    // Fetch admission number settings on component mount
    useEffect(() => {
        getAdmissionNoSettings.refetch()
    }, [getAdmissionNoSettings])

    // Check if auto-generate is enabled
    const isAutoGenerate =
        getAdmissionNoSettings.data?.data?.auto_generate || false

    const {
        handleSubmit,
        formState: { errors },
        setValue,
        control,
    } = useForm<StudentFormData>({
        resolver: zodResolver(studentSchema),
        defaultValues: {
            nationality: 'Nigeria',
            blood_group: 'A+',
            surname: '',
            firstname: '',
            middlename: '',
            admission_number: '',
            genotype: '',
            gender: '',
            dob: '',
            state: '',
            session_admitted: '',
            class: '',
            present_class: '',
            sub_class: '',
            image: '',
            home_address: '',
            phone_number: '',
            email_address: '',
            campus: '',
        },
    })

    const convertToBase64 = (file: File): Promise<string> => {
        return new Promise((resolve, reject) => {
            const reader = new FileReader()
            reader.readAsDataURL(file)
            reader.onload = () => resolve(reader.result as string)
            reader.onerror = (error) => reject(error)
        })
    }

    const handleCreate = async (data: StudentFormData) => {
        try {
            let imageBase64 = ''

            // Convert image to base64 if exists
            if (fileInputRef.current?.files?.[0]) {
                imageBase64 = await convertToBase64(
                    fileInputRef.current.files[0],
                )
            }

            const payload = {
                surname: data.surname,
                firstname: data.firstname,
                middlename: data.middlename,
                admission_number: data.admission_number,
                genotype: data.genotype,
                blood_group: data.blood_group,
                gender: data.gender,
                dob: data.dob,
                nationality: data.nationality,
                state: data.state,
                session_admitted: data.session_admitted,
                class: data.class,
                present_class: data.present_class,
                sub_class: data.sub_class || '',
                image: imageBase64,
                home_address: data.home_address || '',
                phone_number: data.phone_number,
                email_address: data.email_address,
                campus: data.campus,
                password: '12345678',
                password_confirmation: '12345678',
            }

            await postStudent(payload)
            toastUtil('Success', 'Student created successfully!', 'success')
            navigate('/people/students/students')
        } catch (error) {
            console.error('Error creating student:', error)
            const apiMessage =
                // eslint-disable-next-line @typescript-eslint/no-explicit-any
                (error as any)?.response?.data?.message || 'Failed to create student'
            toastUtil('Error', apiMessage, 'danger')
            
        }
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
        // Clear the file input value
        if (fileInputRef.current) {
            fileInputRef.current.value = ''
        }
    }

    const renderInputField = (
        name: keyof StudentFormData,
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
        name: keyof StudentFormData,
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
                    <InputWithSkeleton loading={allLoading}>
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
        name: keyof StudentFormData,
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
                    <InputWithSkeleton loading={allLoading}>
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
                            isDisabled={loading}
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

    // Campus options from API
    const campusOptions =
        campuses
            ?.map((campus) => ({
                value: campus?.attributes?.name || '',
                label: campus?.attributes?.name || '',
            }))
            .filter((option) => option.value && option.label) || []

    // Class options from API
    const classOptions =
        allClasses
            ?.map((classItem) => ({
                value: classItem?.attributes?.class_name ?? classItem?.name,
                label: classItem?.attributes?.class_name ?? classItem?.name,
            }))
            .filter((option) => option.value && option.label) || []

    const genderOptions = [
        { value: 'male', label: 'Male' },
        { value: 'female', label: 'Female' },
    ]

    const genotypeOptions = [
        { value: 'AA', label: 'AA' },
        { value: 'AS', label: 'AS' },
        { value: 'SS', label: 'SS' },
        { value: 'AC', label: 'AC' },
        { value: 'SC', label: 'SC' },
        { value: 'CC', label: 'CC' },
    ]

    const bloodGroupOptions = [
        { value: 'A+', label: 'A+' },
        { value: 'A-', label: 'A-' },
        { value: 'B+', label: 'B+' },
        { value: 'B-', label: 'B-' },
        { value: 'AB+', label: 'AB+' },
        { value: 'AB-', label: 'AB-' },
        { value: 'O+', label: 'O+' },
        { value: 'O-', label: 'O-' },
    ]

    const handleBack = () => {
        navigate('/people/students/students')
    }

    // Set admission number to "auto-generated" when auto-generate is enabled
    useEffect(() => {
        if (isAutoGenerate) {
            setValue('admission_number', 'auto-generated')
        } else {
            setValue('admission_number', '')
        }
    }, [isAutoGenerate, setValue])

    console.log({
        academicPeriods,
        classOptions,
        allClasses,
        preClasses,
        classes,
    })

    return (
        <form className="" onSubmit={handleSubmit(handleCreate)}>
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
                                    'surname',
                                    'Surname*',
                                    'Enter Surname',
                                )}
                                {renderInputField(
                                    'firstname',
                                    'First Name*',
                                    'Enter First Name',
                                )}
                                {renderInputField(
                                    'middlename',
                                    'Middle Name*',
                                    'Enter Middle Name',
                                )}
                                {renderInputField(
                                    'admission_number',
                                    'Admission Number*',
                                    isAutoGenerate
                                        ? 'auto-generated'
                                        : 'Enter Admission Number',
                                    undefined,
                                    undefined,
                                    isAutoGenerate,
                                )}
                                {renderSelectField(
                                    'genotype',
                                    'Genotype',
                                    'Select Genotype',
                                    genotypeOptions,
                                )}
                                {renderSelectField(
                                    'blood_group',
                                    'Blood Group',
                                    'Select Blood Group',
                                    bloodGroupOptions,
                                )}
                                {renderSelectField(
                                    'gender',
                                    'Gender*',
                                    'Select Gender',
                                    genderOptions,
                                )}
                                {renderInputField(
                                    'dob',
                                    'Date of Birth*',
                                    'Select Date of Birth',
                                    undefined,
                                    undefined,
                                    false,
                                    'date',
                                )}
                                {renderInputField(
                                    'nationality',
                                    'Nationality',
                                    'Enter Nationality',
                                )}
                                {renderInputField(
                                    'state',
                                    'State',
                                    'Enter State',
                                )}
                                {renderPhoneField(
                                    'phone_number',
                                    'Phone Number',
                                    'Enter Phone Number',
                                )}
                                {renderInputField(
                                    'email_address',
                                    'Email Address*',
                                    'Enter Email Address',
                                    undefined,
                                    undefined,
                                    false,
                                    'email',
                                )}
                            </div>
                            <div className="mt-5">
                                {renderInputField(
                                    'home_address',
                                    'Home Address',
                                    'Enter Home Address',
                                )}
                            </div>
                        </div>

                        {/* Academic Information Section */}
                        <div>
                            <h3 className="text-lg font-semibold mb-4">
                                Academic Information
                            </h3>
                            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                                {renderSelectField(
                                    'session_admitted',
                                    'Session Admitted*',
                                    'Select Session Admitted',
                                    academicPds ?? [],
                                    academicPeriodsLoading,
                                )}
                                {renderSelectField(
                                    'class',
                                    'Admitted Class*',
                                    'Select Admitted Class',
                                    classOptions,
                                    allClassesLoading,
                                )}
                                {renderSelectField(
                                    'present_class',
                                    'Present Class*',
                                    'Select Present Class',
                                    classOptions,
                                    allClassesLoading,
                                )}

                                {renderSelectField(
                                    'campus',
                                    'Campus*',
                                    'Select Campus',
                                    campusOptions,
                                    campusesLoading,
                                )}
                            </div>
                        </div>

                        {/* Image Upload Section */}
                        <div>
                            <h3 className="text-lg font-semibold mb-4">
                                Student Image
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
                            loading={postStudentPending}
                        >
                            Create
                        </Button>
                    </div>
                </div>
            </BottomStickyBar>
        </form>
    )
}

export default StudentCreatePage
