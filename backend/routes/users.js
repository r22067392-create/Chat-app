const express = require('express');
const router = express.Router();
const { users } = require('../data/users');

// GET all users
router.get('/', (req, res) => {
  res.json(users);
});

// POST login/signup (mocked)
router.post('/auth', (req, res) => {
  const { name } = req.body;
  let user = users.find(u => u.name === name);
  if (!user) {
    user = { id: users.length + 1, name };
    users.push(user);
  }
  res.json(user);
});

module.exports = router;