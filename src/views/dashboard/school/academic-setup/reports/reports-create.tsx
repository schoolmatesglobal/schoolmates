import { OptionType } from '@/@types/common'
import { Container } from '@/components/shared'
import BottomStickyBar from '@/components/template/BottomStickyBar'
import { Button, Card, Select } from '@/components/ui'
import { toastUtil } from '@/utils/toastUtil'
import { useEffect, useMemo, useState } from 'react'
import { TbArrowNarrowLeft } from 'react-icons/tb'
import { useNavigate } from 'react-router-dom'
import CreatableSelect from 'react-select/creatable'
// import { skillTypeOptions } from './util/constant'
import classNames from '@/utils/classNames'
// import { useCompute } from '../results-compute/util/useCompute'
import { useReports } from './util/useReports'
import { useCompute } from '@/views/dashboard/academic-works/results/compute/util/useCompute'

const SkillsCreate = () => {
    const navigate = useNavigate()

    const {
        getSkills: { data: skillData, refetch: refetchSkills },
        postSkills: { mutate: mutatePostSkills, isPending: postSkillsPending },
        skillType,
        setSkillType,
        skillAttributes,
        setSkillAttributes,
        user,
    } = useReports()

    const { getReports: gr2 } = useCompute()
    // const { : ga3 } = useView()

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

    const filteredOption = useMemo(() => {
        const newOptions = [...skillTypeOptions]
        if (
            skillData?.skillsList?.some(
                (sk) =>
                    sk.report_type?.toLowerCase() === 'psychomotor performance',
            )
        ) {
            return newOptions.filter(
                (op) => op.value !== 'psychomotor Performance',
            )
        } else if (
            skillData?.skillsList?.some(
                (sk) => sk.report_type?.toLowerCase() === 'pupil report',
            )
        ) {
            return newOptions.filter((op) => op.value !== 'pupil report')
        } else {
            return newOptions
        }
    }, [skillData?.skillsList])

    const [showError, setShowError] = useState(false)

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
        mutatePostSkills(
            {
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
                    gr2.refetch()
                    toastUtil(
                        `Report Type Created`,
                        `Report Type have been created successfully`,
                        'success',
                    )
                    navigate('/school/academic-setup/reports')
                },
                onError: (err) => {
                    console.log({ err })
                    toastUtil(
                        `Report Type Not Created`,
                        `Skill Type creation failed`,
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
        setSkillAttributes([])
        setSkillType(null)
    }, [])

    // const allFetching = postSkillsPending
    console.log({ skillType, skillAttributes, filteredOption, skillData })

    return (
        <div>
            <div className="min-h-[calc(80vh-80px)]">
                <Card className="pt-5 pb-10 px-5">
                    <div className=" grid grid-cols-1 md:grid-cols-2 gap-5 ">
                        <div className="flex flex-col space-y-3">
                            <p className="whitespace-nowrap">Type</p>
                            <Select
                                instanceId="skill-table"
                                size="md"
                                menuPlacement="auto"
                                isSearchable={false}
                                placeholder="Select report type"
                                options={filteredOption}
                                // options={skillTypeOptions}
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
                                loading={postSkillsPending}
                                onClick={handleUpdate}
                            >
                                Create
                            </Button>
                        </div>
                    </div>
                </Container>
            </BottomStickyBar>
        </div>
    )
}

export default SkillsCreate
