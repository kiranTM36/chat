interface Props {
    message: string
}

const Popup: React.FC<Props> = ({ message }) => {
    return (
        <div className="fixed top-5 right-5 z-50 flex items-center gap-3 bg-[#4F39F6] text-white px-5 py-4 rounded-xl shadow-2xl shadow-indigo-500/30 animate-in slide-in-from-right fade-in duration-300 min-w-[260px]">

            <div className="bg-white/20 rounded-full p-2">
                <svg
                    className="w-5 h-5"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                >
                    <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="2.5"
                        d="M5 13l4 4L19 7"
                    />
                </svg>
            </div>

            <div>
                <p className="font-semibold text-sm">{message}</p>
                <p className="text-xs text-indigo-100 mt-1">
                    Your request has been processed.
                </p>
            </div>

        </div>
    )
}

export default Popup