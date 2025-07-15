import { AdaptiveCard, Container } from '@/components/shared'
import PreschoolSubjectsHeader from './components/PreschoolSubjectsHeader'
import PreschoolSubjectListActions from './components/PreschoolSubjectListActions'
import PreschoolSubjectListTable from './components/PreschoolSubjectListTable'
import { Card } from '@/components/ui'
import { useAtomValue } from 'jotai'
import { preschoolSubjectsTagValuesAtom } from './util/subjectStore'

const PreschoolSubjectsPage = () => {
    const tagValues = useAtomValue(preschoolSubjectsTagValuesAtom)

    return (
        <div className="flex flex-col space-y-2 md:space-y-3">
            <Card>
                <PreschoolSubjectsHeader />
            </Card>

            {/* No parameters warning */}
            {!tagValues?.period && (
                <Card>
                    <div className="min-h-[45vh] md:min-h-[60vh]">
                        {
                            <div className="w-full flex min-h-[45vh] md:min-h-[60vh] my-auto justify-center items-center">
                                <img
                                    src="/img/others/result_teacher.png"
                                    className="h-[300px] md:h-[400px] w-fit object-contain"
                                />
                            </div>
                        }
                    </div>
                </Card>
            )}

            {tagValues?.period && (
                <Container>
                    <AdaptiveCard>
                        <div className="flex flex-col gap-4">
                            {/* <div className="mb-3 flex flex-col md:flex-row md:items-center md:justify-end gap-2">
                                <PreschoolSubjectListActions />
                            </div> */}
                            <PreschoolSubjectListTable />
                        </div>
                    </AdaptiveCard>
                </Container>
            )}
        </div>
    )
}

export default PreschoolSubjectsPage
