import { Button, Dialog, Input } from '@/components/ui'
import { useDesignation } from '@/utils/useDesignation'
import { useEffect, useState } from 'react'
import { TbPlus, TbSettings } from 'react-icons/tb'
import { useNavigate } from 'react-router-dom'
import { useStudents } from '../util/useStudents'
import { toastUtil } from '@/utils/toastUtil'

const StudentsListActions = () => {
    const navigate = useNavigate()
    const { user: currentUser } = useDesignation()
    const [dialogOpen, setDialogOpen] = useState(false)
    const [autoGenerate, setAutoGenerate] = useState(false)
    const [admissionInitials, setAdmissionInitials] = useState('')

    const {
        getAdmissionNoSettings: { data, refetch },
        postAdmissionNoSettings,
    } = useStudents()

    const gtaData = data?.data || {
        auto_generate: false,
        admission_number_initial: '',
    }

    // Function to check if current user is super-admin (designation_id = 6)
    const isSuperAdmin = () => {
        return currentUser?.designation_id === '6' || currentUser?.designation_id === '3'
    }

    // Handle input change for admission initials
    const handleInitialsChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const value = e.target.value.toUpperCase().replace(/[^A-Z]/g, '')
        if (value.length <= 3) {
            setAdmissionInitials(value)
        }
    }

    // Fetch settings when dialog opens
    useEffect(() => {
        if (dialogOpen) {
            refetch()
        }
    }, [dialogOpen, gtaData])

    // Load existing settings when data is available
    useEffect(() => {
        if (gtaData) {
            // const settings = gtaData
            setAutoGenerate(gtaData?.auto_generate)
            setAdmissionInitials(gtaData?.admission_number_initial || '')
        }
    }, [gtaData])

    const handleSaveSettings = () => {
        if (!currentUser?.sch_id) {
            toastUtil('School ID Missing', 'School ID not found', 'danger')
            return
        }

        const payload = {
            sch_id: currentUser.sch_id,
            auto_generate: autoGenerate === true ? 1 : 0,
            initial: admissionInitials,
        }

        postAdmissionNoSettings.mutate(payload, {
            onSuccess: () => {
                toastUtil(
                    'Settings Saved',
                    'Admission number settings saved successfully',
                    'success',
                )
                setDialogOpen(false)
                refetch()
            },
            onError: (error) => {
                console.error('Error saving admission settings:', error)
                toastUtil(
                    'Save Failed',
                    'Failed to save admission number settings',
                    'danger',
                )
            },
        })
    }

    console.log({
        gtaData,
        admissionInitials,
        autoGenerate,
    })

    return (
        <>
            <div className="flex flex-col md:flex-row gap-3">
                <Button
                    variant="solid"
                    icon={<TbPlus className="text-xl" />}
                    onClick={() =>
                        navigate('/people/students/students/student-create')
                    }
                >
                    Create Student
                </Button>
                {isSuperAdmin() && (
                    <Button
                        variant="default"
                        icon={<TbSettings className="text-xl" />}
                        onClick={() => setDialogOpen(true)}
                    >
                        Set Adm. No.
                    </Button>
                )}
            </div>

            <Dialog
                shouldCloseOnOverlayClick={false}
                shouldCloseOnEsc={false}
                isOpen={dialogOpen}
                onClose={() => setDialogOpen(false)}
            >
                <h5 className="mb-[10px] md:mb-[15px]">
                    Admission Number Setup
                </h5>
                <div className="py-[10px] md:py-[20px] border-t">
                    <div className="mb-[10px] md:mb-[20px] text-black">
                        <div className="flex space-x-6">
                            <label className="flex items-center space-x-2">
                                <input
                                    type="radio"
                                    name="admissionMode"
                                    value="auto"
                                    checked={autoGenerate}
                                    className="rounded border-gray-300 "
                                    onChange={() => setAutoGenerate(true)}
                                />
                                <span className="text-sm font-medium">
                                    Auto Generate
                                </span>
                            </label>
                            <label className="flex items-center space-x-2">
                                <input
                                    type="radio"
                                    name="admissionMode"
                                    value="manual"
                                    checked={!autoGenerate}
                                    className="rounded border-gray-300"
                                    onChange={() => setAutoGenerate(false)}
                                />
                                <span className="text-sm font-medium">
                                    Manual Input
                                </span>
                            </label>
                        </div>
                    </div>
                    {autoGenerate && (
                        <div className="mb-[10px] md:mb-[20px]">
                            <p className="text-[13px] md:text-[14px] text-black font-semibold mb-[5px] px-[5px]">
                                Admission Number Initials (3 letters)
                            </p>
                            <Input
                                placeholder="GCS (Golden Crown School)"
                                value={admissionInitials}
                                maxLength={3}
                                // className="uppercase"
                                onChange={handleInitialsChange}
                            />
                        </div>
                    )}
                    {autoGenerate ? (
                        <p className="text-[13px] text-gray-600 px-[5px] italic">
                            <span className="font-semibold">NB: </span>
                            The system will auto-generate the number
                            <span>
                                {admissionInitials &&
                                    `, e.g.
                                ${admissionInitials}-001.`}
                            </span>
                        </p>
                    ) : (
                        <p className="text-[13px] text-gray-600 px-[5px] italic">
                            <span className="font-semibold">NB: </span>
                            You get to manually input the admission number.
                        </p>
                    )}
                </div>
                <div className="text-right mt-[10px] md:mt-[20px]">
                    <Button
                        className="ltr:mr-2 rtl:ml-2"
                        variant="plain"
                        onClick={() => setDialogOpen(false)}
                    >
                        Cancel
                    </Button>
                    <Button
                        variant="solid"
                        disabled={
                            (autoGenerate && !admissionInitials) ||
                            (autoGenerate && admissionInitials?.length < 3) ||
                            postAdmissionNoSettings.isPending
                        }
                        loading={postAdmissionNoSettings.isPending}
                        onClick={handleSaveSettings}
                    >
                        Save
                    </Button>
                </div>
            </Dialog>
        </>
    )
}

export default StudentsListActions
