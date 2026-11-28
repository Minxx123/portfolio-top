import { Link, useLocation } from "react-router-dom"

type HomeLogoProps = {
    className: string
    markClassName: string
}

export default function HomeLogo({ className, markClassName }: HomeLogoProps) {
    const { pathname } = useLocation()
    const logo = (
        <>
            <span className={markClassName} aria-hidden="true" />
            Minux
        </>
    )

    return pathname === "/" ? (
        <a className={className} href="#top" aria-label="Minux — Back to top">{logo}</a>
    ) : (
        <Link className={className} to="/" aria-label="Minux home">{logo}</Link>
    )
}
