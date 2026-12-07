import { User } from "./models/User";
import { Admin } from "./models/admin";
import { NoteBook } from "./models/notebook";
import { Storage } from "./models/storage";// 1 + 2: User and Admin (inheritance)
const user = new User(1, "Ahmed", "ahmed@mail.com", "1234", "01012345678", 25);
const admin = new Admin(2, "Sara", "sara@mail.com", "admin", "01099999999", 30);
user.displayInfo();
admin.displayInfo();

// 5: Aggregation (user owns notebooks)
const notebook = new NoteBook(1, "Work");
user.addNotebook(notebook);
console.log("Notebooks owned by user:", user.getNotebooks().length);

// 3 + 4 + 6: Notes, Composition, Association
notebook.addNote("Meeting", "Discuss the project plan with the team tomorrow", user);
notebook.addNote("Todo", "Buy milk", user);
notebook.getNotes().forEach(n =>
  console.log(`#${n.id} ${n.title}: ${n.preview()} (author: ${n.author.name}, userId: ${n.userId})`)
);

// Admin manages notes
admin.manageNotes(notebook, "list");
admin.manageNotes(notebook, "delete", 2);
admin.manageNotes(notebook, "list");

// 7: Generics
const storage = new Storage<User>();
storage.addItem(user);
storage.addItem(admin);
console.log("Stored users:", storage.getAllItems().map(u => u.name));
storage.removeItem(user);
console.log("After remove:", storage.getAllItems().map(u => u.name));

const numbers = new Storage<number>();
numbers.addItem(10);
numbers.addItem(20);
console.log("Numbers:", numbers.getAllItems());

// Age validation
try {
  new User(3, "Kid", "kid@mail.com", "x", "010", 10);
} catch (e) {
  console.log("Error:", (e as Error).message);
}