const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const morgan = require('morgan');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(helmet());
app.use(cors({
    origin: ['chrome-extension://*', 'http://localhost:*'],
    credentials: true
}));
app.use(morgan('combined'));
app.use(express.json({ limit: '10mb' }));

// In-memory storage (replace with MongoDB in production)
let timeEntries = [];

// Track time entry
app.post('/api/track', (req, res) => {
    try {
        const { domain, timeSpent, date, category, userId = 'default' } = req.body;

        if (!domain || !timeSpent || !date) {
            return res.status(400).json({ 
                error: 'Missing required fields: domain, timeSpent, date' 
            });
        }

        // Find existing entry for today
        const existingEntry = timeEntries.find(entry => 
            entry.userId === userId && 
            entry.domain === domain && 
            entry.date === date
        );

        if (existingEntry) {
            existingEntry.timeSpent += timeSpent;
            existingEntry.visits += 1;
        } else {
            timeEntries.push({
                id: Date.now(),
                domain,
                timeSpent,
                category: category || 'neutral',
                date,
                userId,
                visits: 1,
                timestamp: new Date().toISOString()
            });
        }

        res.json({ success: true, message: 'Time entry recorded' });

    } catch (error) {
        console.error('Error recording time entry:', error);
        res.status(500).json({ error: 'Failed to record time entry' });
    }
});

// Get analytics
app.get('/api/analytics/:userId', (req, res) => {
    try {
        const { userId } = req.params;
        const { startDate, endDate } = req.query;

        let userEntries = timeEntries.filter(entry => entry.userId === userId);

        if (startDate && endDate) {
            userEntries = userEntries.filter(entry => 
                entry.date >= startDate && entry.date <= endDate
            );
        }

        // Calculate statistics
        const totalTime = userEntries.reduce((sum, entry) => sum + entry.timeSpent, 0);
        const productiveTime = userEntries
            .filter(entry => entry.category === 'productive')
            .reduce((sum, entry) => sum + entry.timeSpent, 0);
        const unproductiveTime = userEntries
            .filter(entry => entry.category === 'unproductive')
            .reduce((sum, entry) => sum + entry.timeSpent, 0);

        const productivityScore = totalTime > 0 ? Math.round((productiveTime / totalTime) * 100) : 0;

        res.json({
            success: true,
            analytics: {
                totalTime,
                productiveTime,
                unproductiveTime,
                productivityScore,
                entries: userEntries
            }
        });

    } catch (error) {
        console.error('Error fetching analytics:', error);
        res.status(500).json({ error: 'Failed to fetch analytics' });
    }
});

// Health check
app.get('/api/health', (req, res) => {
    res.json({ 
        status: 'OK', 
        timestamp: new Date().toISOString(),
        entries: timeEntries.length
    });
});

// Error handling
app.use((err, req, res, next) => {
    console.error(err.stack);
    res.status(500).json({ error: 'Something went wrong!' });
});

app.listen(PORT, () => {
    console.log(`TimeTracker Pro Backend running on port ${PORT}`);
    console.log('Note: This backend is optional - the extension works without it');
});

module.exports = app;
