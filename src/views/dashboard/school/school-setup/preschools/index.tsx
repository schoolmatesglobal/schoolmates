import { AdaptiveCard, Container } from '@/components/shared'
import PreschoolsListActions from './components/PreschoolsListActions'
import PreschoolsListTable from './components/PreschoolsListTable'
// import PreschoolsListTable from './components/PreschoolsListTable'

const PreschoolsPage = () => {
    return (
        <div>
            <Container>
                <AdaptiveCard>
                    <div className="flex flex-col gap-4">
                        <div className="mb-3 flex flex-col md:flex-row md:items-center md:justify-end gap-2">
                            <PreschoolsListActions />
                        </div>
                        <PreschoolsListTable />
                    </div>
                </AdaptiveCard>
            </Container>
        </div>
    )
}

export default PreschoolsPage
