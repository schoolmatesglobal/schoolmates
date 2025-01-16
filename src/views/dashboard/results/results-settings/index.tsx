import { Alert, Button, Card, Notification, toast } from '@/components/ui'
import { useState } from 'react'
import { SettingsHeader } from './components/ResultHeader'
import DefaultSettings from './components/DefaultSettings'
import CustomSettings1 from './components/CustomSettings1'
import { CustomSettings2 } from './components/CustomSettings2'
import { CustomSettings3 } from './components/CustomSettings3'
import { CustomSettings4 } from './components/CustomSettings4'
import { CustomSettings5 } from './components/CustomSettings5'
import { HiCheckCircle } from 'react-icons/hi'

const ResultSettings = () => {
    const [settings, setSettings] = useState('default')

    const openNotification = (
        type: 'success' | 'warning' | 'danger' | 'info',
    ) => {
        toast.push(
            // <Alert
            //     closable
            //     showIcon
            //     duration={0}
            //     type={type}
            //     title="Updated!"
            //     className="opacity-1 rounded-[20px]"
            // >
            //     Your results settings have been updated successfully.
            // </Alert>,
            <Notification
                closable
                duration={3000}
                title="Updated"
                type={type}
                className="backdrop-blur-[5px] bg-white/30 border-b-[6px] border-b-green-700 shadow-lg border-black/30"
                customIcon={
                    <HiCheckCircle className="text-[30px] text-green-700" />
                }
            >
                Your results settings have been updated successfully.
            </Notification>,
            {
                placement: 'top-center',
                transitionType: 'fade',
            },
        )
    }

    const cardFooter = (
        <div className="flex justify-end">
            <Button
                size="md"
                variant="solid"
                onClick={() => openNotification('success')}
            >
                Save
            </Button>
        </div>
    )

    console.log({ settings })

    return (
        <div className="">
            <h3 className="mb-5">Result Settings</h3>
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
