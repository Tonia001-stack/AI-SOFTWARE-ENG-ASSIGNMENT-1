// Course Data
const coursesData = [
    {
        id: 1,
        title: "Web Development Bootcamp",
        instructor: "Sarah Johnson",
        duration: "12 weeks",
        level: "Beginner",
        icon: "💻",
        description: "Master the fundamentals of web development including HTML, CSS, and JavaScript. Build real-world projects and learn industry best practices.",
        lessonsCount: 8,
        lessons: [
            { number: 1, title: "Introduction to HTML", duration: "45 min" },
            { number: 2, title: "CSS Fundamentals", duration: "60 min" },
            { number: 3, title: "JavaScript Basics", duration: "90 min" },
            { number: 4, title: "Responsive Design", duration: "75 min" },
            { number: 5, title: "DOM Manipulation", duration: "80 min" },
            { number: 6, title: "ES6+ Features", duration: "70 min" },
            { number: 7, title: "Web APIs", duration: "65 min" },
            { number: 8, title: "Final Project", duration: "120 min" }
        ],
        completed: false,
        progress: 0
    },
    {
        id: 2,
        title: "Python for Data Science",
        instructor: "Mr. Evans Mutuku ",
        duration: "10 weeks",
        level: "Intermediate",
        icon: "🐍",
        description: "Learn Python programming and data analysis with pandas, NumPy, and visualization libraries. Perfect for aspiring data scientists.",
        lessonsCount: 10,
        lessons: [
            { number: 1, title: "Python Basics", duration: "50 min" },
            { number: 2, title: "Data Types & Structures", duration: "60 min" },
            { number: 3, title: "NumPy Fundamentals", duration: "70 min" },
            { number: 4, title: "Pandas for Data Analysis", duration: "90 min" },
            { number: 5, title: "Data Visualization", duration: "75 min" },
            { number: 6, title: "Statistical Analysis", duration: "80 min" },
            { number: 7, title: "Machine Learning Intro", duration: "85 min" },
            { number: 8, title: "Data Cleaning", duration: "65 min" },
            { number: 9, title: "Real-world Projects", duration: "100 min" },
            { number: 10, title: "Capstone Project", duration: "150 min" }
        ],
        completed: false,
        progress: 0
    },
    {
        id: 3,
        title: "UI/UX Design Masterclass",
        instructor: "Emily Kent",
        duration: "8 weeks",
        level: "Beginner",
        icon: "🎨",
        description: "Create beautiful and user-friendly interfaces. Learn design principles, prototyping, and user research techniques.",
        lessonsCount: 7,
        lessons: [
            { number: 1, title: "Design Principles", duration: "55 min" },
            { number: 2, title: "Color Theory", duration: "45 min" },
            { number: 3, title: "Typography", duration: "50 min" },
            { number: 4, title: "Wireframing", duration: "70 min" },
            { number: 5, title: "Prototyping Tools", duration: "80 min" },
            { number: 6, title: "User Research", duration: "65 min" },
            { number: 7, title: "Portfolio Project", duration: "120 min" }
        ],
        completed: false,
        progress: 0
    },
    {
        id: 4,
        title: "Digital Marketing Essentials",
        instructor: "David Jones",
        duration: "6 weeks",
        level: "Beginner",
        icon: "📱",
        description: "Master digital marketing strategies including SEO, social media marketing, content creation, and analytics.",
        lessonsCount: 6,
        lessons: [
            { number: 1, title: "Marketing Fundamentals", duration: "40 min" },
            { number: 2, title: "SEO Basics", duration: "60 min" },
            { number: 3, title: "Social Media Strategy", duration: "55 min" },
            { number: 4, title: "Content Marketing", duration: "70 min" },
            { number: 5, title: "Email Campaigns", duration: "50 min" },
            { number: 6, title: "Analytics & Metrics", duration: "65 min" }
        ],
        completed: false,
        progress: 0
    },
    {
        id: 5,
        title: "Mobile App Development",
        instructor: "Alex Kim",
        duration: "14 weeks",
        level: "Advanced",
        icon: "📲",
        description: "Build native mobile applications for iOS and Android. Learn React Native and create cross-platform apps.",
        lessonsCount: 9,
        lessons: [
            { number: 1, title: "Mobile Dev Introduction", duration: "45 min" },
            { number: 2, title: "React Native Setup", duration: "50 min" },
            { number: 3, title: "Components & Props", duration: "75 min" },
            { number: 4, title: "State Management", duration: "80 min" },
            { number: 5, title: "Navigation", duration: "70 min" },
            { number: 6, title: "API Integration", duration: "85 min" },
            { number: 7, title: "Native Features", duration: "90 min" },
            { number: 8, title: "Testing & Debugging", duration: "75 min" },
            { number: 9, title: "App Deployment", duration: "100 min" }
        ],
        completed: false,
        progress: 0
    },
    {
        id: 6,
        title: "Cloud Computing with AWS",
        instructor: "Tonia Innocent",
        duration: "10 weeks",
        level: "Intermediate",
        icon: "☁️",
        description: "Learn cloud computing concepts and Amazon Web Services. Deploy scalable applications and manage cloud infrastructure.",
        lessonsCount: 8,
        lessons: [
            { number: 1, title: "Cloud Computing Basics", duration: "50 min" },
            { number: 2, title: "AWS Core Services", duration: "70 min" },
            { number: 3, title: "EC2 & Storage", duration: "80 min" },
            { number: 4, title: "Networking & Security", duration: "75 min" },
            { number: 5, title: "Database Services", duration: "70 min" },
            { number: 6, title: "Serverless Computing", duration: "85 min" },
            { number: 7, title: "DevOps Practices", duration: "90 min" },
            { number: 8, title: "Certification Prep", duration: "100 min" }
        ],
        completed: false,
        progress: 0
    }
];

// State management
let currentCourseId = null;

// DOM Elements
const coursesGrid = document.getElementById('coursesGrid');
const homePage = document.getElementById('homePage');
const courseDetailPage = document.getElementById('courseDetailPage');
const backBtn = document.getElementById('backBtn');
const completeCourseBtn = document.getElementById('completeCourseBtn');
const successModal = document.getElementById('successModal');
const closeModalBtn = document.getElementById('closeModalBtn');

// Initialize app
function init() {
    renderCourses();
    setupEventListeners();
    loadProgress();
}

// Load progress from localStorage
function loadProgress() {
    const savedProgress = localStorage.getItem('coursesProgress');
    if (savedProgress) {
        const progressData = JSON.parse(savedProgress);
        coursesData.forEach(course => {
            const saved = progressData.find(p => p.id === course.id);
            if (saved) {
                course.completed = saved.completed;
                course.progress = saved.progress;
            }
        });
    }
}

// Save progress to localStorage
function saveProgress() {
    const progressData = coursesData.map(course => ({
        id: course.id,
        completed: course.completed,
        progress: course.progress
    }));
    localStorage.setItem('coursesProgress', JSON.stringify(progressData));
}

// Render all courses
function renderCourses() {
    coursesGrid.innerHTML = '';
    coursesData.forEach((course, index) => {
        const courseCard = createCourseCard(course, index);
        coursesGrid.appendChild(courseCard);
    });
}

// Create course card element
function createCourseCard(course, index) {
    const card = document.createElement('div');
    card.className = 'course-card';
    card.style.animationDelay = `${index * 0.1}s`;
    
    const statusClass = course.completed ? 'status-completed' : 'status-not-started';
    const statusText = course.completed ? '✓ Completed' : 'Not Started';
    
    card.innerHTML = `
        <div class="course-icon">${course.icon}</div>
        <h3>${course.title}</h3>
        <p class="course-instructor">
            <i class="fas fa-user"></i> ${course.instructor}
        </p>
        <div class="course-info">
            <span><i class="fas fa-clock"></i> ${course.duration}</span>
            <span><i class="fas fa-signal"></i> ${course.level}</span>
        </div>
        <p>${course.description.substring(0, 100)}...</p>
        <span class="course-status ${statusClass}">${statusText}</span>
    `;
    
    card.addEventListener('click', () => showCourseDetail(course.id));
    
    return card;
}

// Show course detail page
function showCourseDetail(courseId) {
    currentCourseId = courseId;
    const course = coursesData.find(c => c.id === courseId);
    
    if (!course) return;
    
    // Update course detail content
    document.getElementById('courseIcon').textContent = course.icon;
    document.getElementById('courseTitle').textContent = course.title;
    document.getElementById('courseInstructor').textContent = `By ${course.instructor}`;
    document.getElementById('courseDuration').textContent = course.duration;
    document.getElementById('courseLessonsCount').textContent = course.lessonsCount;
    document.getElementById('courseLevel').textContent = course.level;
    document.getElementById('courseDescription').textContent = course.description;
    
    // Update progress
    updateProgressBar(course.progress);
    
    // Render lessons
    renderLessons(course.lessons);
    
    // Update complete button
    updateCompleteButton(course.completed);
    
    // Switch pages
    homePage.classList.remove('active');
    courseDetailPage.classList.add('active');
    window.scrollTo(0, 0);
}

// Update progress bar
function updateProgressBar(progress) {
    const progressFill = document.getElementById('progressFill');
    const progressText = document.getElementById('progressText');
    
    progressFill.style.width = `${progress}%`;
    progressText.textContent = `${progress}%`;
}

// Render lessons
function renderLessons(lessons) {
    const lessonsList = document.getElementById('lessonsList');
    lessonsList.innerHTML = '';
    
    lessons.forEach(lesson => {
        const lessonItem = document.createElement('div');
        lessonItem.className = 'lesson-item';
        
        lessonItem.innerHTML = `
            <div class="lesson-info">
                <div class="lesson-number">${lesson.number}</div>
                <div class="lesson-details">
                    <h4>${lesson.title}</h4>
                    <p>Learn the essentials and build practical skills</p>
                </div>
            </div>
            <div class="lesson-duration">
                <i class="fas fa-clock"></i> ${lesson.duration}
            </div>
        `;
        
        lessonsList.appendChild(lessonItem);
    });
}

// Update complete button
function updateCompleteButton(isCompleted) {
    if (isCompleted) {
        completeCourseBtn.innerHTML = '<i class="fas fa-check-circle"></i> Course Completed';
        completeCourseBtn.classList.add('completed');
        completeCourseBtn.disabled = true;
    } else {
        completeCourseBtn.innerHTML = '<i class="fas fa-check-circle"></i> Mark Course as Completed';
        completeCourseBtn.classList.remove('completed');
        completeCourseBtn.disabled = false;
    }
}

// Go back to home page
function goBackToHome() {
    courseDetailPage.classList.remove('active');
    homePage.classList.add('active');
    window.scrollTo(0, 0);
}

// Complete course
function completeCourse() {
    const course = coursesData.find(c => c.id === currentCourseId);
    
    if (!course || course.completed) return;
    
    course.completed = true;
    course.progress = 100;
    
    // Save progress
    saveProgress();
    
    // Update UI
    updateProgressBar(100);
    updateCompleteButton(true);
    
    // Show success modal
    showSuccessModal();
    
    // Update course card on home page
    renderCourses();
}

// Show success modal
function showSuccessModal() {
    successModal.classList.add('active');
}

// Close success modal
function closeSuccessModal() {
    successModal.classList.remove('active');
}

// Setup event listeners
function setupEventListeners() {
    backBtn.addEventListener('click', goBackToHome);
    completeCourseBtn.addEventListener('click', completeCourse);
    closeModalBtn.addEventListener('click', closeSuccessModal);
    
    // Close modal when clicking outside
    successModal.addEventListener('click', (e) => {
        if (e.target === successModal) {
            closeSuccessModal();
        }
    });
}

// Initialize app when DOM is loaded
document.addEventListener('DOMContentLoaded', init);