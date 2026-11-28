import { EmotionDairyPreview, CommunityBoardPreview} from "../WebProjectsPreview"; 
import { SnakePreview, TetrisPreview, MinesweeperPreview } from "../GameProjectPreview";
import { AIBoardPreview } from "../PublishingProjectPreview";
import React from "react";

export interface Data  {
    id: number,    
    preview: ()=> React.JSX.Element, 
    projectName: string; 
    projectInfo: string; 
    techStacks: string[], 
    explanation: string; 
    gitLink: string; 
    anchor?: string;
}

export const webDatas: Data[] = [
    {
        id: 0,
        preview: EmotionDairyPreview,
        projectName: "Emotion Diary",
        projectInfo: "A mood journal for writing daily entries, choosing how you felt, and browsing past entries by month.",
        techStacks: ["React", "TypeScript", "React Router"],
        explanation: "I built screens for creating, reading, editing, and deleting entries. React Router handles navigation, and a reducer and context share diary state across screens.",
        gitLink: "https://github.com/jacob123-spade/Emotion-Diary-TypeScript-",
    },
    {
        id: 1,
        preview: CommunityBoardPreview,
        anchor: "oops-board",
        projectName: "OOPS Community Board",
        projectInfo: "An open-source team project for a community forum with discussion boards, announcements, and post search.",
        techStacks: ["React", "JavaScript", "CSS"],
        explanation: "My frontend contributions included discussion and announcement boards, post details and search, and profile editing and activity views.",
        gitLink: "https://github.com/KangWooSung3473/OOPS",
    },
]; 

export interface GameData extends Data {
    gameType: "Browser game" | "Desktop game";
}

export const gameDatas: GameData[] = [
    {
        id: 0,
        preview: SnakePreview,
        gameType: "Browser game",
        projectName: "Snake",
        projectInfo: "A grid-based browser game with keyboard controls, score tracking, and a high score saved on the device.",
        techStacks: ["JavaScript", "CSS Grid", "localStorage"],
        explanation: "A timed loop updates movement, grows the snake when it reaches food, and ends the round on wall or body collisions.",
        gitLink: "https://github.com/binaryhamin/Snake-Game",
    },
    {
        id: 1,
        preview: TetrisPreview,
        gameType: "Desktop game",
        anchor: "tetris-project",
        projectName: "Tetris",
        projectInfo: "A falling-block puzzle with keyboard controls, a next-piece preview, and scoring for clearing rows.",
        techStacks: ["Python", "Pygame"],
        explanation: "A Pygame timer moves the active piece down. The game checks collisions during movement and rotation, locks pieces into the grid, and removes completed rows.",
        gitLink: "https://github.com/jacob123-spade/Tetris-Pygame-v2",
    },
    {
        id: 2,
        preview: MinesweeperPreview,
        gameType: "Desktop game",
        anchor: "minesweeper-project",
        projectName: "Minesweeper",
        projectInfo: "A logic puzzle with randomly placed mines, a timer, and flags to mark suspected mine locations.",
        techStacks: ["Python", "Pygame"],
        explanation: "Each cell tracks whether it’s hidden, revealed, or flagged. The game counts adjacent mines and reveals neighboring cells when a revealed cell has no mines around it.",
        gitLink: "https://github.com/jacob123-spade/MineSweeper-Pygame",
    },
];

export const publishingDatas: Data[] = [
    {
        id: 0,
        preview: AIBoardPreview,
        projectName: "AI-BOARD Prototype",
        projectInfo: "A community board prototype covering the post list, editor, post detail, and an AI dashboard mockup.",
        techStacks: ["HTML", "CSS", "JavaScript"],
        explanation: "I implemented a shared sidebar, table, form, and card layouts. A small JavaScript handler switches between the four screens.",
        gitLink: "https://github.com/binaryhamin/publishing_project",
    },
];
