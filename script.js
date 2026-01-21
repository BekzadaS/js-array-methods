const users = [
  { name: 'Alice', age: 28, isSubscribed: true },
  { name: 'Bob', age: 35, isSubscribed: false },
  { name: 'John', age: 40, isSubscribed: true }
];

const filteredUsers = users.filter(
  user => user.isSubscribed && user.age > 30
);

console.log(filteredUsers);