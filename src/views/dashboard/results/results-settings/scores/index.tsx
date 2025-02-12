import { Button, Card } from '@/components/ui'
import { toastUtil } from '@/utils/toastUtil'
import { useState } from 'react'
import CustomSettings1 from './components/CustomSettings1'
import { CustomSettings2 } from './components/CustomSettings2'
import { CustomSettings3 } from './components/CustomSettings3'
import { CustomSettings4 } from './components/CustomSettings4'
import { CustomSettings5 } from './components/CustomSettings5'
import DefaultSettings from './components/DefaultSettings'
import { SettingsHeader } from './components/Header'

const ResultSettings = () => {
    const [settings, setSettings] = useState('default')

    const cardFooter = (
        <div className="flex justify-end">
            <Button
                size="md"
                variant="solid"
                onClick={() => {
                    toastUtil(
                        "Updated",
                        "Result updated successfully",
                        'info',
                    )
                }}
            >
                Save Settings
            </Button>
        </div>
    )

    console.log({ settings })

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
                    {settings === 'default' && <DefaultSettings />}
                    {settings === 'custom1' && <CustomSettings1 />}
                    {settings === 'custom2' && <CustomSettings2 />}
                    {settings === 'custom3' && <CustomSettings3 />}
                    {settings === 'custom4' && <CustomSettings4 />}
                    {settings === 'custom5' && <CustomSettings5 />}
                </div>
            </Card>
        </div>
    )
}

export default ResultSettings
