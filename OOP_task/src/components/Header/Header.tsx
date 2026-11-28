import { NavLink, type NavLinkRenderProps } from "react-router-dom"
import HomeLogo from "../HomeLogo"

const navLinkClassName = ({ isActive }: NavLinkRenderProps) =>
    "focus-visible:focus-ring inline-flex items-center min-h-11 " +
    (isActive ? "text-mint underline underline-offset-[.45em]" : "hover:text-mint")

const Header = ()=>{
    return (
        <header>
            <div className="page-frame grid grid-cols-[1fr_auto] gap-6 items-center min-h-22 border-b border-b-line tablet:min-h-18 phone:min-h-16">
                <HomeLogo
                    className="focus-visible:focus-ring inline-flex gap-[.5em] items-center justify-self-start font-bold font-mono text-[1.3rem] leading-[1] tracking-[-.08em]"
                    markClassName="inline-flex items-center justify-center w-[1.75em] aspect-square border border-[#8ce5ca40] rounded-[8px] bg-[#8ce5ca10] brand-mark"
                />
                <nav className="flex gap-[clamp(20px,3.1vw,48px)] text-muted text-[.9rem] font-semibold narrow:text-[.84rem]" aria-label="Main navigation">
                    <NavLink to="/" end className={navLinkClassName}>Home</NavLink>
                    <NavLink to="/projects" className={navLinkClassName}>Projects</NavLink>
                </nav>
            </div>
        </header>
    )
}

export default Header; 
