import Footer from "../../components/Footer/Footer"
import Header from "../../components/Header/Header"
import ProjectsHeader from "./ProjectsHeader";
import WideProjectCard from "./WideProjectCard";
import GameProjectCard from "./GameProjectCard";
import { gameDatas, publishingDatas, webDatas } from "./projectsDatas/data";

const Projects = ()=>{
    return (
        <>
            <Header/>
            <main id="main-content">
                <section className="page-frame py-[clamp(34px,5vw,70px)] scroll-mt-6" id="projects" aria-labelledby="projects-title">
                    <ProjectsHeader/>

                    {/* TODO: 카테고리 섹션의 제목과 공통 래퍼를 분리하고, Games의 카드 그리드를 레이아웃 옵션으로 두기 */}
                    <div className="grid gap-[clamp(44px,5.5vw,80px)]">
                        <section className="group scroll-mt-6" id="web-project" aria-labelledby="web-title">
                            <h2 className="mb-[clamp(18px,2.4vw,30px)] text-[clamp(1.32rem,2.1vw,1.85rem)] tracking-[-.045em] leading-[1.15] group-target:text-mint font-bold" id="web-title">Web development</h2>
                            {webDatas.map(({ id, ...project }) => (
                                <WideProjectCard key={id} {...project} className="mt-[clamp(24px,3.1vw,42px)]" />
                            ))}
                        </section>

                        <section className="group scroll-mt-6 pt-[clamp(22px,3vw,38px)] border-t border-t-line" id="game-project" aria-labelledby="game-title">
                            <h2 className="mb-[clamp(18px,2.4vw,30px)] text-[clamp(1.32rem,2.1vw,1.85rem)] tracking-[-.045em] leading-[1.15] group-target:text-mint font-bold" id="game-title">Games</h2>
                            <div className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,285px),1fr))] gap-[clamp(24px,2.8vw,38px)] items-start phone:grid-cols-1">
                                {gameDatas.map(({ id, ...game }) => (
                                    <GameProjectCard key={id} {...game} />
                                ))}
                            </div>
                        </section>

                        <section className="group scroll-mt-6 pt-[clamp(22px,3vw,38px)] border-t border-t-line" id="publishing-project" aria-labelledby="publishing-title">
                            <h2 className="mb-[clamp(18px,2.4vw,30px)] text-[clamp(1.32rem,2.1vw,1.85rem)] tracking-[-.045em] leading-[1.15] group-target:text-mint font-bold" id="publishing-title">UI publishing</h2>
                            {publishingDatas.map(({ id, ...project }) => (
                                <WideProjectCard key={id} {...project} />
                            ))}
                        </section>
                    </div>
                </section>
            </main>
            <Footer/>
        </>
    )
}

export default Projects; 
