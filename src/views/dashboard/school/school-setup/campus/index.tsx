import { AdaptiveCard, Container } from '@/components/shared'
import CampusListActions from './components/CampusListActions'
import CampusListTable from './components/CampusListTable'

const CampusPage = () => {
    return (
        <div>
            <Container>
                <AdaptiveCard>
                    <div className="flex flex-col gap-4">
                        <div className="mb-3 flex flex-col md:flex-row md:items-center md:justify-end gap-2">
                            <CampusListActions />
                        </div>
                        <CampusListTable />
                    </div>
                </AdaptiveCard>
            </Container>
        </div>
    )
}

export default CampusPage
