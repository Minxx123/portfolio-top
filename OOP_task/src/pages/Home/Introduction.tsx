import { Link } from "react-router-dom"

const Introduction = ()=>{
    return (
        <section className="page-frame grid grid-cols-[minmax(0,1.16fr)_minmax(0,1fr)] gap-[clamp(28px,5vw,80px)] items-center
            py-[clamp(44px,5.3vw,76px)] tablet:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)]
            tablet:gap-[clamp(24px,3.8vw,36px)] phone:grid-cols-1 phone:gap-7.5 phone:py-10.25" aria-labelledby="hero-title">
            <div className="pb-6.25 tablet:pb-0">
                <p className="inline-flex gap-2.5 items-center mb-5.75 text-muted font-semibold font-mono text-[clamp(.75rem,2.9vw,.88rem)] leading-normal motion-safe:animate-rise-in"><span className="flex-none w-2.25 h-2.25 rounded-full bg-mint ring-4 ring-[#8ce5ca1a]" aria-hidden="true"></span>Computer Engineering · 3rd year</p>
                <h1 className="text-[clamp(4rem,8.25vw,8rem)] font-extrabold tracking-[-.065em] leading-[.91]
                    phone:text-[clamp(3.35rem,12.2vw,5.6rem)] narrow:text-[clamp(2.65rem,15vw,3.35rem)] motion-safe:animate-rise-in
                    motion-safe:[animation-delay:70ms]" id="hero-title">Hi, I’m<br /><em className="text-mint not-italic leading-[1.03]">Minux<span className="text-mint">.</span></em></h1>
                <p className="max-w-[37ch] mt-6 text-muted text-[clamp(1rem,1.45vw,1.2rem)] leading-[1.65] phone:mt-4.5 motion-safe:animate-rise-in motion-safe:[animation-delay:140ms]">I’m a computer engineering student based in Korea. I build web interfaces, make games for the browser and desktop, and turn designs into responsive pages.</p>
                <div className="flex flex-wrap gap-2.5 mt-7 narrow:grid motion-safe:animate-rise-in motion-safe:[animation-delay:210ms]">
                    <Link className="focus-visible:focus-ring inline-flex items-center justify-center gap-2.25 min-h-12.25 py-2.5 px-4.25 border
                        rounded-[99px] text-[.88rem] font-bold border-mint bg-mint text-page hover:border-mint-bright
                        hover:bg-mint-bright tablet:px-3.25 motion-safe:transition-colors motion-safe:duration-180
                        motion-safe:ease-[ease]" to="/projects">Browse projects</Link>
                </div>
            </div>

            <div className="relative isolate grid place-items-center @container overflow-hidden aspect-[1.16] border border-line
                rounded-[18px]
                [background:radial-gradient(ellipse_at_72%_24%,#29465a99,transparent_65%),radial-gradient(#6984914d_1px,transparent_1px)_0_0/18px_18px,#131c29]
                before:absolute before:-z-1 before:inset-[9%] before:border before:border-[#7bcbb625] before:rounded-[18px]
                motion-safe:animate-rise-in motion-safe:[animation-delay:210ms]" aria-hidden="true">
                <div className="grid grid-rows-[auto_1fr] w-[67%] aspect-[1.44] overflow-hidden border border-[#7395ac66] rounded-[14px]
                    bg-[#101820] shadow-[10px_14px_0_#080d164f,0_0_42px_#72ddc11a] transform-[rotate(-5deg)]
                    motion-safe:animate-settle-in">
                    <div className="flex gap-1.5 py-2.75 px-3.25 border-b border-b-[#7395ac38] bg-[#1a2632]"><span className="w-1.5 h-1.5 rounded-full bg-mint"></span><span className="w-1.5 h-1.5 rounded-full bg-[#6a8396]"></span><span className="w-1.5 h-1.5 rounded-full bg-[#6a8396]"></span></div>
                    <span className="inline-flex items-center justify-center py-[7%] text-[clamp(2.5rem,26cqw,8.5rem)] drop-shadow-[0_0_16px_#8ce5ca45] brand-mark"></span>
                </div>
            </div>
        </section>
    )
}

export default Introduction; 
