
const test = require('node:test');
const assert = require('node:assert/strict');

const { countCompleted } = require('../src/tasks');

test('countCompleted counts only completed tasks', () => {
  const list = [
    { id: 'T1', title: 'Task 1', done: true },
    { id: 'T2', title: 'Task 2', done: false },
    { id: 'T3', title: 'Task 3', done: true },
    { id: 'T4', title: 'Task 4', done: false },
  ];

  assert.equal(countCompleted(list), 2);
});

test('countCompleted returns 0 for an empty list', () => {
  assert.equal(countCompleted([]), 0);
});
