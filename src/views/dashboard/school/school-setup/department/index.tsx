import { AdaptiveCard, Container } from '@/components/shared'
import DepartmentsListActions from './components/DepartmentsListActions'
import DepartmentsListTable from './components/DepartmentsListTable'

const DepartmentPage = () => {
    return (
        <div>
            <Container>
                <AdaptiveCard>
                    <div className="flex flex-col gap-4">
                        <div className="mb-3 flex flex-col md:flex-row md:items-center md:justify-end gap-2">
                            <DepartmentsListActions />
                        </div>
                        <DepartmentsListTable />
                    </div>
                </AdaptiveCard>
            </Container>
        </div>
    )
}

export default DepartmentPage
