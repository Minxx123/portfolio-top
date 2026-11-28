const ProjectsHeader = ()=>{
    return (
        <header className="mb-[clamp(30px,4vw,56px)] pb-[clamp(26px,3.5vw,48px)] border-b border-b-line">
            <h1 className="text-[clamp(3.35rem,8vw,7rem)] font-extrabold tracking-[-.065em] leading-[.98] motion-safe:animate-rise-in" id="projects-title">Projects<span className="text-mint">.</span></h1>
            <p className="max-w-[44ch] mt-4.5 text-muted text-[clamp(1rem,1.45vw,1.2rem)] leading-[1.65]
                motion-safe:animate-rise-in motion-safe:[animation-delay:70ms]">Web apps, browser and desktop games, and UI prototypes I’ve worked on.</p>
            <nav className="flex flex-wrap gap-1.5 mt-6 motion-safe:animate-rise-in motion-safe:[animation-delay:140ms]" aria-label="Project categories">
                <a className="focus-visible:focus-ring inline-flex items-center min-h-11 px-3.5 border border-line rounded-[99px] text-muted
                    text-[.85rem] font-bold hover:border-mint hover:text-mint phone:px-2.75" href="#web-project">Web</a>
                <a className="focus-visible:focus-ring inline-flex items-center min-h-11 px-3.5 border border-line rounded-[99px] text-muted
                    text-[.85rem] font-bold hover:border-mint hover:text-mint phone:px-2.75" href="#game-project">Games</a>
                <a className="focus-visible:focus-ring inline-flex items-center min-h-11 px-3.5 border border-line rounded-[99px] text-muted
                    text-[.85rem] font-bold hover:border-mint hover:text-mint phone:px-2.75" href="#publishing-project">UI publishing</a>
            </nav>
        </header>
    )
}

export default ProjectsHeader; 