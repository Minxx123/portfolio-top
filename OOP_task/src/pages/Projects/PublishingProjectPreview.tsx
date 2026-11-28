export function AIBoardPreview() {
    return (
        <div className="grid place-items-center min-w-0 min-h-[clamp(156px,22vw,250px)] p-[clamp(20px,4vw,44px)] bg-[#26372d] tablet:p-[clamp(22px,4vw,38px)]" aria-hidden="true">
            <div className="w-full max-w-93.75 @container overflow-hidden border border-[#63768d] rounded-[9px] bg-[#141c29] shadow-[7px_9px_0_#050b1466]">
                <div className="flex gap-1 py-2 px-2.5 border-b border-b-line">
                    <span className="w-1.25 h-1.25 rounded-full bg-mint opacity-55" />
                    <span className="w-1.25 h-1.25 rounded-full bg-mint opacity-55" />
                    <span className="w-1.25 h-1.25 rounded-full bg-mint opacity-55" />
                </div>
                <div className="grid grid-cols-[minmax(0,1fr)_minmax(0,2.4fr)] min-h-25 text-[#edf5e9] bg-[#182621]">
                    <div className="grid content-start gap-2.25 p-[13%] bg-[#2b4036] text-[clamp(.55rem,4cqw,.85rem)] font-extrabold">
                        AI-BOARD
                        <i className="block h-1 rounded-sm bg-[#9fb5a3]" />
                        <i className="block h-1 rounded-sm bg-[#9fb5a3]" />
                        <i className="block h-1 rounded-sm bg-[#9fb5a3]" />
                    </div>
                    <div className="grid content-start gap-2.25 p-[7%]">
                        <i className="block h-3 rounded-sm bg-[#9fb5a3] w-[65%]" />
                        <i className="block h-3 rounded-sm bg-[#395045]" />
                        <i className="block h-3 rounded-sm bg-[#395045]" />
                        <i className="block h-3 rounded-sm bg-[#395045]" />
                    </div>
                </div>
            </div>
        </div>
    )
}
