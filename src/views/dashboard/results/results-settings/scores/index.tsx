import { Button, Card } from '@/components/ui'
import { toastUtil } from '@/utils/toastUtil'
import { useEffect, useState } from 'react'
import CustomSettings1 from './components/CustomSettings1'
import { CustomSettings2 } from './components/CustomSettings2'
import { CustomSettings3 } from './components/CustomSettings3'
import { CustomSettings4 } from './components/CustomSettings4'
import { CustomSettings5 } from './components/CustomSettings5'
import DefaultSettings from './components/DefaultSettings'
import { SettingsHeader } from './components/Header'
import useScores from './util/useScores'
import { useAtom } from 'jotai'
import { settingsAtom } from './util/store'

const ResultSettings = () => {
    // const [settings, setSettings] = useState('default')

    const [settings, setSettings] = useAtom(settingsAtom)

    const {
        getScores: { data: scores },
        postScoreSettings: {
            isPending: postScoreSettingsPending,
            mutate: mutatePostScoreSettings,
        },
        getScoreSettings: {
            data: scoreSettings,
            refetch: refetchScoreSettings,
        },
        user,
    } = useScores()

    const handleSaveSettings = () => {
        mutatePostScoreSettings(
            {
                campus: user?.campus,
                score_option_id: Number(settings),
            },
            {
                onSuccess: () => {
                    refetchScoreSettings()
                    toastUtil(
                        'Updated',
                        'Settings updated successfully',
                        'success',
                    )
                },
                onError: (err) => {
                    console.log({ err })
                    toastUtil('Not Updated', 'Settings update failed', 'danger')
                },
            },
        )
    }

    const cardFooter = (
        <div className="flex justify-end">
            <Button
                size="md"
                variant="solid"
                loading={postScoreSettingsPending}
                onClick={handleSaveSettings}
            >
                Save Settings
            </Button>
        </div>
    )

    useEffect(() => {
        const scoreId = (id: string) => {
            switch (id) {
                case '40 - 60':
                    return '1'
                case '20 - 20 - 60':
                    return '2'
                case '20 - 10 - 10 - 60':
                    return '3'
                default:
                    return
            }
        }

        setSettings(scoreId(scoreSettings?.label as string) ?? '1')
    }, [scoreSettings?.label])

    console.log({ settings, scores, user, scoreSettings })

    return (
        <div className="">
            {/* <h3 className="mb-5">Score Settings</h3> */}
            <Card
                header={{
                    content: (
                        <SettingsHeader
                            settings={settings}
                            setSettings={setSettings}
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
                    {settings === '1' && <DefaultSettings />}
                    {settings === '2' && <CustomSettings1 />}
                    {settings === '3' && <CustomSettings2 />}
                    {/* {settings === '4' && <CustomSettings3 />}
                    {settings === '5' && <CustomSettings4 />}
                    {settings === '6' && <CustomSettings5 />} */}
                </div>
            </Card>
        </div>
    )
}

export default ResultSettings
