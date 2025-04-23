import { AdaptiveCard, Container } from '@/components/shared'
import GradePointTable from './components/GradeListTable'
import GradePointActions from './components/GradeListActions'

const GradePointPage = () => {
    // const { getScoreGrading } = useResultGrading()
    return (
        <div>
            {/* <h3 className="mb-5">Grading Settings</h3> */}
            <Container>
                <AdaptiveCard>
                    <div className="flex flex-col gap-4">
                        <div className="mb-3 flex flex-col md:flex-row md:items-center md:justify-end gap-2">
                            {/* <h3>Grading Settings</h3> */}
                            <GradePointActions />
                        </div>
                        {/* <GradeListTableTools /> */}
                        <GradePointTable />
                    </div>
                </AdaptiveCard>
            </Container>
        </div>
    )
}

export default GradePointPage
