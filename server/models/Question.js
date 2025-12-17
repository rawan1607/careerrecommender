const mongoose = require('mongoose');

const optionSchema = new mongoose.Schema({
    label: String,
    key: String
});

const questionSchema = new mongoose.Schema({
    text: String,
    options: [optionSchema]
});

module.exports = mongoose.model('Question', questionSchema);
