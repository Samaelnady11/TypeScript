"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const user_1 = require("./models/user");
const admin_1 = require("./models/admin");
const notebook_1 = require("./models/notebook");
const storage_1 = require("./utils/storage");
const user = new user_1.User(1, "Ahmed", "ahmed@mail.com", "1234", "01000000000", 25);
const admin = new admin_1.Admin(2, "Sara", "sara@mail.com", "admin", "01111111111", 30);
// Aggregation
const nb = new notebook_1.NoteBook(1, "Study");
user.addNotebook(nb);
// Composition + Association
nb.addNote("OOP", "Inheritance, Composition, Aggregation and Association", user);
nb.addNote("TS", "Generics make code reusable", user);
user.displayInfo();
admin.displayInfo();
admin.manageNotes(nb, "list");
admin.manageNotes(nb, "delete", 1);
// Generics
const numbers = new storage_1.Storage();
numbers.addItem(10);
numbers.addItem(20);
numbers.removeItem(10);
console.log(numbers.getAllItems());
const users = new storage_1.Storage();
users.addItem(user);
console.log(users.getAllItems().length);
//# sourceMappingURL=main.js.map