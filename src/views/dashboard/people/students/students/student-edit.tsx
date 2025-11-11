import InputWithSkeleton from '@/components/my_components/InputWithSkeleton'
import BottomStickyBar from '@/components/template/BottomStickyBar'
import { Button, Card, Input, Select } from '@/components/ui'
import classNames from '@/utils/classNames'
import { toastUtil } from '@/utils/toastUtil'
import { useDesignation } from '@/utils/useDesignation'
import { zodResolver } from '@hookform/resolvers/zod'
import { useEffect, useRef, useState } from 'react'
import { Controller, useForm } from 'react-hook-form'
import { TbArrowNarrowLeft, TbX } from 'react-icons/tb'
import { useNavigate, useParams } from 'react-router-dom'
import { z } from 'zod'
import { useStudents } from './util/useStudents'

// Validation schema for student editing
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

const StudentEditPage = () => {
    const { id } = useParams()
    const navigate = useNavigate()
    const { isPreSchool } = useDesignation()
    const [imagePreview, setImagePreview] = useState<string>('')
    const fileInputRef = useRef<HTMLInputElement>(null)
    const {
        // getStudents: {
        //     data: students,
        //     refetch: refetchStudents,
        //     // isLoading: fetchingStudents,
        // },
        // getStudentById
        getStudentById: {
            data: filteredStudent,
            isLoading: getStudentByIdLoading,
        },
        // getStudentByClassName: {
        //     data: getStudentByClassNameData,
        //     refetch: getStudentByClassNameRefetch,
        //     isLoading: getStudentByClassNameLoading,
        // },
        updateStudent: {
            mutate: mutateUpdateStudent,
            isPending: updateStudentPending,
        },
        getCampuses: { data: campusesData, isLoading: campusesLoading },
        getClasses: { data: classesData, isLoading: classesLoading },
        getAcademicPeriod: {
            data: academicPeriods,
            isLoading: academicPeriodsLoading,
        },
        getPreschools: { data: preschoolsData, isLoading: preschoolsLoading },
        getAdmissionNoSettings,
    } = useStudents()

    // const isTeacher = currentUser?.designation_id === '4'

    // const allRefetch = isTeacher
    //     ? getStudentByClassNameRefetch
    //     : refetchStudents
    // const allData = isTeacher ? getStudentByClassNameData : students
    const allStudentLoading = getStudentByIdLoading
    // const allStudentLoading = isTeacher
    //     ? getStudentByClassNameLoading
    //     : getStudentByIdLoading
    // : fetchingStudents

    // const filteredStudent = allData?.filteredStudent(id)

    // Check if auto-generate is enabled for admission numbers
    const isAutoGenerate =
        getAdmissionNoSettings.data?.data?.auto_generate || false

    // Extract data from React Query responses
    const campuses = campusesData?.data || []
    const academicPds = academicPeriods || []
    const classes = classesData?.data || []
    const preClasses = preschoolsData?.preschoolList || []

    const allClasses = isPreSchool ? preClasses : classes
    const allClassesLoading = preschoolsLoading || classesLoading

    const allLoading =
        campusesLoading ||
        allClassesLoading ||
        updateStudentPending ||
        allStudentLoading

    // Campus options from API
    const campusOptions = campuses?.map((campus) => ({
        value: campus.attributes.name,
        label: campus.attributes.name,
    }))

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

    const {
        control,
        handleSubmit,
        formState: { errors },
        setValue,
        getValues,
    } = useForm<StudentFormData>({
        defaultValues: {
            firstname: filteredStudent?.firstname || '',
            surname: filteredStudent?.surname || '',
            middlename: filteredStudent?.middlename || '',
            admission_number: filteredStudent?.admission_number || '',
            genotype: filteredStudent?.genotype || '',
            blood_group: filteredStudent?.blood_group || 'A+',
            dob: filteredStudent?.dob || '',
            nationality: filteredStudent?.nationality || 'Nigeria',
            state: filteredStudent?.state || '',
            gender: filteredStudent?.gender || '',
            session_admitted: filteredStudent?.session_admitted || '',
            class: filteredStudent?.class || '',
            present_class: filteredStudent?.present_class || '',
            sub_class: filteredStudent?.sub_class || '',
            campus: filteredStudent?.campus || '',
            image: filteredStudent?.image || '',
            home_address: filteredStudent?.home_address || '',
            phone_number: filteredStudent?.phone_number || '',
            email_address: filteredStudent?.email_address || '',
        },
        resolver: zodResolver(studentSchema),
    })

    // Set image preview when student data is loaded
    useEffect(() => {
        if (filteredStudent?.image) {
            setImagePreview(filteredStudent.image)
            setValue('image', filteredStudent.image)
        }
    }, [filteredStudent?.image, setValue])

    // Fetch admission number settings on component mount
    useEffect(() => {
        getAdmissionNoSettings.refetch()
        // allRefetch()
    }, [])

    // Handle auto-generate logic for admission number
    useEffect(() => {
        if (isAutoGenerate && filteredStudent) {
            setValue('admission_number', 'auto-generated')
        }
    }, [isAutoGenerate, setValue, filteredStudent])

    // Update all form fields when student data is initially loaded
    const [isFormInitialized, setIsFormInitialized] = useState(false)

    useEffect(() => {
        if (filteredStudent && !isFormInitialized) {
            setValue('firstname', filteredStudent.firstname || '')
            setValue('surname', filteredStudent.surname || '')
            setValue('middlename', filteredStudent.middlename || '')
            // Only set admission number if auto-generate is disabled
            if (!isAutoGenerate) {
                setValue(
                    'admission_number',
                    filteredStudent.admission_number || '',
                )
            }
            setValue('genotype', filteredStudent.genotype || '')
            setValue('blood_group', filteredStudent.blood_group || 'A+')
            setValue('dob', filteredStudent.dob || '')
            setValue('nationality', filteredStudent.nationality || 'Nigeria')
            setValue('state', filteredStudent.state || '')
            setValue('gender', filteredStudent.gender || '')
            setValue('session_admitted', filteredStudent.session_admitted || '')
            setValue('class', filteredStudent.class || '')
            setValue('present_class', filteredStudent.present_class || '')
            setValue('sub_class', filteredStudent.sub_class || '')
            setValue('campus', filteredStudent.campus || '')
            setValue('home_address', filteredStudent.home_address || '')
            setValue('phone_number', filteredStudent.phone_number || '')
            setValue('email_address', filteredStudent.email_address || '')

            setIsFormInitialized(true)
        }
    }, [filteredStudent, setValue, isFormInitialized, isAutoGenerate])

    useEffect(() => {
        if (filteredStudent) {
            setValue('present_class', filteredStudent.present_class || '')
        }
    }, [filteredStudent])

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

    const handleUpdate = (values: StudentFormData) => {
        const payload = {
            ...values,
            sub_class: '',
            password: '12345678',
            password_confirmation: '12345678',
        }

        mutateUpdateStudent(
            { id, ...payload },
            {
                onSuccess: () => {
                    // allRefetch()
                    toastUtil(
                        'Student Updated',
                        'Student updated successfully',
                        'success',
                    )
                    navigate('/people/students/students')
                },
                //eslint-disable-next-line
                onError: (err: any) => {
                    console.log({ err })
                    const errorMessage =
                        err?.response?.data?.message ||
                        err?.message ||
                        'Student update failed'
                    toastUtil('Student Not Updated', errorMessage, 'danger')
                },
            },
        )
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

    const handleBack = () => {
        navigate('/people/students/students')
    }

    console.log({
        filteredStudent,
        campusOptions,
        classOptions,
        getValues: getValues(),
        // allData,
        id,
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
                                    'admission_number',
                                    'Admission Number *',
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
                                {renderInputField(
                                    'dob',
                                    'Date of Birth *',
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
                                {renderSelectField(
                                    'gender',
                                    'Gender *',
                                    'Select Gender',
                                    genderOptions,
                                )}
                                {renderPhoneField(
                                    'phone_number',
                                    'Phone Number',
                                    'Enter Phone Number',
                                )}
                                {renderInputField(
                                    'email_address',
                                    'Email Address *',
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
                                    'Home Address *',
                                    'Enter Home Address',
                                )}
                            </div>
                        </div>

                        <div>
                            <h3 className="text-lg font-medium text-gray-900 mb-4">
                                Academic Information
                            </h3>
                            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                                {renderSelectField(
                                    'session_admitted',
                                    'Session Admitted*',
                                    'Select Session Admitted',
                                    academicPds ?? [],
                                    academicPeriodsLoading,
                                )}
                                {renderSelectField(
                                    'class',
                                    'Class *',
                                    'Select Class',
                                    classOptions,
                                    classesLoading,
                                )}
                                {renderSelectField(
                                    'present_class',
                                    'Present Class *',
                                    'Select Present Class',
                                    classOptions,
                                    classesLoading,
                                )}

                                {renderSelectField(
                                    'campus',
                                    'Campus *',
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
                            loading={updateStudentPending}
                        >
                            Update
                        </Button>
                    </div>
                </div>
            </BottomStickyBar>
        </form>
    )
}

export default StudentEditPage
