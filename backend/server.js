const express = require('express');
const path = require('path');
const { db, initDb } = require('./database');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

initDb();

let cart = [];

app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', message: 'Backend da loja está ativo.' });
});

app.get('/api/products', (req, res) => {
  db.all('SELECT * FROM products ORDER BY id', (err, rows) => {
    if (err) {
      return res.status(500).json({ error: 'Erro ao consultar produtos no banco.' });
    }

    res.json(rows);
  });
});

app.get('/api/cart', (req, res) => {
  res.json(cart);
});

app.post('/api/cart/add', (req, res) => {
  const { productId, quantity = 1 } = req.body;

  if (!productId) {
    return res.status(400).json({ error: 'productId é obrigatório.' });
  }

  db.get('SELECT * FROM products WHERE id = ?', [Number(productId)], (err, product) => {
    if (err) {
      return res.status(500).json({ error: 'Erro ao buscar produto no banco.' });
    }

    if (!product) {
      return res.status(404).json({ error: 'Produto não encontrado.' });
    }

    const existingItem = cart.find((item) => item.id === product.id);

    if (existingItem) {
      existingItem.quantity += Number(quantity);
    } else {
      cart.push({ ...product, quantity: Number(quantity) });
    }

    return res.status(201).json({ message: 'Produto adicionado ao carrinho.', cart });
  });
});

app.delete('/api/cart/clear', (req, res) => {
  cart = [];
  res.json({ message: 'Carrinho limpo.', cart });
});

app.use(express.static(path.join(__dirname, '..', 'frontend')));

app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, '..', 'frontend', 'index.html'));
});

app.listen(PORT, () => {
  console.log(`Servidor rodando em http://localhost:${PORT}`);
});
