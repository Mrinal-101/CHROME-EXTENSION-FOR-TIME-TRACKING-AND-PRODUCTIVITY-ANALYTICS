// TimeTracker Pro Dashboard - COMPLETE FIXED VERSION
let websiteData = {};
let isExtensionContext = false;

// Check if running in Chrome extension context
if (typeof chrome !== 'undefined' && chrome.storage) {
    isExtensionContext = true;
}

// Initialize dashboard
document.addEventListener('DOMContentLoaded', () => {
    console.log('TimeTracker Pro Dashboard loaded');
    console.log('Extension context:', isExtensionContext);

    initializeNavigation();
    loadRealData();
    setupEventListeners();
});

// Navigation between sections
function initializeNavigation() {
    const navButtons = document.querySelectorAll('.nav-btn');
    const sections = document.querySelectorAll('.section');

    navButtons.forEach(button => {
        button.addEventListener('click', () => {
            const targetSection = button.dataset.section;

            // Remove active class from all buttons and sections
            navButtons.forEach(btn => btn.classList.remove('active'));
            sections.forEach(section => section.classList.remove('active'));

            // Add active class to clicked button and target section
            button.classList.add('active');
            document.getElementById(targetSection).classList.add('active');

            // Load section-specific content
            loadSectionContent(targetSection);
        });
    });
}

// Load real data from Chrome extension storage
async function loadRealData() {
    try {
        if (isExtensionContext) {
            // Get real data from Chrome storage
            const result = await chrome.storage.local.get(['websiteData']);
            websiteData = result.websiteData || {};
            console.log('Real Chrome extension data loaded:', websiteData);
        } else {
            // Fallback: generate realistic demo data
            websiteData = generateRealisticDemoData();
            console.log('Demo data loaded (extension not connected)');
        }

        updateDashboard();
        initializeCharts();

    } catch (error) {
        console.error('Error loading data:', error);
        // Use fallback demo data
        websiteData = generateRealisticDemoData();
        updateDashboard();
        initializeCharts();
    }
}

// Generate realistic demo data
function generateRealisticDemoData() {
    const today = new Date().toISOString().split('T')[0];
    const dates = [];

    // Generate last 7 days of data
    for (let i = 6; i >= 0; i--) {
        const date = new Date();
        date.setDate(date.getDate() - i);
        dates.push(date.toISOString().split('T')[0]);
    }

    const data = {};

    dates.forEach((date, index) => {
        // More data for recent days
        const intensity = Math.max(0.3, (7 - index) / 7);

        data[date] = {
            'github.com': { 
                time: Math.floor(Math.random() * 3600000 * 3 * intensity), 
                visits: Math.floor(Math.random() * 20 * intensity), 
                category: 'productive' 
            },
            'stackoverflow.com': { 
                time: Math.floor(Math.random() * 3600000 * 2 * intensity), 
                visits: Math.floor(Math.random() * 15 * intensity), 
                category: 'productive' 
            },
            'docs.mongodb.com': { 
                time: Math.floor(Math.random() * 3600000 * intensity), 
                visits: Math.floor(Math.random() * 10 * intensity), 
                category: 'productive' 
            },
            'youtube.com': { 
                time: Math.floor(Math.random() * 3600000 * 2 * intensity), 
                visits: Math.floor(Math.random() * 25 * intensity), 
                category: 'unproductive' 
            },
            'facebook.com': { 
                time: Math.floor(Math.random() * 1800000 * intensity), 
                visits: Math.floor(Math.random() * 12 * intensity), 
                category: 'unproductive' 
            },
            'google.com': { 
                time: Math.floor(Math.random() * 1800000 * intensity), 
                visits: Math.floor(Math.random() * 30 * intensity), 
                category: 'neutral' 
            }
        };
    });

    return data;
}

// Update dashboard with real data
function updateDashboard() {
    const today = new Date().toISOString().split('T')[0];
    const todayData = websiteData[today] || {};

    let totalTime = 0;
    let productiveTime = 0;
    let unproductiveTime = 0;
    let neutralTime = 0;
    const totalSites = Object.keys(todayData).length;

    // Calculate real statistics
    Object.entries(todayData).forEach(([site, data]) => {
        totalTime += data.time || 0;

        switch (data.category) {
            case 'productive':
                productiveTime += data.time || 0;
                break;
            case 'unproductive':
                unproductiveTime += data.time || 0;
                break;
            default:
                neutralTime += data.time || 0;
        }
    });

    // Calculate productivity score
    const productivityScore = totalTime > 0 ? Math.round((productiveTime / totalTime) * 100) : 0;

    // Update summary cards
    document.getElementById('totalTime').textContent = formatTime(totalTime);
    document.getElementById('productivityScore').textContent = productivityScore + '%';
    document.getElementById('activeWebsites').textContent = totalSites + ' sites';

    // Update change indicators
    document.getElementById('totalTimeChange').textContent = 
        totalTime > 0 ? 'Active today' : 'No activity yet';
    document.getElementById('productivityChange').textContent = 
        productivityScore >= 70 ? 'Great score!' : productivityScore >= 40 ? 'Good progress' : 'Room for improvement';
    document.getElementById('sitesChange').textContent = 
        totalSites > 0 ? `${totalSites} sites tracked` : 'Start browsing to see data';

    // Update website activity table
    loadWebsiteTable(todayData);

    console.log('Dashboard updated:', {
        totalTime: formatTime(totalTime),
        productiveTime: formatTime(productiveTime),
        unproductiveTime: formatTime(unproductiveTime),
        neutralTime: formatTime(neutralTime),
        productivityScore: productivityScore + '%',
        sites: totalSites
    });
}

// Load website activity table
function loadWebsiteTable(todayData) {
    const tableBody = document.getElementById('websiteTableBody');
    if (!tableBody) return;

    tableBody.innerHTML = '';

    if (Object.keys(todayData).length === 0) {
        tableBody.innerHTML = `
            <tr>
                <td colspan="5" class="empty-state">
                    No website activity tracked yet today.<br>
                    Start browsing with the extension enabled to see data here.
                </td>
            </tr>
        `;
        return;
    }

    // Sort websites by time spent
    const totalTime = Object.values(todayData).reduce((sum, site) => sum + (site.time || 0), 0);
    const sortedSites = Object.entries(todayData)
        .sort(([,a], [,b]) => (b.time || 0) - (a.time || 0))
        .slice(0, 10);

    sortedSites.forEach(([website, data]) => {
        const percentage = totalTime > 0 ? Math.round(((data.time || 0) / totalTime) * 100) : 0;

        const row = document.createElement('tr');
        row.innerHTML = `
            <td>${website}</td>
            <td>${formatTime(data.time || 0)}</td>
            <td><span class="category-badge category-${data.category}">${data.category}</span></td>
            <td>${data.visits || 0}</td>
            <td>${percentage}%</td>
        `;
        tableBody.appendChild(row);
    });
}

// Initialize charts with real data
function initializeCharts() {
    try {
        createWeeklyChart();
        createCategoryChart();
        createTrendsChart();
    } catch (error) {
        console.error('Error initializing charts:', error);
    }
}

// Weekly time distribution chart
function createWeeklyChart() {
    const ctx = document.getElementById('weeklyChart');
    if (!ctx) return;

    // Get last 7 days of data
    const last7Days = [];
    const today = new Date();

    for (let i = 6; i >= 0; i--) {
        const date = new Date(today);
        date.setDate(date.getDate() - i);
        const dateStr = date.toISOString().split('T')[0];

        const dayData = websiteData[dateStr] || {};
        let productive = 0;
        let unproductive = 0;
        let neutral = 0;

        Object.values(dayData).forEach(site => {
            const time = site.time || 0;
            switch (site.category) {
                case 'productive': productive += time; break;
                case 'unproductive': unproductive += time; break;
                default: neutral += time;
            }
        });

        last7Days.push({
            day: date.toLocaleDateString('en', { weekday: 'short' }),
            productive: productive / (1000 * 60 * 60), // Convert to hours
            unproductive: unproductive / (1000 * 60 * 60),
            neutral: neutral / (1000 * 60 * 60)
        });
    }

    new Chart(ctx, {
        type: 'bar',
        data: {
            labels: last7Days.map(d => d.day),
            datasets: [
                {
                    label: 'Productive',
                    data: last7Days.map(d => d.productive),
                    backgroundColor: '#4CAF50',
                    borderColor: '#4CAF50',
                    borderWidth: 1
                },
                {
                    label: 'Unproductive',
                    data: last7Days.map(d => d.unproductive),
                    backgroundColor: '#f44336',
                    borderColor: '#f44336',
                    borderWidth: 1
                },
                {
                    label: 'Neutral',
                    data: last7Days.map(d => d.neutral),
                    backgroundColor: '#FF9800',
                    borderColor: '#FF9800',
                    borderWidth: 1
                }
            ]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            scales: {
                y: {
                    beginAtZero: true,
                    title: {
                        display: true,
                        text: 'Hours'
                    }
                }
            },
            plugins: {
                legend: {
                    display: true,
                    position: 'top'
                }
            }
        }
    });
}

// Category breakdown pie chart
function createCategoryChart() {
    const ctx = document.getElementById('categoryChart');
    if (!ctx) return;

    const today = new Date().toISOString().split('T')[0];
    const todayData = websiteData[today] || {};

    let productive = 0;
    let unproductive = 0;
    let neutral = 0;

    Object.values(todayData).forEach(site => {
        const hours = (site.time || 0) / (1000 * 60 * 60);
        switch (site.category) {
            case 'productive': productive += hours; break;
            case 'unproductive': unproductive += hours; break;
            default: neutral += hours;
        }
    });

    // Show message if no data
    if (productive === 0 && unproductive === 0 && neutral === 0) {
        const container = ctx.parentElement;
        container.innerHTML = `
            <h3>Category Breakdown</h3>
            <div class="empty-state">No activity data available for today</div>
        `;
        return;
    }

    new Chart(ctx, {
        type: 'doughnut',
        data: {
            labels: ['Productive', 'Unproductive', 'Neutral'],
            datasets: [{
                data: [productive, unproductive, neutral],
                backgroundColor: ['#4CAF50', '#f44336', '#FF9800'],
                borderWidth: 2,
                borderColor: '#fff'
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    position: 'bottom'
                }
            }
        }
    });
}

// Productivity trends chart
function createTrendsChart() {
    const ctx = document.getElementById('trendsChart');
    if (!ctx) return;

    // Get last 7 days productivity scores
    const last7Days = [];
    const today = new Date();

    for (let i = 6; i >= 0; i--) {
        const date = new Date(today);
        date.setDate(date.getDate() - i);
        const dateStr = date.toISOString().split('T')[0];

        const dayData = websiteData[dateStr] || {};
        let totalTime = 0;
        let productiveTime = 0;

        Object.values(dayData).forEach(site => {
            const time = site.time || 0;
            totalTime += time;
            if (site.category === 'productive') productiveTime += time;
        });

        const score = totalTime > 0 ? Math.round((productiveTime / totalTime) * 100) : 0;

        last7Days.push({
            day: date.toLocaleDateString('en', { weekday: 'short' }),
            score: score
        });
    }

    new Chart(ctx, {
        type: 'line',
        data: {
            labels: last7Days.map(d => d.day),
            datasets: [{
                label: 'Productivity Score',
                data: last7Days.map(d => d.score),
                backgroundColor: 'rgba(102, 126, 234, 0.1)',
                borderColor: '#667eea',
                borderWidth: 3,
                fill: true,
                tension: 0.4,
                pointBackgroundColor: '#667eea',
                pointRadius: 6
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            scales: {
                y: {
                    beginAtZero: true,
                    max: 100,
                    title: {
                        display: true,
                        text: 'Score (%)'
                    }
                }
            },
            plugins: {
                legend: {
                    display: false
                }
            }
        }
    });
}

// Load section-specific content
function loadSectionContent(section) {
    switch (section) {
        case 'reports':
            loadReportsSection();
            break;
        case 'settings':
            loadSettingsSection();
            break;
        default:
            // Dashboard already loaded
            break;
    }
}

// Load reports section
function loadReportsSection() {
    const today = new Date().toISOString().split('T')[0];
    const todayData = websiteData[today] || {};

    // Update productive sites list
    const productiveSites = document.getElementById('productiveSites');
    if (productiveSites) {
        const productive = Object.entries(todayData)
            .filter(([site, data]) => data.category === 'productive')
            .sort(([,a], [,b]) => (b.time || 0) - (a.time || 0))
            .slice(0, 5);

        productiveSites.innerHTML = productive.length > 0 
            ? productive.map(([site, data]) => 
                `<li>${site} - ${formatTime(data.time || 0)} (${data.visits || 0} visits)</li>`
              ).join('')
            : '<li>No productive sites tracked yet today</li>';
    }

    // Update unproductive sites list
    const unproductiveSites = document.getElementById('unproductiveSites');
    if (unproductiveSites) {
        const unproductive = Object.entries(todayData)
            .filter(([site, data]) => data.category === 'unproductive')
            .sort(([,a], [,b]) => (b.time || 0) - (a.time || 0))
            .slice(0, 5);

        unproductiveSites.innerHTML = unproductive.length > 0
            ? unproductive.map(([site, data]) => 
                `<li>${site} - ${formatTime(data.time || 0)} (${data.visits || 0} visits)</li>`
              ).join('')
            : '<li>No unproductive sites tracked yet today</li>';
    }
}

// Load settings section
async function loadSettingsSection() {
    if (isExtensionContext) {
        try {
            const result = await chrome.storage.local.get(['settings']);
            const settings = result.settings || { trackingEnabled: true, idleTime: 60000 };

            document.getElementById('trackingEnabled').checked = settings.trackingEnabled;
            document.getElementById('idleTime').value = Math.round(settings.idleTime / 60000);

        } catch (error) {
            console.error('Error loading settings:', error);
        }
    }
}

// Setup event listeners
function setupEventListeners() {
    // Generate report button
    const generateReportBtn = document.getElementById('generateReport');
    if (generateReportBtn) {
        generateReportBtn.addEventListener('click', generateProductivityReport);
    }

    // Settings controls
    const trackingToggle = document.getElementById('trackingEnabled');
    const idleTimeInput = document.getElementById('idleTime');
    const autoRefreshToggle = document.getElementById('autoRefresh');

    if (trackingToggle) {
        trackingToggle.addEventListener('change', async (e) => {
            console.log('Tracking enabled:', e.target.checked);
            if (isExtensionContext) {
                try {
                    await chrome.storage.local.set({
                        settings: { trackingEnabled: e.target.checked, idleTime: 60000 }
                    });
                } catch (error) {
                    console.error('Error saving settings:', error);
                }
            }
        });
    }

    if (idleTimeInput) {
        idleTimeInput.addEventListener('change', async (e) => {
            const minutes = parseInt(e.target.value) || 1;
            console.log('Idle time changed:', minutes, 'minutes');
            if (isExtensionContext) {
                try {
                    await chrome.storage.local.set({
                        settings: { trackingEnabled: true, idleTime: minutes * 60000 }
                    });
                } catch (error) {
                    console.error('Error saving settings:', error);
                }
            }
        });
    }

    // Data management buttons
    const exportDataBtn = document.getElementById('exportData');
    const clearDataBtn = document.getElementById('clearData');
    const resetSettingsBtn = document.getElementById('resetSettings');

    if (exportDataBtn) {
        exportDataBtn.addEventListener('click', exportData);
    }

    if (clearDataBtn) {
        clearDataBtn.addEventListener('click', clearAllData);
    }

    if (resetSettingsBtn) {
        resetSettingsBtn.addEventListener('click', resetSettings);
    }

    // Auto-refresh data every 30 seconds
    if (autoRefreshToggle && autoRefreshToggle.checked) {
        setInterval(() => {
            if (isExtensionContext) {
                loadRealData();
            }
        }, 30000);
    }
}

// Generate productivity report
function generateProductivityReport() {
    const today = new Date().toISOString().split('T')[0];
    const todayData = websiteData[today] || {};

    let totalTime = 0;
    let productiveTime = 0;
    let unproductiveTime = 0;
    const sitesVisited = Object.keys(todayData).length;

    Object.values(todayData).forEach(site => {
        const time = site.time || 0;
        totalTime += time;
        if (site.category === 'productive') productiveTime += time;
        else if (site.category === 'unproductive') unproductiveTime += time;
    });

    const productivityScore = totalTime > 0 ? Math.round((productiveTime / totalTime) * 100) : 0;

    const report = {
        date: today,
        totalTime: formatTime(totalTime),
        productiveTime: formatTime(productiveTime),
        unproductiveTime: formatTime(unproductiveTime),
        productivityScore: productivityScore + '%',
        sitesVisited: sitesVisited,
        topSites: Object.entries(todayData)
            .sort(([,a], [,b]) => (b.time || 0) - (a.time || 0))
            .slice(0, 5)
            .map(([site, data]) => `${site}: ${formatTime(data.time || 0)}`)
    };

    console.log('Productivity Report Generated:', report);

    const reportText = `PRODUCTIVITY REPORT - ${report.date}

📊 SUMMARY:
• Total Time: ${report.totalTime}
• Productive Time: ${report.productiveTime}
• Unproductive Time: ${report.unproductiveTime}
• Productivity Score: ${report.productivityScore}
• Sites Visited: ${report.sitesVisited}

🏆 TOP SITES:
${report.topSites.join('\n')}

Generated by TimeTracker Pro`;

    // Create downloadable report
    const blob = new Blob([reportText], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `TimeTracker-Report-${today}.txt`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);

    alert('Productivity report generated and downloaded!');
}

// Data management functions
function exportData() {
    const dataToExport = {
        websiteData: websiteData,
        exportDate: new Date().toISOString(),
        version: '1.0.0'
    };

    const blob = new Blob([JSON.stringify(dataToExport, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `TimeTracker-Data-${new Date().toISOString().split('T')[0]}.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);

    alert('Data exported successfully!');
}

async function clearAllData() {
    if (confirm('Are you sure you want to clear all tracking data? This cannot be undone.')) {
        if (isExtensionContext) {
            try {
                await chrome.storage.local.set({ websiteData: {} });
                websiteData = {};
                updateDashboard();
                initializeCharts();
                alert('All data cleared successfully!');
            } catch (error) {
                console.error('Error clearing data:', error);
                alert('Error clearing data. Please try again.');
            }
        } else {
            websiteData = {};
            updateDashboard();
            initializeCharts();
            alert('Demo data cleared!');
        }
    }
}

async function resetSettings() {
    if (confirm('Reset all settings to default values?')) {
        if (isExtensionContext) {
            try {
                await chrome.storage.local.set({
                    settings: { trackingEnabled: true, idleTime: 60000 }
                });
                document.getElementById('trackingEnabled').checked = true;
                document.getElementById('idleTime').value = 1;
                alert('Settings reset to defaults!');
            } catch (error) {
                console.error('Error resetting settings:', error);
                alert('Error resetting settings. Please try again.');
            }
        } else {
            document.getElementById('trackingEnabled').checked = true;
            document.getElementById('idleTime').value = 1;
            alert('Settings reset to defaults!');
        }
    }
}

// Helper function to format time
function formatTime(milliseconds) {
    if (!milliseconds || milliseconds < 1000) {
        return '0s';
    } else if (milliseconds < 60000) { // Less than 1 minute
        return Math.round(milliseconds / 1000) + 's';
    } else if (milliseconds < 3600000) { // Less than 1 hour
        return Math.round(milliseconds / 60000) + 'm';
    } else {
        const hours = Math.floor(milliseconds / 3600000);
        const minutes = Math.round((milliseconds % 3600000) / 60000);
        return minutes > 0 ? `${hours}h ${minutes}m` : `${hours}h`;
    }
}

// Debug functions (available in console)
window.TimeTrackerDebug = {
    websiteData,
    loadRealData,
    updateDashboard,
    formatTime,
    isExtensionContext
};
