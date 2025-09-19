import { AdaptiveCard, Container } from '@/components/shared'
import StudentsListTable from './components/StudentsListTable'

const Students = () => {
    return (
        <Container>
            <AdaptiveCard>
                <StudentsListTable />
            </AdaptiveCard>
        </Container>
    )
}

export default Students
