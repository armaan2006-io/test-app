const express = require('express');
const app = express();
const path = require('path');
const PORT = process.env.PORT || 3000;

// Serve static files from the public folder
app.use(express.static(path.join(__dirname, 'public')));

app.listen(PORT, () => {
  console.log(`Server is running smoothly on port ${PORT}`);
});

// A simple function we can test with our CI/CD tool
function calculateDiscount(price, discountPercent) {
  if (discountPercent < 0 || discountPercent > 100) return price;
  return price - (price * (discountPercent / 100));
}

module.exports = { calculateDiscount };