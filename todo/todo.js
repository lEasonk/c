const fs = require('fs');
const path = require('path');

const DATA_FILE = path.join(__dirname, 'todos.json');

// Load todos from file
function loadTodos() {
  try {
    if (fs.existsSync(DATA_FILE)) {
      const data = fs.readFileSync(DATA_FILE, 'utf8');
      return JSON.parse(data);
    }
  } catch (error) {
    console.error('Error loading todos:', error.message);
  }
  return [];
}

// Save todos to file
function saveTodos(todos) {
  try {
    fs.writeFileSync(DATA_FILE, JSON.stringify(todos, null, 2), 'utf8');
    return true;
  } catch (error) {
    console.error('Error saving todos:', error.message);
    return false;
  }
}

// Get next ID
function getNextId(todos) {
  if (todos.length === 0) return 1;
  return Math.max(...todos.map(t => t.id)) + 1;
}

// Add a new task
function add(task) {
  const todos = loadTodos();
  const newTodo = {
    id: getNextId(todos),
    task: task,
    completed: false,
    createdAt: new Date().toISOString()
  };
  todos.push(newTodo);
  saveTodos(todos);
  return newTodo.id;
}

// Mark task as completed
function complete(id) {
  const todos = loadTodos();
  const todo = todos.find(t => t.id === id);
  if (todo) {
    todo.completed = true;
    todo.completedAt = new Date().toISOString();
    saveTodos(todos);
    return true;
  }
  return false;
}

// Delete a task
function deleteTask(id) {
  const todos = loadTodos();
  const index = todos.findIndex(t => t.id === id);
  if (index !== -1) {
    todos.splice(index, 1);
    saveTodos(todos);
    return true;
  }
  return false;
}

// List all tasks
function list() {
  return loadTodos();
}

// Initialize data file if it doesn't exist
if (!fs.existsSync(DATA_FILE)) {
  saveTodos([]);
}

module.exports = {
  add,
  complete,
  delete: deleteTask,
  list
};