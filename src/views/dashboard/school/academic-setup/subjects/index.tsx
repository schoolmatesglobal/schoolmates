import { AdaptiveCard, Container } from '@/components/shared'
import SubjectListActions from './components/SubjectListActions'
import SubjectListTable from './components/SubjectListTable'

const SubjectsPage = () => {
    return (
        <div>
            <Container>
                <AdaptiveCard>
                    <div className="flex flex-col gap-4">
                        <div className="mb-3 flex flex-col md:flex-row md:items-center md:justify-end gap-2">
                            <SubjectListActions />
                        </div>
                        <SubjectListTable />
                    </div>
                </AdaptiveCard>
            </Container>
        </div>
    )
}

export default SubjectsPage
