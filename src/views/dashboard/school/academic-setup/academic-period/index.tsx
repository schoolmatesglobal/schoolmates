import { Card } from '@/components/ui'
import { useAtom } from 'jotai'
import { useEffect } from 'react'
import { ptsValuesAtom, settingsAtom } from './util/store'
import Assign from './components/Assign'
import Create from './components/Create'
import { PeriodRadio } from './components/PeriodRadio'
import { useAcademicPeriod } from './util/useAcademicPeriod'
// import { CustomRadio } from '../score-settings/components/CustomRadio'
// import { PeriodRadio } from './components/PeriodRadio'

const AcademicPeriodPage = () => {
    const [settings, setSettings] = useAtom(settingsAtom)

    const {
        getCurrentAcademicPeriod: { data: academicPeriod },
    } = useAcademicPeriod()

    const [ptsValues, setPtsValues] = useAtom(ptsValuesAtom)

    // const allLoading = isFetchingAcademicPeriod

    useEffect(() => {
        setPtsValues({
            ...ptsValues,
            period: {
                value: academicPeriod?.period,
                label: academicPeriod?.period,
            },
            term: {
                value: academicPeriod?.term,
                label: academicPeriod?.term,
            },
            session: {
                value: academicPeriod?.session,
                label: academicPeriod?.session,
            },
        })
    }, [academicPeriod])

    console.log({
        academicPeriod,
        ptsValues,
    })

    return (
        <div>
            <Card>
                {/* Header */}
                <div className="flex items-center space-x-[20px] pb-[20px]">
                    <PeriodRadio
                        id="1"
                        settings={settings}
                        setSettings={setSettings}
                        title="Create"
                        // loading={loading}
                    />
                    <PeriodRadio
                        id="2"
                        settings={settings}
                        setSettings={setSettings}
                        title="Assign"
                        // loading={loading}
                    />
                </div>

                {settings === '1' && <Create />}
                {settings === '2' && <Assign />}
            </Card>
        </div>
    )
}

export default AcademicPeriodPage
