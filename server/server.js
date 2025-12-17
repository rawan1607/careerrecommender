require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const Question = require('./models/Question');
const Career = require('./models/Career');

const app = express();
const PORT = 3000;

app.use(cors());
app.use(express.json());
app.use(express.static('public'));

// ---------------- MongoDB ----------------
mongoose.connect(process.env.MONGODB_URI)
.then(() => console.log('MongoDB Connected'))
.catch(err => console.log(err));

// ---------------- Careers ----------------
app.get('/api/careers', async (req, res) => {
    const careers = await Career.find();
    res.json(careers);
});

app.post('/api/careers', async (req, res) => {
    const { title, salary, desc, roadmap } = req.body;

    const key = title.toLowerCase().replace(/[^a-z0-9]+/g, '_');

    const exists = await Career.findOne({ key });
    if (exists) return res.status(400).json({ message: 'Career exists' });

    const career = new Career({ key, title, salary, desc, roadmap });
    await career.save();

    res.json(career);
});

app.delete('/api/careers/:id', async (req, res) => {
    await Career.findByIdAndDelete(req.params.id);
    res.json({ message: 'Deleted' });
});

// ---------------- Questions ----------------
app.get('/api/questions', async (req, res) => {
    const questions = await Question.find();
    res.json(questions);
});

app.post('/api/questions', async (req, res) => {
    const { text, options } = req.body;

    const careers = await Career.find();
    const keys = careers.map(c => c.key);

    const invalid = options.filter(o => !keys.includes(o.key));
    if (invalid.length > 0) {
        return res.status(400).json({ message: 'Invalid career key' });
    }

    const q = new Question({ text, options });
    await q.save();

    res.json(q);
});

app.delete('/api/questions/:id', async (req, res) => {
    await Question.findByIdAndDelete(req.params.id);
    res.json({ message: 'Deleted' });
});

// ---------------- Start ----------------
app.listen(PORT, () => {
    console.log(`Server running http://localhost:${PORT}`);
});
