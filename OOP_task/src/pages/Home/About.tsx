const About = ()=>{
    return (
        <div className="page-frame border-t border-t-line py-[clamp(34px,5vw,70px)] scroll-mt-6 grid grid-cols-[1fr_1fr] gap-[clamp(26px,5vw,70px)] phone:grid-cols-1" id="about">
            <section aria-labelledby="about-title">
                <h2 className="text-[clamp(2.2rem,4.2vw,3.75rem)] tracking-[-.055em] leading-[1.05] font-bold" id="about-title">About me<span className="text-mint">.</span></h2>
                <p className="text-muted max-w-[45ch] mt-3.5">I’m in my third year of computer engineering. Working on web projects and games lets me put both sides of my studies into practice, from how the logic works to how people interact with the screen.</p>
                <dl className="mt-5.5">
                    <div className="grid grid-cols-[minmax(90px,30%)_1fr] gap-3 py-3 border-t border-t-line text-[.92rem]"><dt className="font-bold">Education</dt><dd className="m-0 text-muted">Computer Engineering · 3rd year</dd></div>
                    <div className="grid grid-cols-[minmax(90px,30%)_1fr] gap-3 py-3 border-t border-t-line text-[.92rem]"><dt className="font-bold">Based in</dt><dd className="m-0 text-muted">Korea</dd></div>
                </dl>
            </section>

            <section aria-labelledby="toolbox-title">
                <h2 className="text-[clamp(2.2rem,4.2vw,3.75rem)] tracking-[-.055em] leading-[1.05] font-bold" id="toolbox-title">Tools I use<span className="text-mint">.</span></h2>
                <dl className="mt-5.5">
                    <div className="grid grid-cols-[minmax(90px,30%)_1fr] gap-3 py-3 border-t border-t-line text-[.92rem]"><dt className="font-bold">Frontend</dt><dd className="m-0 text-muted">React, TypeScript, JavaScript</dd></div>
                    <div className="grid grid-cols-[minmax(90px,30%)_1fr] gap-3 py-3 border-t border-t-line text-[.92rem]"><dt className="font-bold">UI publishing</dt><dd className="m-0 text-muted">HTML, CSS, responsive layouts</dd></div>
                    <div className="grid grid-cols-[minmax(90px,30%)_1fr] gap-3 py-3 border-t border-t-line text-[.92rem]"><dt className="font-bold">Games</dt><dd className="m-0 text-muted">Python, Pygame, JavaScript</dd></div>
                </dl>
            </section>
        </div>
    )
}

export default About; 