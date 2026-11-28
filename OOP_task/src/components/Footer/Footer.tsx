import HomeLogo from "../HomeLogo"

const Footer = ()=>{
    return (
        <footer>
            <div className="page-frame border-t border-t-line flex justify-between gap-4.5 items-center py-6.5 narrow:py-5">
                <HomeLogo
                    className="focus-visible:focus-ring inline-flex gap-[.5em] items-center justify-self-start font-bold font-mono leading-none tracking-[-.08em] text-[1.25rem]"
                    markClassName="inline-flex items-center justify-center w-[1.75em] aspect-square border border-[#8ce5ca40] rounded-lg bg-[#8ce5ca10] brand-mark"
                />
                <a className="focus-visible:focus-ring hover:text-mint text-muted text-[.85rem] font-bold" href="#top">Back to top</a>
            </div>
        </footer>
    )
}

export default Footer; 
