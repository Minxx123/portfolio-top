import type { GameData } from "./projectsDatas/data"

import ProjectGitHubLink from "./ProjectGitHubLink"

const GameProjectCard = ({
    preview: Preview,
    projectName,
    projectInfo,
    techStacks,
    explanation,
    gitLink,
    gameType,
    anchor,
}: Omit<GameData, "id">) => {
    const anchorClassName = anchor ? "scroll-mt-6 " : ""

    return (
        <article
            className={`${anchorClassName}grid overflow-hidden border border-line rounded-[18px] bg-surface target:border-mint
                motion-safe:project-reveal motion-safe:transition-transform motion-safe:hover:-translate-y-1`}
            id={anchor}
        >
            <Preview />
            <div className="self-center p-[clamp(24px,2.5vw,36px)]">
                <p className="text-mint mb-2.25 text-[.79rem] font-extrabold">{gameType}</p>
                <h3 className="mb-3 text-[clamp(1.5rem,2.5vw,2rem)] tracking-[-.056em] leading-[1.1] font-bold">{projectName}</h3>
                <p className="text-muted">{projectInfo}</p>
                <ul className="flex flex-wrap gap-1.75 mt-5.25 p-0 list-none" aria-label="Technologies">
                    {techStacks.map(stack => (
                        <li key={stack} className="py-1 px-2.75 border border-line rounded-[99px] text-mint text-[.76rem] font-bold">{stack}</li>
                    ))}
                </ul>
                <p className="text-muted mt-5 pt-4 border-t border-t-line text-[.92rem]">{explanation}</p>
                <ProjectGitHubLink gitLink={gitLink} projectName={projectName} />
            </div>
        </article>
    )
}

export default GameProjectCard
