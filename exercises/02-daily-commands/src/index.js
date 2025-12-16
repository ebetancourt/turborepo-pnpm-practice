const express = require('express');

// This works - express is explicitly installed
const app = express();

app.get('/', (req, res) => {
  res.send('Hello from pnpm!');
});

// TRY THIS: Uncomment and run to see phantom dependency prevention
// This line tries to import a sub-dependency of express directly
// With npm, this works (dangerous). With pnpm, it fails (safe).

// const bodyParser = require('body-parser');
// console.log('body-parser version:', bodyParser);

const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
