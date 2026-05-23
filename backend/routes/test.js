const express = require('express');
const Result = require('../models/Result');

const router = express.Router();

const statements = [
    { id: 1, incorrect: "She dont have any idea how to fix it.", correct: "She doesn't have any idea how to fix it." },
    { id: 2, incorrect: "The dogs chased it's tail around in circles.", correct: "The dogs chased their tails around in circles." },
    { id: 3, incorrect: "We should of gone to the store earlier.", correct: "We should have gone to the store earlier." },
    { id: 4, incorrect: "There going to the movies tonight.", correct: "They're going to the movies tonight." },
    { id: 5, incorrect: "He read the book quick so he could watch TV.", correct: "He read the book quickly so he could watch TV." },
    { id: 6, incorrect: "Between you and I, this is a bad idea.", correct: "Between you and me, this is a bad idea." },
    { id: 7, incorrect: "I could care less about what they think.", correct: "I couldn't care less about what they think." },
    { id: 8, incorrect: "Irregardless of the weather, we will go.", correct: "Regardless of the weather, we will go." },
    { id: 9, incorrect: "She is one of those people who is always late.", correct: "She is one of those people who are always late." },
    { id: 10, incorrect: "Whom is knocking at the door?", correct: "Who is knocking at the door?" },
    { id: 11, incorrect: "The team are playing really well today.", correct: "The team is playing really well today." },
    { id: 12, incorrect: "Neither of the options are good.", correct: "Neither of the options is good." }
];

router.get('/', (req, res) => {
    // Create a copy of the statements array
    const shuffled = [...statements];
    
    // Fisher-Yates shuffle
    for (let i = shuffled.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }
    
    const selected = shuffled.slice(0, 3);
    res.json(selected.map(s => ({ id: s.id, incorrect: s.incorrect })));
});

router.post('/submit', async (req, res) => {
    const { answers, username } = req.body; 
    
    let correctCount = 0;
    const results = answers.map(answer => {
        const statement = statements.find(s => s.id === answer.id);
        
        // Lenient matching: lowercase, trim, and remove trailing punctuation
        const normalize = (str) => (str || '').trim().toLowerCase().replace(/[.!?]+$/, '');
        
        const isCorrect = statement && normalize(answer.text) === normalize(statement.correct);
        
        if (isCorrect) correctCount++;
        return {
            id: answer.id,
            isCorrect: !!isCorrect,
            submittedText: answer.text,
            correctText: statement ? statement.correct : ""
        };
    });

    const totalCount = answers.length;

    if (username) {
        console.log('Attempting to save result for username:', username);
        try {
            const resultDoc = new Result({
                username,
                correctCount,
                totalCount,
                details: results.map(r => ({
                    statementId: r.id,
                    submittedText: r.submittedText,
                    correctText: r.correctText,
                    isCorrect: r.isCorrect
                }))
            });
            console.log('Result document created:', resultDoc);
            await resultDoc.save();
            console.log('Result saved successfully!');
        } catch (error) {
            console.error('Failed to save result:', error);
        }
    } else {
        console.log('No username provided, skipping DB save');
    }

    res.json({
        correctCount,
        totalCount,
        results
    });
});

module.exports = router;
