# 🎓 StudyNest - Mini E-Learning Platform

A beautiful, responsive e-learning platform built with vanilla HTML, CSS, and JavaScript. Features a clean UI with smooth animations, course management, and progress tracking.

![Platform Preview](https://img.shields.io/badge/Status-Active-success)
![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=flat&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=flat&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=flat&logo=javascript&logoColor=black)

## ✨ Features

### 📚 Course Management
- **Course Catalog**: Browse through 6 professionally designed courses
- **Detailed Course View**: View comprehensive course information including instructor, duration, and curriculum
- **Progress Tracking**: Visual progress bar showing course completion percentage
- **Completion System**: Mark courses as completed with celebratory modal

### 🎨 User Interface
- **Modern Design**: Clean, professional interface with purple gradient theme
- **Responsive Layout**: Fully responsive design that works on desktop, tablet, and mobile
- **Smooth Animations**: Engaging animations including fade-in, slide-up, and bounce effects
- **Interactive Elements**: Hover effects on cards, buttons, and interactive components
- **Icon Integration**: Beautiful Font Awesome icons throughout the platform

### 💾 Data Persistence
- **LocalStorage Integration**: Course progress automatically saved to browser storage
- **Persistent State**: Progress remains even after closing and reopening the browser
- **Real-time Updates**: Instant UI updates when marking courses complete

## 🚀 Demo

### Available Courses:
1. **Web Development Bootcamp** - 12 weeks, Beginner
2. **Python for Data Science** - 10 weeks, Intermediate
3. **UI/UX Design Masterclass** - 8 weeks, Beginner
4. **Digital Marketing Essentials** - 6 weeks, Beginner
5. **Mobile App Development** - 14 weeks, Advanced
6. **Cloud Computing with AWS** - 10 weeks, Intermediate

## 🛠️ Technologies Used

- **HTML5**: Semantic markup and structure
- **CSS3**: Modern styling with Flexbox, Grid, and animations
- **JavaScript (ES6+)**: Dynamic functionality and state management
- **Font Awesome 6.4.0**: Icon library
- **LocalStorage API**: Client-side data persistence

## 📦 Installation & Setup

### Prerequisites
- A modern web browser (Chrome, Firefox, Safari, Edge)
- A code editor (VS Code, Sublime Text, etc.) - optional

### Quick Start

1. **Clone or Download the Repository**
   ```bash
   git clone https://github.com/Tonia001-stack/AI-SOFTWARE-ENG-ASSIGNMENT-1.git
   cd AI-SOFTWARE-ENG-ASSIGNMENT-1
   ```

2. **Project Structure**
   ```
   AI-SOFTWARE-ENG-ASSIGNMENT-1/
   ├── index.html
   ├── styles.css
   ├── script.js
   └── README.md
   ```

3. **Run the Application**
   - Simply open `index.html` in your web browser
   - Or use a local server:
     ```bash
     # Using Python
     python -m http.server 8000
     
     # Using Node.js (http-server)
     npx http-server
     ```

4. **Access the Platform**
   - Open your browser and navigate to `http://localhost:8000` (if using a server)
   - Or double-click `index.html` to open directly

## 📖 Usage Guide

### Browsing Courses
1. Launch the application to view the course catalog
2. Each card displays course information and completion status
3. Hover over cards to see interactive animations

### Viewing Course Details
1. Click on any course card to view full details
2. Review the course description, curriculum, and lessons
3. Check the progress bar to see completion status

### Completing Courses
1. Navigate to a course detail page
2. Click the "Mark Course as Completed" button
3. Enjoy the success modal celebration! 🎉
4. Return to home to see the updated status

### Navigating
- Use the "Back to Courses" button to return to the home page
- Click the "LearnHub" logo to return home (navigation bar)
- All progress is automatically saved

## 🎨 Customization

### Changing Colors
Edit the color scheme in `styles.css`:
```css
/* Primary gradient */
background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);

/* Accent colors */
color: #667eea;
background: #764ba2;
```

### Adding New Courses
Edit the `coursesData` array in `script.js`:
```javascript
{
    id: 7,
    title: "Your Course Title",
    instructor: "Instructor Name",
    duration: "X weeks",
    level: "Beginner/Intermediate/Advanced",
    icon: "📚", // Choose an emoji
    description: "Course description...",
    lessonsCount: 6,
    lessons: [
        { number: 1, title: "Lesson 1", duration: "45 min" },
        // Add more lessons...
    ],
    completed: false,
    progress: 0
}
```

### Modifying Animations
Adjust animation timing in `styles.css`:
```css
@keyframes slideUp {
    from {
        opacity: 0;
        transform: translateY(30px);
    }
    to {
        opacity: 1;
        transform: translateY(0);
    }
}
```

## 📱 Responsive Design

The platform is fully responsive and optimized for:
- **Desktop**: 1200px and above
- **Tablet**: 768px - 1199px
- **Mobile**: Below 768px

## 🔧 Browser Support

- ✅ Chrome (recommended)
- ✅ Firefox
- ✅ Safari
- ✅ Edge
- ✅ Opera

## 🤝 Contributing

Contributions are welcome! Here's how you can help:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

### Ideas for Contributions
- Add user authentication
- Implement video player for lessons
- Add quiz functionality
- Create a backend API
- Add search and filter features
- Implement dark mode toggle
- Add course ratings and reviews

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 👨‍💻 Author

**Your Name**
- GitHub: https://github.com/Tonia001-stack
- Email: t27613850@gmail.com

## 🙏 Acknowledgments

- Font Awesome for the beautiful icons
- Inspiration from modern e-learning platforms
- The open-source community

## 📞 Support

If you have any questions or need help, please:
- Open an issue on GitHub
- Email: support@learnhub.com
- Check the documentation

## 🗺️ Roadmap

### Version 2.0 (Planned)
- [ ] User authentication and profiles
- [ ] Video lesson integration
- [ ] Quiz and assessment system
- [ ] Certificate generation
- [ ] Course search and filters
- [ ] Dark mode support
- [ ] Backend API integration
- [ ] Multi-language support

### Version 3.0 (Future)
- [ ] Live instructor sessions
- [ ] Discussion forums
- [ ] Mobile app (React Native)
- [ ] AI-powered course recommendations
- [ ] Gamification features

## 📊 Statistics

- **Total Courses**: 6
- **Total Lessons**: 58
- **Lines of Code**: ~800
- **File Size**: <100KB
- **Load Time**: <1 second

---

⭐ **Star this repository if you find it helpful!**

Made with ❤️ and lots of ☕