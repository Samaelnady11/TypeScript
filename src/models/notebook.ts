import { Note } from "./note";
import type { User } from "./User";

export class NoteBook {
  public id: number;
  public title: string;
  private notes: Note[] = [];   // Composition
  private nextNoteId = 1;

  constructor(id: number, title: string) {
    this.id = id;
    this.title = title;
  }

  addNote(title: string, content: string, author: User): Note {
    const note = new Note(this.nextNoteId++, title, content, author);
    this.notes.push(note);
    return note;
  }

  removeNote(noteId: number): boolean {
    const before = this.notes.length;
    this.notes = this.notes.filter(n => n.id !== noteId);
    return this.notes.length < before;
  }

  getNotes(): Note[] {
    return this.notes;
  }
}