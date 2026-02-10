# 📚 Smart Study Planner

An intelligent React-based web application that automatically generates personalized study schedules for students. The planner considers exam dates, subjects, topic difficulty, and daily study hours to create an optimized learning path.

![Version](https://img.shields.io/badge/version-2.0.0-blue.svg)
![React](https://img.shields.io/badge/react-18.2.0-61dafb.svg)
![License](https://img.shields.io/badge/license-MIT-green.svg)

## ✨ Features

### Core Functionality
- **Smart Scheduling Algorithm**: Prioritizes difficult subjects and distributes workload efficiently
- **Progress Tracking**: Real-time tracking with visual progress indicators
- **Topic Estimation**: Calculates approximate topics covered per study session
- **Persistent Storage**: Saves your progress using browser localStorage
- **Responsive Design**: Works seamlessly on desktop and mobile devices

### User Experience
- ✅ Input validation with helpful error messages
- 📊 Comprehensive stats dashboard
- 🎯 Visual progress bars and completion indicators
- 🔄 Reset functionality with confirmation
- 📱 Mobile-friendly interface

## 🚀 Quick Start

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn

### Installation

1. **Clone or download this repository**
```bash
git clone <your-repo-url>
cd smart-study-planner
```

2. **Install dependencies**
```bash
npm install
```

3. **Start the development server**
```bash
npm start
```

4. **Open your browser**
Navigate to `http://localhost:3000`

## 📁 Project Structure

```
smart-study-planner/
│
├── public/
│   └── index.html              # HTML template
│
├── src/
│   ├── components/
│   │   ├── PlannerForm.js      # Input form with validation
│   │   └── ScheduleView.js     # Schedule display with progress
│   │
│   ├── utils/
│   │   └── scheduler.js        # Scheduling algorithm & utilities
│   │
│   ├── App.js                  # Main application component
│   └── index.js                # React entry point
│
├── package.json                # Project dependencies
└── README.md                   # This file
```

## 🎯 How to Use

### Step 1: Set Up Your Study Plan

1. **Enter Exam Date**: Select when your exam is scheduled
2. **Set Daily Hours**: Choose how many hours you can study per day (0.5 - 24)
3. **Add Subjects**: For each subject, provide:
   - Subject name (e.g., "Mathematics")
   - Difficulty level (1 = Easy, 5 = Very Hard)
   - Number of topics remaining

### Step 2: Generate Schedule

Click "Generate Study Plan" to create your personalized schedule.

### Step 3: Track Progress

- Check off tasks as you complete them
- Monitor your progress with the stats dashboard
- View overall and per-day completion percentages

### Step 4: Manage Your Plan

- **Reset**: Start over with a new plan
- **Edit**: Regenerate with different parameters
- **Continue**: Your progress is automatically saved

## 🧮 How the Algorithm Works

### Work Unit Calculation
```
Work Units = Difficulty × Topics Remaining
```

### Daily Allocation Strategy

1. **Priority Sorting**: Subjects are sorted by `difficulty × topics remaining`
2. **Proportional Distribution**: Hours allocated based on remaining workload
3. **Minimum Sessions**: Each subject gets at least 0.5 hours
4. **Progressive Reduction**: Workload decreases as topics are covered

### Topic Coverage Formula
```
Topics Covered = Study Hours / Difficulty Level
```

**Example**: 
- Math (Difficulty 4) + 4 hours study = 1 topic covered
- English (Difficulty 2) + 4 hours study = 2 topics covered

## 📊 Features in Detail

### Input Validation
- Exam date must be in the future
- Study hours: 0.5 - 24 per day
- All subject fields required
- Difficulty: 1-5 scale
- Topics: Must be positive integers

### Progress Tracking
- Overall completion percentage
- Per-day progress indicators
- Task completion checkboxes
- Visual progress bars
- Stats dashboard with:
  - Tasks completed
  - Hours completed
  - Current day indicator
  - Days remaining

### Data Persistence
Your study plan is automatically saved to browser localStorage:
- Schedule structure
- Completion status
- All input parameters
- Last updated timestamp

## 🛠️ Technical Details

### Tech Stack
- **Frontend**: React 18.2.0
- **State Management**: React Hooks (useState, useEffect)
- **Storage**: Browser localStorage API
- **Styling**: CSS-in-JS (inline styles)

### Browser Support
- ✅ Chrome/Edge 90+
- ✅ Firefox 88+
- ✅ Safari 14+
- ✅ Mobile browsers

### Performance
- Initial load: < 100ms
- Schedule generation: O(d × s log s) where d=days, s=subjects
- Storage size: ~5-10KB typical
- Optimized re-renders with proper React keys

## 🎨 Customization

### Modify Colors
Edit the `styles` object in each component:
```javascript
const styles = {
  generateBtn: {
    background: '#3b82f6', // Change to your color
    // ...
  }
};
```

### Adjust Algorithm Parameters
In `src/utils/scheduler.js`:
```javascript
const hoursForSubject = Math.max(
  0.5, // Change minimum study session duration
  // ...
);
```

### Add New Features
The modular structure makes it easy to:
- Add new validation rules
- Include additional subject metadata
- Implement email reminders
- Export to PDF/Calendar
- Add analytics tracking

## 📝 Example Use Cases

### Scenario 1: Final Exam Week
```
Exam Date: 7 days from now
Hours/Day: 6
Subjects:
  - Physics (Difficulty 5, Topics 14)
  - Chemistry (Difficulty 4, Topics 10)
  - Math (Difficulty 3, Topics 8)
```

### Scenario 2: Long-term Preparation
```
Exam Date: 30 days from now
Hours/Day: 3
Subjects:
  - Biology (Difficulty 3, Topics 25)
  - English (Difficulty 2, Topics 15)
```

## 🐛 Troubleshooting

### Schedule Not Appearing
- Check browser console for errors
- Verify all required fields are filled
- Ensure exam date is in the future

### Progress Not Saving
- Check if localStorage is enabled
- Clear browser cache and try again
- Verify you're using a supported browser

### Validation Errors
- Read error messages carefully
- Ensure hours are between 0.5-24
- Check that all subjects have names and topics

## 🚀 Deployment

### GitHub Pages
```bash
npm install gh-pages --save-dev

# Add to package.json:
"homepage": "https://yourusername.github.io/study-planner"
"scripts": {
  "predeploy": "npm run build",
  "deploy": "gh-pages -d build"
}

npm run deploy
```

### Netlify
1. Build the project: `npm run build`
2. Drag the `build` folder to netlify.com

### Vercel
```bash
npm install -g vercel
vercel
```

## 🔮 Future Enhancements

- [ ] Smart rescheduling for missed days
- [ ] Pomodoro timer integration
- [ ] Study analytics and insights
- [ ] PDF export functionality
- [ ] Calendar integration
- [ ] Multiple exam support
- [ ] Dark mode
- [ ] Subject categorization
- [ ] Custom color themes
- [ ] Email/push notifications

## 🤝 Contributing

Contributions are welcome! Feel free to:
- Report bugs
- Suggest new features
- Submit pull requests
- Improve documentation

## 📄 License

This project is licensed under the MIT License - feel free to use it for personal or commercial projects.

## 🙏 Acknowledgments

Built with:
- React.js
- Modern JavaScript (ES6+)
- CSS-in-JS patterns
- localStorage API

## 📧 Contact

For questions or suggestions, please open an issue on GitHub.

---

**Happy Studying! 📚✨**

Made with ❤️ for students everywhere