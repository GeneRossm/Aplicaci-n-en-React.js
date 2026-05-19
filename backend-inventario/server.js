const express = require('express');
const mysql = require('mysql');
const cors = require('cors');
const bodyParser = require('body-parser');

const app = express();
app.use(cors());
app.use(bodyParser.json());

// 🗄️ CONEXIÓN A MARIADB
const db = mysql.createConnection({
  host: 'localhost',
  user: 'root',      
  password: '',      
  database: 'fastech_db'
});

db.connect(err => {
  if (err) {
    console.error('❌ Error conectando a MariaDB:', err);
    return;
  }
  console.log('✅ Conectado exitosamente a MariaDB');
});

// 🟢 OBTENER TODOS LOS PRODUCTOS
app.get('/productos', (req, res) => {
  db.query("SELECT * FROM productos", (err, result) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(result);
  });
});

// 🔵 INSERTAR UN NUEVO PRODUCTO
app.post('/productos', (req, res) => {
  const { nombre, precio, stock, descripcion, url_imagen } = req.body;
  const query = "INSERT INTO productos (nombre, precio, stock, descripcion, url_imagen) VALUES (?, ?, ?, ?, ?)";
  
  db.query(query, [nombre, precio, stock, descripcion, url_imagen], (err, result) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json({ id: result.insertId, nombre, precio, stock, descripcion, url_imagen });
  });
});

// 🔴 ELIMINAR UN PRODUCTO
app.delete('/productos/:id', (req, res) => {
  db.query("DELETE FROM productos WHERE id = ?", [req.params.id], (err, result) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json({ mensaje: "Producto eliminado" });
  });
});

// 🛒 RUTA DE CHECKOUT (DESCONTAR STOCK EN MARIADB)
app.post('/api/checkout', (req, res) => {
  const { carrito } = req.body;

  if (!carrito || carrito.length === 0) {
    return res.status(400).json({ error: "El carrito está vacío" });
  }

  const promesas = carrito.map(item => {
    return new Promise((resolve, reject) => {
      const query = "UPDATE productos SET stock = stock - ? WHERE id = ? AND stock >= ?";
      db.query(query, [item.cantidad, item.id, item.cantidad], (err, result) => {
        if (err) reject(err);
        else resolve(result);
      });
    });
  });

  Promise.all(promesas)
    .then(() => res.json({ mensaje: "Compra procesada exitosamente" }))
    .catch(err => res.status(500).json({ error: "Error al actualizar el stock: " + err.message }));
});

// 🔑 CONTROL DE ACCESO (LOGIN)
app.post('/api/login', (req, res) => {
  const { email, password } = req.body;
  db.query("SELECT * FROM usuarios WHERE email = ? AND password = ?", [email, password], (err, result) => {
    if (err) return res.status(500).json({ error: err.message });
    if (result.length > 0) {
      res.json({ token: 'fake-jwt-token', email });
    } else {
      res.status(401).json({ error: "Correo o contraseña incorrectos" });
    }
  });
});

const PUERTO = 5000;
app.listen(PUERTO, () => {
  console.log(`🚀 Servidor backend en http://localhost:${PUERTO}`);
});