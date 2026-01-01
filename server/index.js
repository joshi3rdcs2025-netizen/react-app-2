 const express = require('express');
 const cors = require('cors');
 const mongoose = require('mongoose');
 
 // Initialize Express app
 const app = express();
      
// Middleware
 app.use(cors()); // Enable CORS
 app.use(express.json()); // Parse JSON bodies
      
// Connect to MongoDB (if you're using it)
//  mongoose.connect('mongodb://localhost:27017/mydatabase', {
//  useNewUrlParser: true,
//  useUnifiedTopology: true,
//  });
      
// Sample route
 app.get('/api/data', (req, res) => {
 res.json({ message: 'Hello from the backend!' });
 });
      
// Start server
 const PORT = process.env.PORT || 5000;
 app.listen(PORT, () => console.log(`Server running on port  ${PORT}`));