import { mkdir, readFile, writeFile } from 'node:fs/promises'

// GitHub Pages serves directory indexes when opening a route directly.
const homeHtml = await readFile('dist/index.html', 'utf8')
const projectsHtml = homeHtml.replace(
  /(<meta property="og:url" content="[^"\s]+\/)"/,
  '$1projects/"',
)
await mkdir('dist/projects', { recursive: true })
await writeFile('dist/projects/index.html', projectsHtml)
