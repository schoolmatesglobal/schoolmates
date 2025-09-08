import { AdaptiveCard, Container } from '@/components/shared'
import BankListActions from './components/BankListActions'
import BankListTable from './components/BankListTable'

const BankPage = () => {
    return (
        <div>
            <Container>
                <AdaptiveCard>
                    <div className="flex flex-col gap-4">
                        <div className="mb-3 flex flex-col md:flex-row md:items-center md:justify-end gap-2">
                            <BankListActions />
                        </div>
                        <BankListTable />
                    </div>
                </AdaptiveCard>
            </Container>
        </div>
    )
}

export default BankPage