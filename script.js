const tasks = [
  { task: 'Write report', status: 'completed', priority: 'high' },
  { task: 'Fix bug', status: 'pending', priority: 'high' },
  { task: 'Send email', status: 'pending', priority: 'low' }
];

tasks.forEach(task => {
  if (task.priority === 'high' && task.status !== 'completed') {
    console.log(task.task);
  }
});
