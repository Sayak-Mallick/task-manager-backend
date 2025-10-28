const cors = require('cors');
const express = require('express');
const mongoose = require('mongoose');
const taskRoutes = require('./routes/task.routes');

const app = express();
const PORT = 8082;
const MONGO_URL = 'mongodb+srv://sayakmallickk:say87232002MSD@cluster0.istluwh.mongodb.net/?appName=Cluster0';

mongoose.connect(MONGO_URL, {
    useNewUrlParser: true,
    useUnifiedTopology: true,
}).then(() => {
    console.log('Connected to MongoDB');
}).catch((err) => {
    console.error('Error connecting to MongoDB:', err);
})

app.use(cors());
app.use(express.json());
app.use("/tasks", taskRoutes);

app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});

module.exports = app;
