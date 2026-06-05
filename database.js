const path = require('path');
const sqlite3 = require('sqlite3').verbose();

const db = new sqlite3.Database(path.join(__dirname, 'database.sqlite'));

function initDb() {
  db.serialize(() => {
    db.run(`
      CREATE TABLE IF NOT EXISTS products (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        name TEXT NOT NULL,
        price REAL NOT NULL,
        category TEXT NOT NULL,
        image TEXT,
        description TEXT
      )
    `);

    db.get('SELECT COUNT(*) AS total FROM products', (err, row) => {
      if (err) {
        console.error('Erro ao contar produtos:', err.message);
        return;
      }

      if (row.total === 0) {
        const seedProducts = [
          {
            name: 'Running Edge',
            price: 399,
            category: 'tenis',
            image: 'https://img.lojasrenner.com.br/item/930870029/original/3.jpg',
            description: 'Leveza e amortecimento para corrida urbana.'
          },
          {
            name: 'Force Trainer',
            price: 429,
            category: 'tenis',
            image: 'https://img.lojasrenner.com.br/item/930696315/original/3.jpg',
            description: 'Estabilidade máxima para treinos intensos.'
          },
          {
            name: 'Conjunto Esportivo',
            price: 119,
            category: 'roupas',
            image: 'https://img.lojasrenner.com.br/item/929092557/original/3.jpg',
            description: 'Tecido respirável e secagem rápida.'
          },
          {
            name: 'Top Sprint',
            price: 99,
            category: 'roupas',
            image: 'https://img.lojasrenner.com.br/item/930080473/large/6.jpg',
            description: 'Conforto e mobilidade para qualquer treino.'
          },
          {
            name: 'Garrafa Sport',
            price: 49,
            category: 'acessorios',
            image: 'https://imgmarketplace.lojasrenner.com.br/20001/3147/7010705207085/7510711013880/0.jpeg',
            description: 'Design leve e vedação segura.'
          },
          {
            name: 'Meias Training',
            price: 179,
            category: 'acessorios',
            image: 'https://img.lojasrenner.com.br/item/931083422/original/6.jpg',
            description: 'Espaço extra com acabamento premium.'
          }
        ];

        const stmt = db.prepare(`
          INSERT INTO products (name, price, category, image, description)
          VALUES (?, ?, ?, ?, ?)
        `);

        seedProducts.forEach((product) => {
          stmt.run(product.name, product.price, product.category, product.image, product.description);
        });

        stmt.finalize();
      }
    });
  });
}

module.exports = { db, initDb };
