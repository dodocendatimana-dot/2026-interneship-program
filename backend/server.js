require('dotenv').config();

const express = require('express');
const bodyParser = require('body-parser');
const cors = require('cors');
const path = require('path');
const { MongoClient } = require('mongodb');
const { spawn } = require('child_process');

const app = express();
const PORT = process.env.PORT || 5000;

// Skip MongoDB (no connection needed - mock data only)
let db = null;
console.log('MongoDB disabled - using mock data only');

// Middleware
app.use(cors());
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

// Serve static files from the frontend directory
app.use(express.static(path.join(__dirname, '../frontend')));

// Python integration functions
function runPythonScript(operation, inputData = null) {
    return new Promise((resolve, reject) => {
        const pythonProcess = spawn('python', [
            path.join(__dirname, 'python', 'analytics.py'),
            operation
        ]);

        let output = '';
        let errorOutput = '';

        if (inputData) {
            pythonProcess.stdin.write(JSON.stringify(inputData));
            pythonProcess.stdin.end();
        }

        pythonProcess.stdout.on('data', (data) => {
            output += data.toString();
        });

        pythonProcess.stderr.on('data', (data) => {
            errorOutput += data.toString();
        });

        pythonProcess.on('close', (code) => {
            if (code === 0) {
                try {
                    const result = JSON.parse(output.trim());
                    resolve(result);
                } catch (e) {
                    reject(new Error('Invalid JSON response from Python script'));
                }
            } else {
                reject(new Error(`Python script failed: ${errorOutput}`));
            }
        });

        pythonProcess.on('error', (error) => {
            reject(error);
        });
    });
}

// Routes
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, '../frontend', 'index.html'));
});

// Contact form submission
app.post('/contact', async(req, res) => {
    const { name, email, phone, service, message } = req.body;
    console.log('Contact form submission:', { name, email, phone, service, message });

    try {
        // Save to database if connected
        if (db) {
            await db.collection('contacts').insertOne({
                name,
                email,
                phone,
                service,
                message,
                timestamp: new Date()
            });
        }

        res.json({ success: true, message: 'Thank you for your message! We will get back to you soon.' });
    } catch (error) {
        console.error('Error saving contact:', error);
        res.status(500).json({ success: false, message: 'Error processing your request.' });
    }
});

// People records
app.get('/api/people', async(req, res) => {
    try {
        if (!db) {
            return res.status(503).json({ success: false, message: 'Database not connected', people: [] });
        }

        const people = await db.collection('people').find({}).sort({ createdAt: -1 }).toArray();
        res.json({ success: true, people });
    } catch (error) {
        console.error('Error loading people:', error);
        res.status(500).json({ success: false, message: 'Unable to load people records.', people: [] });
    }
});

app.post('/api/people', async(req, res) => {
    const { name, email, phone, role, organization, notes } = req.body;

    if (!name || !email) {
        return res.status(400).json({ success: false, message: 'Name and email are required.' });
    }

    try {
        const person = {
            name,
            email,
            phone: phone || '',
            role: role || '',
            organization: organization || '',
            notes: notes || '',
            createdAt: new Date()
        };

        if (!db) {
            return res.status(503).json({ success: false, message: 'Database not connected.' });
        }

        const result = await db.collection('people').insertOne(person);
        res.status(201).json({ success: true, person: {...person, _id: result.insertedId } });
    } catch (error) {
        console.error('Error saving person:', error);
        res.status(500).json({ success: false, message: 'Unable to save person record.' });
    }
});

// Python-powered analytics routes
app.get('/api/analytics/health', async(req, res) => {
    try {
        const result = await runPythonScript('health-check');
        res.json(result);
    } catch (error) {
        console.error('Python health check error:', error);
        res.status(500).json({ error: 'Python service unavailable' });
    }
});

app.get('/api/analytics/training', async(req, res) => {
    try {
        const result = await runPythonScript('training-insights');
        res.json(result);
    } catch (error) {
        console.error('Training insights error:', error);
        res.status(500).json({ error: 'Unable to generate training insights' });
    }
});

app.get('/api/analytics/contacts', async(req, res) => {
    try {
        // Get contact data from database
        if (!db) {
            return res.status(500).json({ error: 'Database not connected' });
        }

        const contacts = await db.collection('contacts').find({}).toArray();
        const result = await runPythonScript('contact-analytics', contacts);
        res.json(result);
    } catch (error) {
        console.error('Contact analytics error:', error);
        res.status(500).json({ error: 'Unable to generate contact analytics' });
    }
});

// Tech News & Trends APIs
app.get('/api/news', async(req, res) => {
    // Mock tech news data (replace with NewsAPI.org later)
    const mockNews = [{
            title: "OpenAI unveils new reasoning model o1 that thinks before answering",
            description: "OpenAI's new model shows step-by-step reasoning improvements in math/science/coding.",
            source: { name: "TechCrunch" },
            publishedAt: "2024-09-12T10:00:00Z",
            url: "https://techcrunch.com/2024/09/12/openai-o1/",
            category: "technology"
        },
        {
            title: "Apple Intelligence features arriving sooner than expected",
            description: "Siri 2.0, Writing Tools, Image Playground rolling out in iOS 18.1.",
            source: { name: "The Verge" },
            publishedAt: "2024-09-11T15:30:00Z",
            url: "https://theverge.com/apple-intelligence",
            category: "technology"
        },
        {
            title: "Nvidia hits $3 trillion market cap as AI demand surges",
            description: "Chipmaker's valuation surpasses Apple amid AI infrastructure boom.",
            source: { name: "Reuters" },
            publishedAt: "2024-09-10T20:00:00Z",
            url: "https://reuters.com/nvidia-3t",
            category: "business"
        },
        {
            title: "Google DeepMind achieves new SOTA on ARC-AGI benchmark",
            description: "Major progress toward artificial general intelligence.",
            source: { name: "DeepMind Blog" },
            publishedAt: "2024-09-09T12:00:00Z",
            url: "https://deepmind.com/arc-agi",
            category: "technology"
        }
    ];
    res.json({ articles: mockNews, total: mockNews.length });
});

app.get('/api/trends', async(req, res) => {
    try {
        const result = await runPythonScript('tech-trends');
        res.json(result);
    } catch (error) {
        console.error('Trends error:', error);
        // Fallback mock trends
        res.json({
            trends: ["AI Reasoning", "Apple Intelligence", "Quantum Computing", "Cybersecurity Mesh"],
            count: 4,
            category: 'technology'
        });
    }
});


app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server is running on http://localhost:${PORT}`);
}).on('error', (err) => {
    if (err.code === 'EADDRINUSE') {
        console.log(`Port ${PORT} already in use, trying ${PORT + 1}`);
        app.listen(PORT + 1, '0.0.0.0');
    } else {
        console.error('Server error:', err);
    }
});