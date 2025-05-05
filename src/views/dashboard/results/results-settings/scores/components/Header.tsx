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
                settings === '2'
                    ? '20 - 20 - 60'
                    : settings === '3'
                      ? '20 - 10 - 10 - 60'
                      : settings === '4'
                        ? '10 - 20 - 10 - 60'
                        : settings === '5'
                          ? '10 - 10 - 20 - 60'
                          : settings === '6'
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
                    id="1"
                    settings={settings}
                    setSettings={setSettings}
                    title={settings === '1' ? '40 - 60' : 'Default'}
                />
                <Dropdown renderTitle={Toggle}>
                    <Dropdown.Item
                        eventKey="2"
                        active={settings === '2'}
                        onClick={() => setSettings('2')}
                    >
                        20 - 20 - 60
                    </Dropdown.Item>
                    <Dropdown.Item
                        eventKey="3"
                        active={settings === '3'}
                        onClick={() => setSettings('3')}
                    >
                        20 - 10 - 10 - 60
                    </Dropdown.Item>
                    {/* <Dropdown.Item
                        eventKey="4"
                        active={settings === '4'}
                        onClick={() => setSettings('4')}
                    >
                        10 - 20 - 10 - 60
                    </Dropdown.Item>
                    <Dropdown.Item
                        eventKey="5"
                        active={settings === '5'}
                        onClick={() => setSettings('5')}
                    >
                        10 - 10 - 20 - 60
                    </Dropdown.Item>
                    <Dropdown.Item
                        eventKey="6"
                        active={settings === '6'}
                        onClick={() => setSettings('6')}
                    >
                        10 - 10 - 10 - 10 - 60
                    </Dropdown.Item> */}
                </Dropdown>
            </div>
        </div>
    )
}
