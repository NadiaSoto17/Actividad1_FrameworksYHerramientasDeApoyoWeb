// routes/helloController.js
const express = require('express');
const router = express.Router();

// GET -> /hello/get
router.get('/get', (req, res) => {
  res.send('Hello, World!');
});

// POST -> /hello
router.post('/', (req, res) => {
  res.send('Created item!');
});

// PUT -> /hello/:id
router.put('/:id', (req, res) => {
  const { id } = req.params;
  res.send(`Updated item with id: ${id}!`);
});

// DELETE -> /hello/:id
router.delete('/:id', (req, res) => {
  const { id } = req.params;
  res.send(`Deleted item with id: ${id}!`);
});

module.exports = router;
