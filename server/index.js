const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');

const app = express();
const PORT = 5000;

app.use(cors());
app.use(bodyParser.json());

// Тимчасові дані
let dances = [
  { id: 1, name: 'Брейкданс', style: 'Стріт', level: 'Високий' },
  { id: 2, name: 'Балет', style: 'Класичний', level: 'Середній' },
  { id: 3, name: 'Хіп-хоп', style: 'Модерн', level: 'Середній' },
];

// GET — всі танці
app.get('/dances', (req, res) => {
  res.json(dances);
});

// GET — танець по id
app.get('/dances/:id', (req, res) => {
  const dance = dances.find(d => d.id == req.params.id);
  if (dance) res.json(dance);
  else res.status(404).json({ message: 'Не знайдено' });
});

// POST — додати танець
app.post('/dances', (req, res) => {
  const newDance = { id: Date.now(), ...req.body };
  dances.push(newDance);
  res.status(201).json(newDance);
});

// PUT — оновити танець
app.put('/dances/:id', (req, res) => {
  const index = dances.findIndex(d => d.id == req.params.id);
  if (index !== -1) {
    dances[index] = { id: dances[index].id, ...req.body };
    res.json(dances[index]);
  } else res.status(404).json({ message: 'Не знайдено' });
});

// DELETE — видалити танець
app.delete('/dances/:id', (req, res) => {
  dances = dances.filter(d => d.id != req.params.id);
  res.json({ message: 'Видалено' });
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
