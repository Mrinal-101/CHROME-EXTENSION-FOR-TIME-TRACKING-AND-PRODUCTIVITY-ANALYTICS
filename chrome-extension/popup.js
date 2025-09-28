// TimeTracker Pro - Popup Script 
document.addEventListener('DOMContentLoaded', async () => {
  await loadPopupData();
  setupEventListeners();
});

async function loadPopupData() {
  try {
    // Get current tab
    const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
    if (!tab.url) return;

    const domain = new URL(tab.url).hostname;
    document.getElementById('currentSite').textContent = domain;

    // Get stored data
    const result = await chrome.storage.local.get(['websiteData', 'settings']);
    const websiteData = result.websiteData || {};
    const settings = result.settings || { trackingEnabled: true };

    // Calculate today's stats
    const today = new Date().toISOString().split('T')[0];
    const todayData = websiteData[today] || {};

    let productiveTime = 0, unproductiveTime = 0, neutralTime = 0;

    Object.entries(todayData).forEach(([site, data]) => {
      const time = data.time || 0;
      switch (data.category) {
        case 'productive': productiveTime += time; break;
        case 'unproductive': unproductiveTime += time; break;
        default: neutralTime += time;
      }
    });

    // Update display
    document.getElementById('productiveTime').textContent = formatTime(productiveTime);
    document.getElementById('unproductiveTime').textContent = formatTime(unproductiveTime);
    document.getElementById('neutralTime').textContent = formatTime(neutralTime);

    // Current site info
    if (todayData[domain]) {
      const siteData = todayData[domain];
      document.getElementById('currentTime').textContent = 
        `${formatTime(siteData.time)} today`;

      const badge = document.getElementById('currentCategory');
      badge.textContent = siteData.category;
      badge.className = `category-badge category-${siteData.category}`;
    }

    // Update tracking toggle
    const toggle = document.getElementById('trackingToggle');
    if (settings.trackingEnabled) {
      toggle.classList.add('active');
    } else {
      toggle.classList.remove('active');
    }

  } catch (error) {
    console.error('Error loading popup data:', error);
    document.getElementById('currentSite').textContent = 'Error loading';
  }
}

function formatTime(milliseconds) {
  if (milliseconds < 60000) {
    return Math.round(milliseconds / 1000) + 's';
  } else if (milliseconds < 3600000) {
    return Math.round(milliseconds / 60000) + 'm';
  } else {
    const hours = Math.floor(milliseconds / 3600000);
    const minutes = Math.round((milliseconds % 3600000) / 60000);
    return minutes > 0 ? `${hours}h ${minutes}m` : `${hours}h`;
  }
}

function setupEventListeners() {
  // Tracking toggle
  document.getElementById('trackingToggle').addEventListener('click', async (e) => {
    const toggle = e.target;
    const isActive = toggle.classList.contains('active');

    if (isActive) {
      toggle.classList.remove('active');
    } else {
      toggle.classList.add('active');
    }

    await chrome.storage.local.set({
      settings: { trackingEnabled: !isActive }
    });
  });

  // Dashboard button
  document.getElementById('openDashboard').addEventListener('click', () => {
    chrome.tabs.create({ 
      url: chrome.runtime.getURL('dashboard/index.html') 
    });
    window.close();
  });
}
