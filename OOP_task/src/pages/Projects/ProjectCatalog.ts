import { Project } from "./Project";
import type { Data, GameData } from "./projectsDatas/data";

type CatalogData = {
    web: readonly Data[];
    games: readonly GameData[];
    publishing: readonly Data[];
};

export class ProjectCatalog {
    private readonly web: Project<Data>[];
    private readonly games: Project<GameData>[];
    private readonly publishing: Project<Data>[];

    constructor({ web, games, publishing }: CatalogData) {
        this.web = web.map(data => new Project(data));
        this.games = games.map(data => new Project(data));
        this.publishing = publishing.map(data => new Project(data));
    }

    findWebProjects(technology?: string): Project<Data>[] {
        return this.filter(this.web, technology);
    }

    findGames(technology?: string): Project<GameData>[] {
        return this.filter(this.games, technology);
    }

    findPublishingProjects(technology?: string): Project<Data>[] {
        return this.filter(this.publishing, technology);
    }

    getTechnologies(): string[] {
        const projects = [...this.web, ...this.games, ...this.publishing];
        const technologies = projects.flatMap(project => project.getData().techStacks);

        return [...new Set(technologies)].sort((a, b) => a.localeCompare(b, "en"));
    }

    private filter<T extends Data>(projects: readonly Project<T>[], technology?: string): Project<T>[] {
        if (technology === undefined) {
            return [...projects];
        }

        return projects.filter(project => project.usesTechnology(technology));
    }
}
