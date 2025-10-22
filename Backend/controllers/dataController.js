const path = require('path');
const fs = require('fs');

function readJSON(relPath) {
  const full = path.join(__dirname, '..', relPath);
  return JSON.parse(fs.readFileSync(full, 'utf8'));
}

// Đọc 1 lần khi server khởi động (nhanh, tránh đọc lặp)
const categories = readJSON('data/clothes.categories.json');
const products   = readJSON('data/clothes.products.json');
const users      = readJSON('data/clothes.users.json');

exports.getCategories = (req, res) => res.json(categories);
exports.getProducts   = (req, res) => res.json(products);
exports.getUsers      = (req, res) => res.json(users);
