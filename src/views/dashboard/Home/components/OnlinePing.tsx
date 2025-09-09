
const OnlinePing = () => {
    return (
        <div className="absolute top-[10px] right-[5px] w-6 h-6 bg-gradient-to-r from-green-400 to-emerald-500 rounded-full border-2 border-white shadow-lg flex items-center justify-center">
            <div className="absolute inset-0 bg-green-500 rounded-full animate-ping opacity-75"></div>
            <div className="relative w-2 h-2 bg-white rounded-full"></div>
        </div>
    )
}

export default OnlinePing
