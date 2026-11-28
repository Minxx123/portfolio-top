type ProjectGitHubLinkProps = {
    gitLink: string
    projectName: string
}

const githubClassName = "focus-visible:focus-ring inline-flex items-center gap-2.5 min-h-11 mt-5.5 py-2 px-3.25 border border-line rounded-lg bg-transparent text-mint font-bold font-mono text-[.83rem] leading-[1.35]"

export default function ProjectGitHubLink({ gitLink, projectName }: ProjectGitHubLinkProps) {
    const href = gitLink.trim()
    const label = `${projectName} on GitHub`

    return href ? (
        <a
            className={`${githubClassName} focus-visible:border-mint focus-visible:bg-[#8ce5ca12] hover:border-mint hover:bg-[#8ce5ca12]`}
            href={href}
            aria-label={label}
        >
            GitHub
        </a>
    ) : (
        <button className={`${githubClassName} disabled:text-muted`} type="button" disabled aria-label={label}>
            GitHub
        </button>
    )
}
