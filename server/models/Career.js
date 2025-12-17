const mongoose = require('mongoose');

const careerSchema = new mongoose.Schema({
    key: String,
    title: String,
    salary: String,
    desc: String,
    roadmap: [String]
});

module.exports = mongoose.model('Career', careerSchema);
