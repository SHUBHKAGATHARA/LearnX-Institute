const express = require('express');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

// Set view engine
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

// Middleware for static files
app.use(express.static(path.join(__dirname, 'public')));
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

// Routes
app.get('/', (req, res) => {
    res.render('index', {
        title: 'Home - BrightPath Career Institute',
        page: 'home',
        metaDescription: 'BrightPath Career Institute - Building Strong Foundations for a Brighter Future. Expert coaching for JEE, NEET, and competitive exams.',
        metaKeywords: 'coaching institute, JEE coaching, NEET coaching, competitive exams, education'
    });
});

app.get('/courses', (req, res) => {
    res.render('courses', {
        title: 'Courses - BrightPath Career Institute',
        page: 'courses',
        metaDescription: 'Explore our comprehensive courses - JEE/NEET Foundation, Science Coaching, Commerce, and Competitive Exams preparation.',
        metaKeywords: 'courses, JEE foundation, NEET coaching, science coaching, commerce coaching'
    });
});

app.get('/about', (req, res) => {
    res.render('about', {
        title: 'About Us - BrightPath Career Institute',
        page: 'about',
        metaDescription: 'Learn about BrightPath Career Institute - Our mission, vision, and commitment to educational excellence since 2015.',
        metaKeywords: 'about us, educational institute, mission, vision, coaching center'
    });
});

app.get('/faculty', (req, res) => {
    res.render('faculty', {
        title: 'Faculty - BrightPath Career Institute',
        page: 'faculty',
        metaDescription: 'Meet our experienced and qualified faculty members dedicated to student success and academic excellence.',
        metaKeywords: 'faculty, teachers, experienced educators, subject experts'
    });
});

app.get('/gallery', (req, res) => {
    res.render('gallery', {
        title: 'Gallery - BrightPath Career Institute',
        page: 'gallery',
        metaDescription: 'View our gallery showcasing classroom activities, seminars, student achievements, and institute events.',
        metaKeywords: 'gallery, photos, classroom, events, achievements, seminars'
    });
});

app.get('/contact', (req, res) => {
    res.render('contact', {
        title: 'Contact Us - BrightPath Career Institute',
        page: 'contact',
        metaDescription: 'Get in touch with BrightPath Career Institute for admissions, course details, and more information.',
        metaKeywords: 'contact us, admission, enquiry, address, phone number'
    });
});

// Handle form submissions (for demo purposes)
app.post('/contact', (req, res) => {
    // In a real application, you would process the form data here
    console.log('Contact form submission:', req.body);
    res.json({ success: true, message: 'Thank you for your enquiry! We will contact you soon.' });
});

// 404 handler
app.use((req, res) => {
    res.status(404).render('404', {
        title: '404 - Page Not Found',
        page: '404',
        metaDescription: 'Page not found - BrightPath Career Institute',
        metaKeywords: '404, page not found'
    });
});

// Start server
app.listen(PORT, () => {
    console.log(`BrightPath Career Institute website is running on http://localhost:${PORT}`);
    console.log(`Environment: ${process.env.NODE_ENV || 'development'}`);
});