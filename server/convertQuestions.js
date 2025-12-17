require('dotenv').config();
const mongoose = require('mongoose');
const Question = require('./models/Question');

mongoose.connect(process.env.MONGODB_URI)
  .then(() => console.log('MongoDB connected'))
  .catch(err => console.error(err));

async function convertQuestions() {
  const questions = await Question.find();
  for (let q of questions) {
    if (typeof q.options[0] === 'string') {
      q.options = q.options.map(opt => {
        let key = '';
        if (opt.toLowerCase().includes('tech')) key = 'webdev';
        else if (opt.toLowerCase().includes('creative')) key = 'graphic';
        else if (opt.toLowerCase().includes('data')) key = 'data';
        else key = 'business';
        return { label: opt, key };
      });
      await q.save();
      console.log(`Converted: ${q.text}`);
    }
  }
  console.log('All questions converted!');
  process.exit(0);
}

convertQuestions();
