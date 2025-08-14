import { AdaptiveCard, Container } from '@/components/shared'
import StaffsListActions from './components/StaffsListActions'
import StaffsListTable from './components/StaffsListTable'

const StaffsPage = () => {
    return (
        <div>
            <Container>
                <AdaptiveCard>
                    <div className="flex flex-col gap-4">
                        <div className="mb-3 flex flex-col md:flex-row md:items-center md:justify-end gap-2">
                            <StaffsListActions />
                        </div>
                        <StaffsListTable />
                    </div>
                </AdaptiveCard>
            </Container>
        </div>
    )
}

export default StaffsPage
