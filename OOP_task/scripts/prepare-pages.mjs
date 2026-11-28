import { copyFile, mkdir } from 'node:fs/promises'

// GitHub Pages serves directory indexes when opening a route directly.
await mkdir('dist/projects', { recursive: true })
await copyFile('dist/index.html', 'dist/projects/index.html')
