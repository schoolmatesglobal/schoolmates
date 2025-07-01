import { OptionType } from '@/@types/common'
import { Container } from '@/components/shared'
import BottomStickyBar from '@/components/template/BottomStickyBar'
import { Button, Card, Select } from '@/components/ui'
import classNames from '@/utils/classNames'
import { toastUtil } from '@/utils/toastUtil'
import { useEffect, useMemo, useState } from 'react'
import { TbArrowNarrowLeft } from 'react-icons/tb'
import { useNavigate, useParams } from 'react-router-dom'
import CreatableSelect from 'react-select/creatable'
import { useReports } from './util/useReports'

const SkillsEdit = () => {
    const {
        getSkills: { data: skillsData, refetch: refetchSkills },
        // postSkills: { mutate: mutatePostSkills, isPending: postSkillsPending },
        editSkill: { mutate: mutateEditSkill, isPending: editSkillPending },
        skillType,
        setSkillType,
        skillAttributes,
        setSkillAttributes,
        user,
    } = useReports()

    const skillTypeOptions: OptionType[] = [
        {
            value: 'pupil report',
            label: user?.campus?.includes('College')
                ? 'Affective Report'
                : "Pupil's Monitoring Report",
        },
        { value: 'psychomotor Performance', label: 'Psychomotor Report' },
        // { value: 'psychomotor report', label: 'Psychomotor Report' },
        // { value: "pupil's monitoring report", label: "Pupil's Monitoring Report" },
    ]
    const { id } = useParams()

    const [showError, setShowError] = useState(false)

    const sk = useMemo(() => {
        return skillsData?.filteredSkills(id)?.attribute?.map((at) => {
            return {
                label: at.name,
                value: at.name,
            }
        })
    }, [skillsData?.filteredSkills(id)?.attribute])

    const sk2 = useMemo(() => {
        return {
            label: skillsData?.filteredSkills(id)?.report_type,
            value: skillsData?.filteredSkills(id)?.report_type,
        }
    }, [skillsData?.filteredSkills(id)?.report_type])

    const navigate = useNavigate()

    const handleUpdate = () => {
        if (!skillType || !skillAttributes || skillAttributes?.length === 0) {
            setShowError(true)
            toastUtil(
                'Missing Field',
                `Please ensure all fields are filled`,
                'warning',
            )
            return
        }
        mutateEditSkill(
            {
                id: id,
                report_type: skillType?.value,
                attribute: skillAttributes?.map((sa) => {
                    return {
                        name: sa.value,
                    }
                }),
            },
            {
                onSuccess: () => {
                    refetchSkills()
                    toastUtil(
                        `Skill Type Updated`,
                        `Skill Type have been updated successfully`,
                        'success',
                    )
                    navigate('/school/academic-setup/reports')
                },
                onError: (err) => {
                    console.log({ err })
                    toastUtil(
                        `Skill Type Not Updated`,
                        `Skill Type update failed`,
                        'danger',
                    )
                },
            },
        )
    }

    const handleBack = () => {
        navigate('/school/academic-setup/reports')
    }

    const attributes: OptionType[] = []

    useEffect(() => {
        setSkillAttributes(sk || [])
        setSkillType(sk2)
    }, [sk, sk2])

    console.log({
        skillsData,
        fs: skillsData?.filteredSkills(id),
        sk,
        skillType,
        skillAttributes,
    })

    return (
        <div>
            <div className="min-h-[calc(80vh-80px)]">
                <Card className="pt-5 pb-10 px-5">
                    <div className=" grid grid-cols-1 md:grid-cols-2 gap-5 ">
                        <div className="flex flex-col space-y-3">
                            <p className="whitespace-nowrap">Type</p>
                            <Select
                                isDisabled
                                instanceId="skill-table"
                                size="md"
                                menuPlacement="auto"
                                isSearchable={false}
                                placeholder="Select skill type"
                                options={skillTypeOptions}
                                className={classNames({
                                    'ring ring-red-500 focus:ring focus:ring-red-500 rounded-[10px]':
                                        !skillType && showError,
                                })}
                                value={skillType}
                                onChange={(
                                    selectedOption: OptionType | null,
                                ) => {
                                    setSkillType(selectedOption)
                                }}
                            />
                        </div>
                        <div className="flex flex-col space-y-3">
                            <p className="whitespace-nowrap">Attributes</p>

                            <Select
                                isMulti
                                isClearable
                                // isSearchable={false}
                                placeholder="Add attributes..."
                                componentAs={CreatableSelect}
                                options={attributes}
                                className={classNames({
                                    'ring ring-red-500 focus:ring focus:ring-red-500 rounded-[10px]':
                                        (!skillAttributes ||
                                            skillAttributes?.length === 0) &&
                                        showError,
                                })}
                                value={skillAttributes}
                                onChange={(selectedOptions) => {
                                    setSkillAttributes(
                                        (selectedOptions as OptionType[]) || [],
                                    )
                                }}
                            />
                        </div>
                    </div>
                </Card>
            </div>
            <BottomStickyBar>
                <Container>
                    <div className="flex items-center justify-between px-8">
                        <Button
                            className="ltr:mr-3 rtl:ml-3"
                            type="button"
                            variant="plain"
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
                                loading={editSkillPending}
                                onClick={handleUpdate}
                            >
                                Update
                            </Button>
                        </div>
                    </div>
                </Container>
            </BottomStickyBar>
        </div>
    )
}

export default SkillsEdit
