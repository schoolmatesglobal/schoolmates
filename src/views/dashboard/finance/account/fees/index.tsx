import { AdaptiveCard, Container } from '@/components/shared'
import FeeListActions from './components/FeeListActions'
import FeeListTable from './components/FeeListTable'

const FeePage = () => {
    return (
        <div>
            <Container>
                <AdaptiveCard>
                    <div className="flex flex-col gap-4">
                        <div className="mb-3 flex flex-col md:flex-row md:items-center md:justify-end gap-2">
                            <FeeListActions />
                        </div>
                        <FeeListTable />
                    </div>
                </AdaptiveCard>
            </Container>
        </div>
    )
}

export default FeePage