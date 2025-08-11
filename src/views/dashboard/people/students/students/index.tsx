import StudentsListActions from './components/StudentsListActions'
import StudentsListTable from './components/StudentsListTable'
// import { Card } from '@/components/ui'
import { AdaptiveCard, Container } from '@/components/shared'

const Students = () => {
    return (
        <div>
            <Container>
                <AdaptiveCard>
                    <div className="flex flex-col gap-4">
                        <div className="mb-3 flex flex-col md:flex-row md:items-center md:justify-end gap-2">
                            <StudentsListActions />
                        </div>
                        <StudentsListTable />
                    </div>
                </AdaptiveCard>
            </Container>
        </div>
    )
}

export default Students
