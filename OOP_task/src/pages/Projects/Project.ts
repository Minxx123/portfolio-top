import type { Data } from "./projectsDatas/data";

function copyProjectData<T extends Data>(data: T): T {
    return { ...data, techStacks: [...data.techStacks] };
}

export class Project<T extends Data> {
    private readonly data: T;

    constructor(data: T) {
        if (data.projectName.trim() === "") {
            throw new Error("Project title cannot be blank.");
        }

        this.data = copyProjectData(data);
    }

    getData(): T {
        return copyProjectData(this.data);
    }

    usesTechnology(technology: string): boolean {
        return this.data.techStacks.includes(technology);
    }
}
