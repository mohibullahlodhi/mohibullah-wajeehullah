const express = require('express');
const cors = require('cors');
const { spawn } = require('child_process');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3001;

app.use(cors());
app.use(express.json({ limit: '50mb' }));

// Compile CUDA program on startup
const compileCuda = () => {
    return new Promise((resolve, reject) => {
        const nvcc = spawn('nvcc', ['-o', 'pattern_detection', 'pattern_detection_cuda.cu'], {
            cwd: path.join(__dirname, '..')
        });
        
        nvcc.on('close', (code) => {
            if (code === 0) {
                console.log('CUDA program compiled successfully');
                resolve();
            } else {
                console.error('Failed to compile CUDA program');
                reject(new Error('CUDA compilation failed'));
            }
        });
    });
};

// Function to run CUDA pattern detection
const runCudaDetection = (text, pattern) => {
    return new Promise((resolve, reject) => {
        const cudaProcess = spawn('./pattern_detection.exe', [], {
            cwd: path.join(__dirname, '..')
        });
        
        let output = '';
        let errorOutput = '';
        
        cudaProcess.stdout.on('data', (data) => {
            output += data.toString();
        });
        
        cudaProcess.stderr.on('data', (data) => {
            errorOutput += data.toString();
        });
        
        cudaProcess.on('close', (code) => {
            if (code === 0) {
                // Parse the output to extract matches
                const matches = parseOutput(output, pattern);
                resolve(matches);
            } else {
                reject(new Error(`CUDA process failed: ${errorOutput}`));
            }
        });
        
        // Send input to CUDA program
        cudaProcess.stdin.write('1\n'); // Select option 1
        cudaProcess.stdin.write(text + '\n'); // Send text
        cudaProcess.stdin.write(pattern + '\n'); // Send pattern
        cudaProcess.stdin.write('7\n'); // Exit
        cudaProcess.stdin.end();
    });
};

// Parse CUDA output to extract match information
const parseOutput = (output, pattern) => {
    const lines = output.split('\n');
    const matches = [];
    let totalCount = 0;
    
    for (let i = 0; i < lines.length; i++) {
        const line = lines[i].trim();
        
        // Look for total occurrences
        if (line.includes('Total occurrences:')) {
            const countMatch = line.match(/Total occurrences: (\d+)/);
            if (countMatch) {
                totalCount = parseInt(countMatch[1]);
            }
        }
        
        // Look for individual matches
        if (line.includes('at index:')) {
            const indexMatch = line.match(/at index: (\d+)/);
            if (indexMatch) {
                matches.push({
                    pattern: pattern,
                    index: parseInt(indexMatch[1]),
                    match: pattern
                });
            }
        }
    }
    
    return {
        totalMatches: totalCount,
        matches: matches,
        pattern: pattern
    };
};

// API endpoint for pattern search
app.post('/search', async (req, res) => {
    try {
        const { text, pattern } = req.body;
        
        if (!text || !pattern) {
            return res.status(400).json({ error: 'Text and pattern are required' });
        }
        
        const result = await runCudaDetection(text, pattern);
        res.json(result);
        
    } catch (error) {
        console.error('Error:', error);
        res.status(500).json({ error: error.message });
    }
});

// Health check endpoint
app.get('/health', (req, res) => {
    res.json({ status: 'OK', message: 'CUDA Pattern Detection Server is running' });
});

// Start server
const startServer = async () => {
    try {
        await compileCuda();
        app.listen(PORT, () => {
            console.log(`Server running on port ${PORT}`);
            console.log(`Health check: http://localhost:${PORT}/health`);
        });
    } catch (error) {
        console.error('Failed to start server:', error);
        process.exit(1);
    }
};

startServer();