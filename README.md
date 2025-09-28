# CHROME-EXTENSION-FOR-TIME-TRACKING-AND-PRODUCTIVITY-ANALYTICS

COMPANY : CODTECH IT SOLUTIONS

NAME : MRINAL KASYAP

INTERN ID : CT04DY2139

DOMAIN : FULL STACK DEVELOPMENT

DURATION : 4 WEEKS

MENTOR : NEELA SANTOSH

## Time Tracker Pro

A comprehensive time tracking Chrome extension with productivity analytics dashboard.

## 🚀 Quick Start

### 1. Chrome Extension Setup (Main Component)
```bash
1. Open Chrome → chrome://extensions/
2. Enable "Developer mode"
3. Click "Load unpacked" 
4. Select the "chrome-extension" folder
5. Start browsing - extension tracks automatically!
```

### 2. Dashboard Access
- Click the TimeTracker Pro extension icon
- Click "View Dashboard" button
- See real-time productivity analytics!

### 3. Optional Backend (Advanced Users)
```bash
cd backend
npm install
npm start
```

## ✨ Features

### Chrome Extension
- ✅ **Real-time Time Tracking** - Automatically tracks website usage
- ✅ **Smart Categorization** - Productive/Unproductive/Neutral classification
- ✅ **Idle Detection** - Accurate time measurement with inactivity detection
- ✅ **Cross-window Tracking** - Works across multiple browser windows
- ✅ **Local Storage** - Data persists using Chrome Storage API
- ✅ **Clean Popup Interface** - Daily stats and quick controls

### Dashboard
- ✅ **Real-time Analytics** - Live productivity metrics and scores
- ✅ **Interactive Charts** - Weekly trends, category breakdowns, time distribution
- ✅ **Working Navigation** - Dashboard, Reports, and Settings sections
- ✅ **Data Export** - Generate reports and export tracking data
- ✅ **Auto-refresh** - Updates every 30 seconds with new tracking data
- ✅ **Responsive Design** - Works on desktop and mobile

### Optional Backend
- ✅ **Cloud Storage** - Optional data synchronization
- ✅ **REST API** - Simple endpoints for data access
- ✅ **Cross-device Sync** - Access data from multiple devices

## 📁 Project Structure

```
TimeTracker-Pro-COMPLETE/
├── chrome-extension/          # Main Chrome extension (REQUIRED)
│   ├── manifest.json         # Extension configuration
│   ├── background.js         # Time tracking service worker  
│   ├── content.js           # Page activity monitoring
│   ├── popup.html           # Extension popup interface
│   ├── popup.js             # Popup functionality
│   └── dashboard/           # Bundled analytics dashboard
│       ├── index.html       # Dashboard interface
│       ├── style.css        # Professional styling
│       ├── app.js           # Real-time data integration
│       └── README.md        # Dashboard documentation
├── backend/                  # Optional API server
│   ├── server.js            # Express server
│   ├── package.json         # Dependencies
│   ├── .env                 # Environment config
│   └── README.md            # Backend setup guide
└── README.md                # This file
```

## 🎯 How It Works

1. **Extension tracks** your website usage automatically
2. **Smart categorization** classifies sites as productive/unproductive
3. **Dashboard displays** real-time analytics and trends
4. **Reports section** shows detailed productivity insights and can be downloaded in txt format
5. **Settings** allow customization of tracking preferences

## 💻 Technology Stack

- **Extension**: Chrome Extensions API (Manifest V3), JavaScript
- **Dashboard**: HTML5, CSS3, Chart.js, Vanilla JavaScript
- **Storage**: Chrome Storage API (local)  
- **Backend**: Node.js, Express (optional)
- **Styling**: CSS Grid/Flexbox (no frameworks for simplicity)

## 🔧 Key Fixes in This Version

- ✅ **Real data integration** - Dashboard shows actual tracking data
- ✅ **Working navigation** - Reports and Settings buttons functional
- ✅ **Chart visualization** - Weekly trends and category breakdowns
- ✅ **Bundled dashboard** - No server setup required
- ✅ **Error-free loading** - Fixed icon issues and file paths
- ✅ **Auto-refresh** - Live updates every 30 seconds

## 📊 Website Categories

**Productive Sites:**
- Development: GitHub, Stack Overflow, Documentation
- Professional: LinkedIn, Medium, Dev.to
- Learning: FreeCodeCamp, CodePen, Educational sites

**Unproductive Sites:**  
- Social Media: Facebook, Twitter, Instagram
- Entertainment: YouTube, Netflix, TikTok
- Shopping: Amazon, eBay, AliExpress

**Neutral Sites:**
- Search: Google, Bing
- News: BBC, CNN, Reuters
- General browsing and research

## 🎉 Getting Started

1. **Extract this ZIP file**
2. **Load the Chrome extension** from the `chrome-extension` folder
3. **Start browsing** - data will automatically be tracked
4. **Click the extension icon** to see daily stats
5. **Click "View Dashboard"** for detailed analytics
6. **Browse some productive and unproductive sites** to see the system in action!

## 🔒 Privacy & Data

- All data stored locally in Chrome storage by default
- No external tracking or data collection
- Optional backend sync only if you choose to run it
- You have full control over your data

## 🛠️ Customization

- Modify website categories in `background.js`
- Adjust idle time detection settings
- Customize dashboard styling in `style.css`
- Add new chart types in `app.js`

## 📝 Notes

- **Chrome extension is the main component** - everything else is optional
- **Dashboard is bundled** with the extension - no separate server needed
- **Backend is completely optional** - extension works perfectly without it

---

**TimeTracker Pro** - Your productivity tracking companion! 🚀

## Screenshots

<img width="1919" height="866" alt="Image" src="https://github.com/user-attachments/assets/baf67de8-651e-443a-a3de-8825e7e7510b" />
<img width="1919" height="867" alt="Image" src="https://github.com/user-attachments/assets/601eced0-b839-43f3-9fdb-f1c56fe046eb" />
<img width="1919" height="870" alt="Image" src="https://github.com/user-attachments/assets/cbf7ea9d-561c-4f05-a197-8cbe56300fff" />
