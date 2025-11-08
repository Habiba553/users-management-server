const express = require('express');
const app = express();
const port = process.env.PORT || 3000;

app.get('/', (req, res) => {
  res.send('user server is available!')
})

const users = [
  { id: 1, name: 'Sabana', email: 'sabana@gmail.com' },
  { id: 2, name: 'Saban00r', email: 'sabanoor@gmail.com' },
  { id: 3, name: 'Sabila noor', email: 'sabila@gmail.com' },
]

app.get('/users', (req, res) => {
  res.send(users);
})

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})