import { Button, Card } from '@/components/ui'
import { toastUtil } from '@/utils/toastUtil'
import { useAtom, useSetAtom } from 'jotai'
import { useEffect } from 'react'
import CustomSettings1 from './components/CustomSettings1'
import { CustomSettings2 } from './components/CustomSettings2'
import DefaultSettings from './components/DefaultSettings'
import { SettingsHeader } from './components/Header'
import {
    assessment1Atom,
    assessment1Atom2,
    assessment2Atom,
    assessment2Atom2,
    assessment3Atom2,
    assessment4Atom2,
    midTermAtom,
    settingsAtom,
} from './util/store'
import useScores from './util/useScores'
// import { useView } from '../../results-view/util/useView'
// import { useCompute } from '../../results-compute/util/useCompute'
import { useCompute } from '@/views/dashboard/academic-works/results/compute/util/useCompute'
import { useView } from '@/views/dashboard/academic-works/results/view/util/useView'
import { CustomSettings3 } from './components/CustomSettings3'

const ResultSettings = () => {
    // const [settings, setSettings] = useState('default')

    const [settings, setSettings] = useAtom(settingsAtom)

    const setMidterm = useSetAtom(midTermAtom)

    const [assessment1, setAssessment1] = useAtom(assessment1Atom)
    const [assessment2, setAssessment2] = useAtom(assessment2Atom)
    const [assessment12, setAssessment12] = useAtom(assessment1Atom2)
    const [assessment22, setAssessment22] = useAtom(assessment2Atom2)
    const [assessment32, setAssessment32] = useAtom(assessment3Atom2)
    const [assessment42, setAssessment42] = useAtom(assessment4Atom2)

    const {
        // getScores: { data: scores },
        postScoreSettings: {
            isPending: postScoreSettingsPending,
            mutate: mutatePostScoreSettings,
        },
        getScoreSettings: {
            data: scoreSettings,
            refetch: refetchScoreSettings,
            isFetching: isFetchingScoreSettings,
        },
        user,
    } = useScores()

    const { getScoreSettings: gss2 } = useView()
    const { getScoreSettings: gss3 } = useCompute()

    const allLoading = postScoreSettingsPending || isFetchingScoreSettings
    const params = new URLSearchParams(window.location.search)
    const unlock = params.get('unlock')

    const isSet =
        Array.isArray(scoreSettings?.segments) &&
        scoreSettings?.segments.length > 0

    const handleSaveSettings = () => {
        const settingsMap: Record<
            string,
            {
                validate: () => boolean
                validate2?: () => boolean
                value: string
                successMessage: string
                errorMessage: string
            }
        > = {
            '1': {
                validate: () => true,
                validate2: () => true,
                value: '40-60',
                successMessage: 'Updated to 1 Assessment successfully',
                errorMessage: 'Update to 1 Assessment failed',
            },
            '2': {
                validate: () =>
                    Number(assessment1) > 0 && Number(assessment2) > 0,
                validate2: () =>
                    Number(assessment1) + Number(assessment2) === 40,
                value: `${assessment1}-${assessment2}-${60}`,
                successMessage: 'Updated to 2 Assessments successfully',
                errorMessage: 'Update to 2 Assessments failed',
            },
            '3': {
                validate: () =>
                    Number(assessment12) > 0 &&
                    Number(assessment22) > 0 &&
                    Number(assessment32) > 0,
                validate2: () =>
                    Number(assessment12) +
                        Number(assessment22) +
                        Number(assessment32) ===
                    40,
                value: `${assessment12}-${assessment22}-${assessment32}-${60}`,
                successMessage: 'Updated to 3 Assessments successfully',
                errorMessage: 'Update to 3 Assessments failed',
            },
            '4': {
                validate: () =>
                    Number(assessment12) > 0 &&
                    Number(assessment22) > 0 &&
                    Number(assessment32) > 0 &&
                    Number(assessment42) > 0,
                validate2: () =>
                    Number(assessment12) +
                        Number(assessment22) +
                        Number(assessment32) +
                        Number(assessment42) ===
                    40,
                value: `${assessment12}-${assessment22}-${assessment32}-${assessment42}-${60}`,
                successMessage: 'Updated to 4 Assessments successfully',
                errorMessage: 'Update to 4 Assessments failed',
            },
        }

        const config = settingsMap[settings]

        if (!config) return

        if (!config.validate()) {
            return toastUtil(
                'Assessment(s) Invalid',
                'No Assessment should be zero',
                'warning',
            )
        }

        if (config.validate2 && !config.validate2()) {
            return toastUtil(
                'Assessment(s) Invalid',
                'Sum of Assessment(s) should be 40 mks',
                'warning',
            )
        }

        mutatePostScoreSettings(
            {
                campus: user?.campus,
                score_option_id: Number(settings),
                value: config.value,
            },
            {
                onSuccess: () => {
                    refetchScoreSettings()
                    gss2.refetch()
                    gss3.refetch()
                    toastUtil(
                        'Settings Updated',
                        config.successMessage,
                        'success',
                    )
                },
                onError: (err) => {
                    console.error({ err })
                    toastUtil(
                        'Settings Update Failed',
                        config.errorMessage,
                        'danger',
                    )
                },
            },
        )
    }
    const disableButton = () => {
        if (unlock === 'true') {
            return false
        } else return isSet
    }

    const cardFooter = (
        <div className="flex justify-end">
            <Button
                size="md"
                variant="solid"
                loading={postScoreSettingsPending}
                disabled={disableButton() || allLoading}
                onClick={handleSaveSettings}
            >
                Save Settings
            </Button>
        </div>
    )

    useEffect(() => {
        setSettings(String(scoreSettings?.assessment_type ?? 1))

        if (scoreSettings?.assessment_type === 1) {
            setMidterm(String(scoreSettings?.segments?.[0] ?? 40))
        } else if (scoreSettings?.assessment_type === 2) {
            setAssessment1(String(scoreSettings?.segments?.[0] ?? 0))
            setAssessment2(String(scoreSettings?.segments?.[1] ?? 0))
        } else if (scoreSettings?.assessment_type === 3) {
            setAssessment12(String(scoreSettings?.segments?.[0] ?? 0))
            setAssessment22(String(scoreSettings?.segments?.[1] ?? 0))
            setAssessment32(String(scoreSettings?.segments?.[2] ?? 0))
        } else if (scoreSettings?.assessment_type === 4) {
            setAssessment12(String(scoreSettings?.segments?.[0] ?? 0))
            setAssessment22(String(scoreSettings?.segments?.[1] ?? 0))
            setAssessment32(String(scoreSettings?.segments?.[2] ?? 0))
            setAssessment42(String(scoreSettings?.segments?.[3] ?? 0))
        }
    }, [scoreSettings?.assessment_type])

    // console.log({
    //     settings,
    //     // scores,
    //     user,
    //     scoreSettings,
    //     assessment1,
    //     assessment2,
    //     assessment12,
    //     assessment22,
    //     assessment32,
    // })

    console.log({
        scoreSettings,
        unlock,
        params: params.toString(),
    })

    return (
        <div className="">
            {/* <h3 className="mb-5">Score Settings</h3> */}
            <Card
                header={{
                    content: (
                        <SettingsHeader
                            settings={settings}
                            setSettings={setSettings}
                            loading={allLoading}
                        />
                    ),
                    className: 'py-5 px-5',
                }}
                footer={{
                    content: cardFooter,
                    className: 'py-5 px-5',
                }}
            >
                <div className="pt-5 pb-8">
                    {settings === '1' && (
                        <DefaultSettings loading={allLoading} />
                    )}
                    {settings === '2' && (
                        <CustomSettings1 loading={allLoading} />
                    )}
                    {settings === '3' && (
                        <CustomSettings2 loading={allLoading} />
                    )}
                    {settings === '4' && (
                        <CustomSettings3 loading={allLoading} />
                    )}
                    {/* {settings === '5' && <CustomSettings4 />} */}
                    {/* {settings === '6' && <CustomSettings5 />}  */}
                </div>
                {isSet ? (
                    <p className="w-full text-[13px] md:text-[14px] text-center flex justify-center italic text-red-500">
                        NB: Pls contact SchoolMates Admin to update score
                        settings.
                    </p>
                ) : (
                    <p className="w-full text-[13px] md:text-[14px] text-center flex justify-center italic text-red-500">
                        NB: Score settings can only be updated once.
                    </p>
                )}
            </Card>
        </div>
    )
}

export default ResultSettings
