const express = require('express');
const mongoose = require('mongoose');

const app = express()
const port = 3000

// POO - Encapsulation - Abstraction - Inhetirance - Polymorfism

const User = mongoose.model('User', { 
    username: String, 
    password: String, 
    email: String 
} );

const nazareno = new User({ 
    username: 'Nazareno',
    password: '12345678',
    email: 'nazareno@gmail.com',
});

nazareno.save().then(() => console.log('Hola!'));

// API - Application Programming Interface (Devuelve y Envía Datos)

// Path, URL -> /
app.get('/', (req, res) => {
  res.send('Hello World!')
})

app.get('/productos', (req, res) => {
  res.send('Productos')
})

app.get('/usuarios', (req, res) => {
  res.send('Usuarios')
})

app.get('/usuarios', (req, res) => {
  res.send('Usuarios')
})

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})

// JSON - JavaScript Object Notation
const user = {
    "password": "value",
    "email": "value",
    "phone": "value"
}