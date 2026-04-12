#!/usr/bin/env node

const readline = require('readline');
const todo = require('./todo.js');

// Simple natural language parser
function parseInput(input) {
  const text = input.toLowerCase().trim();

  // Check for quit/exit
  if (text === 'quit' || text === 'exit') {
    return { type: 'quit' };
  }

  // Check for help
  if (text === 'help') {
    return { type: 'help' };
  }

  // Check for list/show/view
  if (text.includes('list') || text.includes('show') || text.includes('view')) {
    return { type: 'list' };
  }

  // Check for add/create/new
  const addMatch = text.match(/(?:add|create|new)\s+(.+)/i);
  if (addMatch) {
    return { type: 'add', task: addMatch[1].trim() };
  }

  // Check for complete/done/finish with ID
  const completeMatch = text.match(/(?:complete|done|finish|check)\s+(?:task\s+)?(\d+)/i);
  if (completeMatch) {
    return { type: 'complete', id: parseInt(completeMatch[1]) };
  }

  // Check for delete/remove/cancel with ID
  const deleteMatch = text.match(/(?:delete|remove|cancel)\s+(?:task\s+)?(\d+)/i);
  if (deleteMatch) {
    return { type: 'delete', id: parseInt(deleteMatch[1]) };
  }

  // Check for just a number (complete task)
  const numMatch = text.match(/^(\d+)$/);
  if (numMatch) {
    return { type: 'complete', id: parseInt(numMatch[1]) };
  }

  // Otherwise assume it's a new task
  if (text.length > 0) {
    return { type: 'add', task: input.trim() };
  }

  return { type: 'unknown' };
}

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
  prompt: 'todo> '
});

console.log('Simple AI Todo List');
console.log('Supports natural language commands!');
console.log('Basic commands: add <task>, complete <id>, delete <id>, list, quit');
console.log('Natural language examples:');
console.log('  "add buy milk" or "Please add buy milk"');
console.log('  "complete 1" or "Finish task 1"');
console.log('  "delete 2" or "Remove task 2"');
console.log('  "list" or "Show me my tasks"');
console.log('  "buy groceries" (automatically adds as new task)');
console.log('  "1" (completes task 1)');
console.log('Type "help" for more instructions.');
console.log('');

rl.prompt();

rl.on('line', (line) => {
  const parsed = parseInput(line);

  switch (parsed.type) {
    case 'quit':
      rl.close();
      return;

    case 'help':
      console.log('Commands: add <task>, complete <id>, delete <id>, list, quit');
      console.log('Natural language examples:');
      console.log('  "Please add buy milk"');
      console.log('  "I need to write a report"');
      console.log('  "Complete task 1"');
      console.log('  "Delete task 2"');
      console.log('  "Show me my tasks"');
      console.log('  "1" (completes task 1)');
      break;

    case 'list':
      const todos = todo.list();
      if (todos.length === 0) {
        console.log('No tasks');
      } else {
        console.log('Tasks:');
        todos.forEach(t => {
          const status = t.completed ? '[✓]' : '[ ]';
          console.log(`  ${t.id}. ${status} ${t.task}`);
        });
      }
      break;

    case 'add':
      if (parsed.task) {
        const id = todo.add(parsed.task);
        console.log(`Added: "${parsed.task}" (ID: ${id})`);
      } else {
        console.log('Error: Please specify a task to add');
      }
      break;

    case 'complete':
      const success = todo.complete(parsed.id);
      if (success) {
        console.log(`Completed task ${parsed.id}`);
      } else {
        console.log(`Error: Task ${parsed.id} not found`);
      }
      break;

    case 'delete':
      const deleteSuccess = todo.delete(parsed.id);
      if (deleteSuccess) {
        console.log(`Deleted task ${parsed.id}`);
      } else {
        console.log(`Error: Task ${parsed.id} not found`);
      }
      break;

    case 'unknown':
      // Do nothing for empty input
      break;

    default:
      console.log(`Unknown command. Type 'help' for instructions.`);
  }

  rl.prompt();
}).on('close', () => {
  console.log('Goodbye!');
  process.exit(0);
});