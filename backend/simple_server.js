const express = require('express');
const cors = require('cors');

const app = express();
const PORT = 3001;

app.use(cors());
app.use(express.json());

// Simple pattern matching function (CPU-based)
function findPatternMatches(text, pattern) {
    const matches = [];
    let index = text.indexOf(pattern);
    
    while (index !== -1) {
        matches.push({
            pattern: pattern,
            index: index,
            match: pattern
        });
        index = text.indexOf(pattern, index + 1);
    }
    
    return {
        matches: matches,
        totalMatches: matches.length,
        pattern: pattern
    };
}

app.post('/search', (req, res) => {
    try {
        const { text, pattern } = req.body;
        
        if (!text || !pattern) {
            return res.status(400).json({ error: 'Text and pattern required' });
        }
        
        const result = findPatternMatches(text, pattern);
        res.json(result);
        
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

app.get('/health', (req, res) => {
    res.json({ status: 'OK' });
});

app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});