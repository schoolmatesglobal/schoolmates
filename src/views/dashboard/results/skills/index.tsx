import { AdaptiveCard, Container } from '@/components/shared'
import SkillsActions from './components/SkillsActions'
import SkillsTable from './components/SkillsTable'

const SkillsPage = () => {
    return (
        <div>
            <Container>
                <AdaptiveCard>
                    <div className="flex flex-col gap-4">
                        <div className="mb-3 flex flex-col md:flex-row md:items-center md:justify-end gap-2">
                            <SkillsActions />
                        </div>
                        <SkillsTable />
                    </div>
                </AdaptiveCard>
            </Container>
        </div>
    )
}

export default SkillsPage
