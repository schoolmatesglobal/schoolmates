import { TagComp } from '@/components/my_components/TagComp'
import { Button, Dialog, Select } from '@/components/ui'
import { useAtom } from 'jotai'
import { IoMdAdd } from 'react-icons/io'
import { periodOptions, termOptions } from '../util/constant'
import { ptsModalAtom, ptsValuesAtom, tagValuesAtom } from '../util/store'

const SheetHeader = () => {
    const [ptsModal, setPtsModal] = useAtom(ptsModalAtom)
    const [ptsValues, setPtsValues] = useAtom(ptsValuesAtom)
    const [tagValues, setTagValues] = useAtom(tagValuesAtom)

    return (
        <div className="">
            <div className="flex flex-col space-y-[20px] md:space-y-0 md:flex-row md:items-center md:justify-between">
                <div className="flex flex-col">
                    {/* <h3 className="mb-[5px]">Sheetin</h3> */}
                    <div className="flex items-center gap-[10px] flex-wrap">
                        <TagComp
                            value={tagValues.term?.label}
                            defaultValue="Term"
                            state="Default"
                        />
                        <TagComp
                            value={tagValues.period?.label}
                            defaultValue="Period"
                            state="Default"
                        />
                    </div>
                </div>
                <div className="flex items-center">
                    <Button
                        size="md"
                        variant="default"
                        icon={<IoMdAdd />}
                        onClick={() => setPtsModal(true)}
                    >
                        Select
                    </Button>
                </div>
            </div>

            <Dialog
                shouldCloseOnOverlayClick={false}
                shouldCloseOnEsc={false}
                isOpen={ptsModal}
                onClose={() => setPtsModal(false)}
            >
                <h5 className="mb-[10px] md:mb-[15px]">Select Parameters</h5>
                <div className="py-[10px] md:py-[20px] border-t">
                    <div className="mb-[10px] md:mb-[20px]">
                        <p className="text-[13px] md:text-[15px] mb-[10px] px-[5px]">Term</p>
                        <Select
                            isSearchable={false}
                            placeholder="Select Term"
                            options={termOptions}
                            value={ptsValues.term}
                            onChange={(value) =>
                                setPtsValues({
                                    ...ptsValues,
                                    term: value,
                                })
                            }
                        />
                    </div>
                    <div className="mb-[10px] md:mb-[20px]">
                        <p className="text-[13px] md:text-[15px] mb-[10px] px-[5px]">Period</p>
                        <Select
                            isSearchable={false}
                            placeholder="Select Period"
                            options={periodOptions}
                            value={ptsValues.period}
                            onChange={(value) =>
                                setPtsValues({
                                    ...ptsValues,
                                    period: value,
                                })
                            }
                        />
                    </div>
                </div>
                <div className="text-right mt-[10px] md:mt-[20px]">
                    <Button
                        className="ltr:mr-2 rtl:ml-2"
                        variant="plain"
                        onClick={() => {
                            setPtsModal(false)
                        }}
                    >
                        Cancel
                    </Button>
                    <Button
                        variant="solid"
                        disabled={
                            ptsValues?.period === null ||
                            ptsValues?.term === null
                        }
                        onClick={() => {
                            setTagValues({
                                period: ptsValues?.period,
                                term: ptsValues?.term,
                            })
                            setPtsModal(false)
                        }}
                    >
                        Continue
                    </Button>
                </div>
            </Dialog>
        </div>
    )
}

export default SheetHeader
