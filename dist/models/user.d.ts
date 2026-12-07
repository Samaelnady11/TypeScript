import type { NoteBook } from "./notebook";
export declare class User {
    protected id: number;
    name: string;
    email: string;
    private password;
    protected phone: string;
    private _age;
    private notebooks;
    constructor(id: number, name: string, email: string, password: string, phone: string, age: number);
    get age(): number;
    set age(value: number);
    getId(): number;
    checkPassword(pass: string): boolean;
    addNotebook(notebook: NoteBook): void;
    removeNotebook(notebookId: number): void;
    getNotebooks(): NoteBook[];
    displayInfo(): void;
}
