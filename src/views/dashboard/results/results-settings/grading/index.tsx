import { AdaptiveCard, Container } from '@/components/shared'
import GradeListActions from './components/GradeListActions'
import GradeListTable from './components/GradeListTable'

const GradingPage = () => {
    // const { getScoreGrading } = useResultGrading()
    return (
        <div>
            {/* <h3 className="mb-5">Grading Settings</h3> */}
            <Container>
                <AdaptiveCard>
                    <div className="flex flex-col gap-4">
                        <div className="mb-3 flex flex-col md:flex-row md:items-center md:justify-end gap-2">
                            {/* <h3>Grading Settings</h3> */}
                            <GradeListActions  />
                        </div>
                        {/* <GradeListTableTools /> */}
                        <GradeListTable />
                    </div>
                </AdaptiveCard>
            </Container>
        </div>
    )
}

export default GradingPage
