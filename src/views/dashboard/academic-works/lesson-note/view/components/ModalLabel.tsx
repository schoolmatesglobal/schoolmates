interface ModalLabelProps {
    children: React.ReactNode
}

const ModalLabel = ({ children }: ModalLabelProps) => {
    return (
        <label className="block text-sm font-bold text-gray-700 mb-[5px] bg-blue-500/10 px-[8px] py-[5px] rounded-[10px]">
            {children}
        </label>
    )
}

export default ModalLabel