//read json file
const fs = require('fs');

const STATUS = {
    TODO: 'todo',
    IN_PROGRESS: 'in-progress',
    COMPLETED: 'completed'
}

function loadTasks() {
    try {
        const dataBuffer = fs.readFileSync('tasks.json');
        const dataJSON = dataBuffer.toString();
        return JSON.parse(dataJSON);
    } catch (e) {
        return [];
    }
}

function saveTasks(tasks) {
    const dataJSON = JSON.stringify(tasks, null, 2);
    fs.writeFileSync('tasks.json', dataJSON);
}


function addTask(taskName) {
    const tasks = loadTasks();

    const newTask = {
        id: tasks.length  > 0 ? tasks[tasks.length - 1].id + 1 : 1,
        name: taskName,
        status: STATUS.TODO,
        createdAt: new Date().toLocaleString(),
        updatedAt: new Date().toLocaleString()  
    };

    tasks.push(newTask);
    saveTasks(tasks);
    console.log('Task added successfully!');
}
function listTasks() {
    const tasks = loadTasks();
    if (tasks.length === 0) {
        console.log('No tasks found.');
    }
    else {
        console.log("\nTasks:\n");
        tasks.forEach((task) => {
            console.log(`ID: ${task.id} | Name: ${task.name} | Status: ${task.status} | Created At: ${task.createdAt} | Updated At: ${task.updatedAt}`);
        });
    }
}

function completeTask(taskId) {
    const tasks = loadTasks();
    const task = tasks.find((item) => item.id === parseInt(taskId));

    if (task) {
        task.status = STATUS.COMPLETED;
        task.updatedAt = new Date().toLocaleString();
        saveTasks(tasks);
        console.log('Task marked as completed!');
    }
    else {
        console.log('Task not found!');
    }
}

function inProgTask(taskId) {
    const tasks = loadTasks();
    const task = tasks.find((item) => item.id === parseInt(taskId));

    if (task) {
        task.status = STATUS.IN_PROGRESS;
        task.updatedAt = new Date().toLocaleString();
        saveTasks(tasks);
        console.log('Task marked as in progress!');
    }
    else {
        console.log('Task not found!');
    }
}

function updateTask(taskId, newName) {
    const tasks = loadTasks();
    const task = tasks.find((item) => item.id === parseInt(taskId));

    if (task) {
        task.name = newName;
        task.updatedAt = new Date().toLocaleString();
        saveTasks(tasks);
        console.log('Task updated successfully!');
    }
    else {
        console.log('Task not found!');
    }
}

function deleteTask(taskId) {
    const tasks = loadTasks();
    const filteredTasks = tasks.filter(task => task.id !== Number(taskId));

    saveTasks(filteredTasks);
    console.log('Task deleted successfully!');

}

function listStatus(status) {
    const tasks = loadTasks();
    const filteredTasks = tasks.filter(task => task.status === status);

    if (filteredTasks.length === 0) {
        console.log(`No tasks with status "${status}" found.`);
    }
    else if (!Object.values(STATUS).includes(status)) {
        console.log(`Invalid status "${status}". Valid statuses are: ${Object.values(STATUS).join(', ')}.`);
    }
    else {        console.log(`\nTasks with status "${status}":\n`);
        filteredTasks.forEach((task) => {
            console.log(`ID: ${task.id} | Name: ${task.name}`);
        });
}
}

const command = process.argv[2];
const value = process.argv[3];

if (command === 'add') {
    const taskName = process.argv.slice(3).join(' ').trim();
    addTask(taskName);
}


else if (command === 'list') {
    const status = process.argv[3];
    if (status) {
        listStatus(status);
    }
    else {
        listTasks();
    }
}

else if (command == 'mark-done') {
    completeTask(value);
}

else if (command == 'mark-in-progress') {
    inProgTask(value);
}

else if (command == 'update') {
    const newName = process.argv.slice(4).join(' ').trim();
    updateTask(value, newName);
}

else if (command == 'delete') {
    deleteTask(value);
}

else {
    console.log('Invalid command! Please use add, list, mark-done, mark-in-progress, update, or delete.');
}

