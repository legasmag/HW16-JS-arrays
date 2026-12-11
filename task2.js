function taskProcessing(arr) {
    if (!Array.isArray(arr) || arr.length === 0) {
        return "Wrong input!";
    }
    const newArr = [...arr];
    newArr.unshift("coffee");
    newArr.push("commit");
    const removedTasks = [newArr.pop(), newArr.shift()];
    return {
        newArr, removedTasks
    };
}

const tasks = ["email", "report", "backup"];
const updatedTasks = taskProcessing(tasks);
console.log(`Initial tasks: ${tasks}`);
console.log(`Removed tasks: ${updatedTasks.removedTasks}`);
console.log(`Updated tasks: ${updatedTasks.newArr}`);



