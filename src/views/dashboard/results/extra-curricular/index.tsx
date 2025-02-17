import { AdaptiveCard, Container } from '@/components/shared'
import React from 'react'
import ExtraCurricularActions from './components/ExtraCurricularActions'
import ExtraCurricularTable from './components/ExtraCurricularTable'

const ExtraCurricularPage = () => {
    return (
        <div>
            {/* <h3 className="mb-5">Extra Curricular</h3> */}
            <Container>
                <AdaptiveCard>
                    <div className="flex flex-col gap-4">
                        <div className="mb-3 flex flex-col md:flex-row md:items-center md:justify-end gap-2">
                            <ExtraCurricularActions />
                        </div>
                        <ExtraCurricularTable/>
                    </div>
                </AdaptiveCard>
            </Container>
        </div>
    )
}

export default ExtraCurricularPage
