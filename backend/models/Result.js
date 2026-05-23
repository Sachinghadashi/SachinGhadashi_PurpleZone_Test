const mongoose = require('mongoose');

const ResultSchema = new mongoose.Schema({
    username: { type: String, required: true },
    correctCount: { type: Number, required: true },
    totalCount: { type: Number, required: true },
    details: [
        {
            statementId: { type: Number },
            submittedText: { type: String },
            correctText: { type: String },
            isCorrect: { type: Boolean }
        }
    ],
    createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Result', ResultSchema);
