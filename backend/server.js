const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

// MongoDB Connection
mongoose.connect('mongodb://127.0.0.1:27017/crudDB', {
  useNewUrlParser: true,
  useUnifiedTopology: true,
});

// Schema and Model
const itemSchema = new mongoose.Schema({
  name: String,
});
const Item = mongoose.model('Item', itemSchema);

// Create Item
app.post('/items', (req, res) => {
  const newItem = new Item({ name: req.body.name });
  newItem.save()
    .then(data => res.json(data))
    .catch(err => res.status(400).json({ error: err.message }));
});

// Read All Items
app.get('/items', (req, res) => {
  Item.find()
    .then(data => res.json(data))
    .catch(err => res.status(500).json({ error: err.message }));
});

// Update Item
app.put('/items/:id', (req, res) => {
  Item.findByIdAndUpdate(
    req.params.id,
    { name: req.body.name },
    { new: true }
  )
    .then(data => res.json(data))
    .catch(err => res.status(400).json({ error: err.message }));
});

// Delete Item
app.delete('/items/:id', (req, res) => {
  Item.findByIdAndDelete(req.params.id)
    .then(() => res.json({ success: true }))
    .catch(err => res.status(400).json({ error: err.message }));
});

// Server Listen
app.listen(5000, () => console.log('Server running on http://localhost:3000'));
