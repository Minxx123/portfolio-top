import type { Data } from "./projectsDatas/data";
import ProjectGitHubLink from "./ProjectGitHubLink";

type WideProjectCardProps = Omit<Data, "id"> & {
    className?: string;
};

const WideProjectCard = ({
    preview: Preview,
    projectName,
    projectInfo,
    techStacks,
    explanation,
    gitLink,
    anchor,
    className = "",
}: WideProjectCardProps) => {
    return (
        <article className={`scroll-mt-6 grid overflow-hidden border border-line rounded-[18px] bg-surface
            grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] target:border-mint phone:grid-cols-1
            motion-safe:project-reveal motion-safe:transition-transform motion-safe:hover:-translate-y-1 ${className}`} id={anchor}>
            <Preview/>
            <div className="self-center p-[clamp(22px,3.8vw,54px)] tablet:p-[clamp(22px,4vw,38px)]">
                <h3 className="mb-3 text-[clamp(1.45rem,3vw,2.4rem)] tracking-[-.056em] leading-[1.1] font-bold">{projectName}</h3>
                <p className="text-muted">{projectInfo}</p>
                <ul className="flex flex-wrap gap-1.75 mt-5.25 p-0 list-none" aria-label="Technologies">
                    {techStacks.map((stack)=>{
                        return <li key={stack} className="py-1 px-2.75 border border-line rounded-[99px] text-mint text-[.76rem] font-bold">{stack}</li>
                    })}
                </ul>
                <p className="text-muted mt-5 pt-4 border-t border-t-line text-[.92rem]">{explanation}</p>
                <ProjectGitHubLink gitLink={gitLink} projectName={projectName} />
            </div>
        </article>
    )
}

export default WideProjectCard;
