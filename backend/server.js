const express = require('express');
const app = express();
const PORT = 3000;

// Middleware
app.use(express.json());

// Routes placeholder
// app.use('/api', require('./routes'));

// Start server
app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});
