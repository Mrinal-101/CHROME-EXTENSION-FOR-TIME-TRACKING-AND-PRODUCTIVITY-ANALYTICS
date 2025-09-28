// TimeTracker Pro - Content Script
let pageStartTime = Date.now();
let isActive = true;
let idleTimer = null;

// Track page visibility changes
document.addEventListener('visibilitychange', () => {
  if (document.hidden) {
    isActive = false;
    recordActivity();
  } else {
    isActive = true;
    pageStartTime = Date.now();
  }
});

// Track user interactions for idle detection
let lastActivity = Date.now();
['mousedown', 'mousemove', 'keypress', 'scroll', 'touchstart'].forEach(event => {
  document.addEventListener(event, () => {
    lastActivity = Date.now();
    if (idleTimer) clearTimeout(idleTimer);
    startIdleTimer();
  }, true);
});

function startIdleTimer() {
  idleTimer = setTimeout(() => {
    if (Date.now() - lastActivity > 60000) { // 1 minute idle
      recordActivity();
      isActive = false;
    }
  }, 60000);
}

function recordActivity() {
  if (isActive && pageStartTime) {
    const timeSpent = Date.now() - pageStartTime;
    if (timeSpent > 5000) { // Only record if more than 5 seconds
      try {
        chrome.runtime.sendMessage({
          type: 'RECORD_TIME',
          domain: window.location.hostname,
          timeSpent: timeSpent,
          url: window.location.href
        });
      } catch (error) {
        // Message sending failed, but that's ok
      }
    }
  }
}

// Initialize
startIdleTimer();

// Handle page unload
window.addEventListener('beforeunload', recordActivity);

console.log('TimeTracker Pro: Content script loaded on', window.location.hostname);
