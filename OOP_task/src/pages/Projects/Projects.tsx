import { useState } from "react";
import Footer from "../../components/Footer/Footer"
import Header from "../../components/Header/Header"
import ProjectsHeader from "./ProjectsHeader";
import WideProjectCard from "./WideProjectCard";
import GameProjectCard from "./GameProjectCard";
import { gameDatas, publishingDatas, webDatas } from "./projectsDatas/data";
import { ProjectCatalog } from "./ProjectCatalog";

const catalog = new ProjectCatalog({ web: webDatas, games: gameDatas, publishing: publishingDatas });
const technologies = catalog.getTechnologies();
const emptyMessage = "No projects in this category use the selected technology.";

const Projects = ()=>{
    const [selectedTechnology, setSelectedTechnology] = useState("");
    const technology = selectedTechnology || undefined;
    const webProjects = catalog.findWebProjects(technology);
    const games = catalog.findGames(technology);
    const publishingProjects = catalog.findPublishingProjects(technology);
    const projectCount = webProjects.length + games.length + publishingProjects.length;

    return (
        <>
            <Header/>
            <main className="motion-safe:overflow-x-clip" id="main-content">
                <section className="page-frame py-[clamp(34px,5vw,70px)] scroll-mt-6" id="projects" aria-labelledby="projects-title">
                    <ProjectsHeader/>

                    <div className="mb-8 flex flex-wrap items-center gap-3">
                        <label className="font-semibold" htmlFor="project-technology">Technology</label>
                        <select
                            className="focus-visible:focus-ring min-h-11 rounded-lg border border-line bg-surface px-3 text-ink"
                            id="project-technology"
                            value={selectedTechnology}
                            onChange={event => setSelectedTechnology(event.currentTarget.value)}
                        >
                            <option value="">All technologies</option>
                            {technologies.map(tech => <option key={tech} value={tech}>{tech}</option>)}
                        </select>
                        <p className="text-sm text-muted" role="status">
                            {projectCount} {projectCount === 1 ? "project" : "projects"}
                        </p>
                    </div>

                    <div className="grid gap-[clamp(44px,5.5vw,80px)]">
                        <section className="group scroll-mt-6" id="web-project" aria-labelledby="web-title">
                            <h2 className="mb-[clamp(18px,2.4vw,30px)] text-[clamp(1.32rem,2.1vw,1.85rem)] tracking-[-.045em] leading-[1.15] group-target:text-mint font-bold" id="web-title">Web development</h2>
                            {webProjects.length === 0 && <p className="text-muted">{emptyMessage}</p>}
                            {webProjects.map(project => {
                                const { id, ...data } = project.getData();

                                return <WideProjectCard key={id} {...data} className="mt-[clamp(24px,3.1vw,42px)]" />;
                            })}
                        </section>

                        <section className="group scroll-mt-6 pt-[clamp(22px,3vw,38px)] border-t border-t-line" id="game-project" aria-labelledby="game-title">
                            <h2 className="mb-[clamp(18px,2.4vw,30px)] text-[clamp(1.32rem,2.1vw,1.85rem)] tracking-[-.045em] leading-[1.15] group-target:text-mint font-bold" id="game-title">Games</h2>
                            {games.length === 0 && <p className="text-muted">{emptyMessage}</p>}
                            <div className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,285px),1fr))] gap-[clamp(24px,2.8vw,38px)] items-start phone:grid-cols-1">
                                {games.map(project => {
                                    const { id, ...game } = project.getData();

                                    return <GameProjectCard key={id} {...game} />;
                                })}
                            </div>
                        </section>

                        <section className="group scroll-mt-6 pt-[clamp(22px,3vw,38px)] border-t border-t-line" id="publishing-project" aria-labelledby="publishing-title">
                            <h2 className="mb-[clamp(18px,2.4vw,30px)] text-[clamp(1.32rem,2.1vw,1.85rem)] tracking-[-.045em] leading-[1.15] group-target:text-mint font-bold" id="publishing-title">UI publishing</h2>
                            {publishingProjects.length === 0 && <p className="text-muted">{emptyMessage}</p>}
                            {publishingProjects.map(project => {
                                const { id, ...data } = project.getData();

                                return <WideProjectCard key={id} {...data} />;
                            })}
                        </section>
                    </div>
                </section>
            </main>
            <Footer/>
        </>
    )
}

export default Projects; 
