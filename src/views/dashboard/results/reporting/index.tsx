import { AdaptiveCard, Container } from '@/components/shared'
import ReportsActions from './components/ReportsActions'
import ReportsTable from './components/ReportsTable'

const ReportsPage = () => {
    return (
        <div>
            <Container>
                <AdaptiveCard>
                    <div className="flex flex-col gap-4">
                        <div className="mb-3 flex flex-col md:flex-row md:items-center md:justify-end gap-2">
                            <ReportsActions />
                        </div>
                        <ReportsTable />
                    </div>
                </AdaptiveCard>
            </Container>
        </div>
    )
}

export default ReportsPage
