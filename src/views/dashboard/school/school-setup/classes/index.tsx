import { AdaptiveCard, Container } from '@/components/shared'
import ClassesListActions from './components/ClassesListActions'
import ClassesListTable from './components/ClassesListTable'

const ClassesPage = () => {
    return (
        <div>
            <Container>
                <AdaptiveCard>
                    <div className="flex flex-col gap-4">
                        <div className="mb-3 flex flex-col md:flex-row md:items-center md:justify-end gap-2">
                            <ClassesListActions />
                        </div>
                        <ClassesListTable />
                    </div>
                </AdaptiveCard>
            </Container>
        </div>
    )
}

export default ClassesPage
