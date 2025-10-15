
const readline = require("readline-sync");
let tasks = [];

while (true) {
  let choice = readline.question(`
1.View  2.Add  3.Mark Done  4.Delete  5.Exit
Enter choice: `);

  if (choice === "1") {
    tasks.length === 0
      ? console.log("No tasks!")
      : tasks.forEach((t, i) => console.log(`${i + 1}. ${t.name} [${t.done ? "✅" : "❌"}]`));
  } 
  else if (choice === "2") {
    tasks.push({ name: readline.question("Task: "), done: false });
    console.log("Task added!");
  } 
  else if (choice === "3" || choice === "4") {
    if (tasks.length === 0) console.log("No tasks!");
    else {
      let i = readline.questionInt("Task number: ") - 1;
      if (i < 0 || i >= tasks.length) console.log("Invalid number!");
      else choice === "3" ? (tasks[i].done = true, console.log("Done!")) : (tasks.splice(i, 1), console.log("Deleted!"));
    }
  } 
  else if (choice === "5") break;
  else console.log("Invalid choice!");
}
