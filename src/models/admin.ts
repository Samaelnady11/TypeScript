import { User } from "./User";
import type { NoteBook } from "./notebook";

export class Admin extends User {
  constructor(id: number, name: string, email: string,
              password: string, phone: string, age: number) {
    super(id, name, email, password, phone, age);
  }

  
  manageNotes(notebook: NoteBook, action: "list" | "delete", noteId?: number): void {
    if (action === "list") {
      console.log(`[Admin ${this.name}] Notes in "${notebook.title}":`);
      notebook.getNotes().forEach(n => console.log(` - #${n.id} ${n.title}: ${n.preview()}`));
    } else if (action === "delete" && noteId !== undefined) {
      const ok = notebook.removeNote(noteId);
      console.log(ok ? `Note #${noteId} deleted` : `Note #${noteId} not found`);
    }
  }

  
  displayInfo(): void {
    console.log("--- ADMIN ---");
    super.displayInfo();
  }
}