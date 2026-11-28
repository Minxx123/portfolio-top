import type { ReactNode } from "react"

type GameBoardProps = {
    background: string
    boardClassName: string
    children: ReactNode
}

function GameBoard({ background, boardClassName, children }: GameBoardProps) {
    return (
        <div className={`grid place-items-center min-w-0 min-h-[clamp(164px,17vw,205px)] p-[clamp(22px,3vw,38px)] ${background}`} aria-hidden="true">
            <div className={`relative w-[min(100%,222px)] aspect-[1.7] overflow-hidden border border-[#556981] rounded-[9px]
                [background:linear-gradient(90deg,#ffffff15_1px,transparent_1px)_0_0/10%_16.67%,linear-gradient(#ffffff15_1px,transparent_1px)_0_0/10%_16.67%,#121a29]
                shadow-[7px_9px_0_#050b1466] ${boardClassName}`}>
                {children}
            </div>
        </div>
    )
}

export function SnakePreview() {
    return (
        <GameBoard
            background="bg-[#1d2636]"
            boardClassName="before:absolute before:block before:rounded-[3px] before:inset-[49%_auto_auto_20%]
                before:w-[40%] before:h-[15%] before:bg-[#abdb92] after:absolute after:block after:rounded-[3px]
                after:inset-[32%_auto_auto_50%] after:w-[10%] after:h-[27%] after:bg-[#abdb92]"
        >
            <span className="absolute block rounded-[3px] inset-[19%_auto_auto_72%] w-[7%] aspect-square bg-[#ffa591]" />
        </GameBoard>
    )
}

export function TetrisPreview() {
    return (
        <GameBoard background="bg-[#26203b]" boardClassName="grid grid-cols-10 grid-rows-6">
            <span className="m-px rounded-[3px] [grid-area:4/3/6/5] bg-[#e6bd80]" />
            <span className="m-px rounded-[3px] [grid-area:6/4/7/8] bg-mint" />
            <span className="m-px rounded-[3px] [grid-area:3/7/6/8] bg-[#baacee]" />
        </GameBoard>
    )
}

export function MinesweeperPreview() {
    return (
        <GameBoard background="bg-[#1e3337]" boardClassName="grid grid-cols-10 grid-rows-6">
            <span className="m-px rounded-[3px] grid place-items-center bg-[#263c50] text-mint font-bold font-mono text-[clamp(.76rem,2vw,1rem)] leading-none [grid-area:3/4]">1</span>
            <span className="m-px rounded-[3px] grid place-items-center bg-[#263c50] text-[#b1c5ff] font-bold font-mono text-[clamp(.76rem,2vw,1rem)] leading-none [grid-area:4/5]">2</span>
            <span className="m-px rounded-[3px] grid place-items-center bg-[#263c50] text-[#ffc198] font-bold font-mono text-[clamp(.76rem,2vw,1rem)] leading-none [grid-area:3/7]">⚑</span>
        </GameBoard>
    )
}
