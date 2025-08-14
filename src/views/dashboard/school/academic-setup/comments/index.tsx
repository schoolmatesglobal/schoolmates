import { AdaptiveCard, Container } from '@/components/shared'
import CommentListActions from './components/CommentListActions'
import CommentListTable from './components/CommentListTable'

const CommentsPage = () => {
    return (
        <div>
            <Container>
                <AdaptiveCard>
                    <div className="flex flex-col gap-4">
                        <div className="mb-3 flex flex-col md:flex-row md:items-center md:justify-end gap-2">
                            <CommentListActions />
                        </div>
                        <CommentListTable />
                    </div>
                </AdaptiveCard>
            </Container>
        </div>
    )
}

export default CommentsPage
