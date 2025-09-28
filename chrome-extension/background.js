// TimeTracker Pro - Background Service Worker
let currentTab = null;
let startTime = null;
const API_URL = 'http://localhost:3000/api';

// Website categorization
const categories = {
  productive: [
    'github.com', 'stackoverflow.com', 'developer.mozilla.org',
    'docs.mongodb.com', 'nodejs.org', 'reactjs.org', 'vuejs.org',
    'linkedin.com', 'medium.com', 'dev.to', 'freecodecamp.org',
    'codepen.io', 'jsfiddle.net', 'repl.it', 'gitlab.com',
    'bitbucket.org', 'npmjs.com', 'packagist.org', 'angular.io'
  ],
  unproductive: [
    'facebook.com', 'youtube.com', 'netflix.com', 'twitter.com',
    'instagram.com', 'tiktok.com', 'reddit.com', 'twitch.tv',
    'pinterest.com', 'snapchat.com', 'discord.com', 'whatsapp.com',
    'telegram.org', 'amazon.com', 'ebay.com', 'aliexpress.com'
  ]
};

// Initialize extension
chrome.runtime.onInstalled.addListener(() => {
  console.log('TimeTracker Pro installed');
  initializeStorage();
});

async function initializeStorage() {
  const result = await chrome.storage.local.get(['websiteData', 'settings']);
  if (!result.websiteData) {
    await chrome.storage.local.set({
      websiteData: {},
      settings: { trackingEnabled: true, idleTime: 60000 }
    });
  }
}

// Track tab changes
chrome.tabs.onActivated.addListener(async (activeInfo) => {
  try {
    const tab = await chrome.tabs.get(activeInfo.tabId);
    if (tab.url) handleTabChange(tab);
  } catch (error) {
    console.error('Error handling tab activation:', error);
  }
});

chrome.tabs.onUpdated.addListener(async (tabId, changeInfo, tab) => {
  if (changeInfo.status === 'complete' && tab.url) {
    handleTabChange(tab);
  }
});

async function handleTabChange(tab) {
  if (currentTab && startTime) {
    await recordTimeSpent(currentTab, Date.now() - startTime);
  }

  if (tab.url && !tab.url.startsWith('chrome://') && !tab.url.startsWith('chrome-extension://')) {
    currentTab = extractDomain(tab.url);
    startTime = Date.now();
  } else {
    currentTab = null;
    startTime = null;
  }
}

function extractDomain(url) {
  try {
    return new URL(url).hostname;
  } catch {
    return 'unknown';
  }
}

async function recordTimeSpent(domain, timeSpent) {
  if (!domain || timeSpent < 5000) return;

  const result = await chrome.storage.local.get(['websiteData']);
  const websiteData = result.websiteData || {};
  const today = new Date().toISOString().split('T')[0];

  if (!websiteData[today]) websiteData[today] = {};
  if (!websiteData[today][domain]) {
    websiteData[today][domain] = {
      time: 0,
      visits: 0,
      category: categorizeWebsite(domain)
    };
  }

  websiteData[today][domain].time += timeSpent;
  websiteData[today][domain].visits += 1;
  await chrome.storage.local.set({ websiteData });

  console.log(`Recorded ${Math.round(timeSpent/1000)}s on ${domain}`);

  // Optional: sync with backend
  try {
    await fetch(`${API_URL}/track`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        domain, timeSpent, date: today, 
        category: categorizeWebsite(domain)
      })
    });
  } catch (error) {
    // Backend sync is optional - continue without it
  }
}

function categorizeWebsite(domain) {
  if (categories.productive.some(site => domain.includes(site))) return 'productive';
  if (categories.unproductive.some(site => domain.includes(site))) return 'unproductive';
  return 'neutral';
}

// Handle window focus changes
chrome.windows.onFocusChanged.addListener(async (windowId) => {
  if (windowId === chrome.windows.WINDOW_ID_NONE) {
    if (currentTab && startTime) {
      await recordTimeSpent(currentTab, Date.now() - startTime);
      startTime = null;
    }
  } else {
    if (currentTab) {
      startTime = Date.now();
    }
  }
});

// Periodic sync every 5 minutes
chrome.alarms.create('periodicSync', { delayInMinutes: 5, periodInMinutes: 5 });

chrome.alarms.onAlarm.addListener((alarm) => {
  if (alarm.name === 'periodicSync' && currentTab && startTime) {
    const timeSpent = Date.now() - startTime;
    recordTimeSpent(currentTab, timeSpent);
    startTime = Date.now();
  }
});
