import { Dropdown } from '@/components/ui'
import { CustomRadio } from './CustomRadio'

export const SettingsHeader = ({
    settings,
    setSettings,
}: {
    settings: string
    setSettings: React.Dispatch<React.SetStateAction<string>>
}) => {
    const Toggle = (
        <CustomRadio
            id="custom"
            settings={settings}
            setSettings={setSettings}
            title={
                settings === 'custom1'
                    ? '20 - 20 - 60'
                    : settings === 'custom2'
                      ? '20 - 10 - 10 - 60'
                      : settings === 'custom3'
                        ? '10 - 20 - 10 - 60'
                        : settings === 'custom4'
                          ? '10 - 10 - 20 - 60'
                          : settings === 'custom5'
                            ? '10 - 10 - 10 - 10 - 60'
                            : 'Custom'
            }
        />
    )

    return (
        <div>
            <div className="flex items-center space-x-[25px]">
                <CustomRadio
                    hasOnClick
                    id="default"
                    settings={settings}
                    setSettings={setSettings}
                    title={settings === 'default' ? '40 - 60' : 'Default'}
                />
                <Dropdown renderTitle={Toggle}>
                    <Dropdown.Item
                        eventKey="custom1"
                        active={settings === 'custom1'}
                        onClick={() => setSettings('custom1')}
                    >
                        20 - 20 - 60
                    </Dropdown.Item>
                    <Dropdown.Item
                        eventKey="custom2"
                        active={settings === 'custom2'}
                        onClick={() => setSettings('custom2')}
                    >
                        20 - 10 - 10 - 60
                    </Dropdown.Item>
                    <Dropdown.Item
                        eventKey="custom3"
                        active={settings === 'custom3'}
                        onClick={() => setSettings('custom3')}
                    >
                        10 - 20 - 10 - 60
                    </Dropdown.Item>
                    <Dropdown.Item
                        eventKey="custom4"
                        active={settings === 'custom4'}
                        onClick={() => setSettings('custom4')}
                    >
                        10 - 10 - 20 - 60
                    </Dropdown.Item>
                    <Dropdown.Item
                        eventKey="custom5"
                        active={settings === 'custom5'}
                        onClick={() => setSettings('custom5')}
                    >
                        10 - 10 - 10 - 10 - 60
                    </Dropdown.Item>
                </Dropdown>
            </div>
        </div>
    )
}
