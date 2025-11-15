# BrightPath Career Institute Website

A modern, responsive educational coaching institute website built with Node.js, Express, and EJS templating engine. The website features multiple pages, interactive animations, and a professional design focused on educational excellence.

## 🌟 Features

### Pages
- **Home** - Hero section, highlights, stats, testimonials, and call-to-action
- **Courses** - Course catalog with filtering and detailed information
- **About** - Institute story, mission/vision, timeline, and features
- **Faculty** - Faculty profiles with qualifications and expertise
- **Gallery** - Image gallery with lightbox and category filtering
- **Contact** - Contact form, information, map, and FAQ section

### Design & UX
- 📱 Fully responsive design (mobile, tablet, desktop)
- 🎨 Modern, clean interface with professional educational theme
- ⚡ Smooth scroll animations using AOS.js library
- 🖼️ Interactive image gallery with lightbox functionality
- 📋 Working contact form with validation
- 🔍 Course and gallery filtering systems
- 💫 Hover effects and micro-interactions

### Technical Features
- 🚀 Node.js with Express server
- 📄 EJS templating for reusable components
- 🎯 SEO-optimized with proper meta tags
- ♿ Accessible design with ARIA labels
- 📊 Performance optimized
- 🔧 Modular CSS and JavaScript

## 🛠️ Tech Stack

- **Backend**: Node.js, Express.js
- **Templating**: EJS (Embedded JavaScript Templates)
- **Styling**: CSS3 with custom properties (CSS variables)
- **JavaScript**: Vanilla ES6+
- **Animations**: AOS (Animate On Scroll) library
- **Icons**: Font Awesome 6
- **Fonts**: Google Fonts (Poppins)

## 📦 Installation

1. **Clone or download the project**:
   ```bash
   cd BrightPath-Education-Website
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Run the development server**:
   ```bash
   npm run dev
   ```
   Or for production:
   ```bash
   npm start
   ```

4. **Open your browser**:
   Navigate to `http://localhost:3000`

## 📁 Project Structure

```
BrightPath-Education-Website/
├── public/                 # Static assets
│   ├── css/
│   │   └── styles.css     # Main stylesheet
│   ├── js/
│   │   └── main.js        # JavaScript functionality
│   └── images/            # Image assets (placeholders)
├── views/                 # EJS templates
│   ├── layout.ejs         # Main layout template
│   ├── index.ejs          # Home page
│   ├── courses.ejs        # Courses page
│   ├── about.ejs          # About page
│   ├── faculty.ejs        # Faculty page
│   ├── gallery.ejs        # Gallery page
│   ├── contact.ejs        # Contact page
│   └── 404.ejs           # Error page
├── server.js             # Express server configuration
├── package.json          # Project dependencies
└── README.md            # Project documentation
```

## ⚙️ Configuration

### Environment Variables
The application uses the following environment variables:

- `PORT` - Server port (default: 3000)
- `NODE_ENV` - Environment mode (development/production)

### Customization
1. **Colors**: Modify CSS variables in `public/css/styles.css`
2. **Content**: Update text content in EJS template files
3. **Images**: Replace placeholder images in `public/images/`
4. **Contact Info**: Update contact details in templates and server routes

## 🎨 Design System

### Color Palette
- **Primary**: #2563EB (Blue)
- **Secondary**: #F59E0B (Amber)
- **Accent**: #059669 (Emerald)
- **Dark**: #1F2937 (Gray-800)
- **Light**: #F9FAFB (Gray-50)

### Typography
- **Font Family**: Poppins (Google Fonts)
- **Weights**: 300, 400, 500, 600, 700

### Components
- Responsive navigation with mobile hamburger menu
- Card-based layouts for content sections
- Button styles with hover animations
- Form elements with validation states
- Modal lightbox for gallery images

## 📱 Responsive Breakpoints

- **Desktop**: 1200px and above
- **Tablet**: 768px - 1199px
- **Mobile**: Below 768px

## 🔧 Development

### Available Scripts
- `npm start` - Start production server
- `npm run dev` - Start development server with nodemon
- `npm test` - Run tests (placeholder)

### Adding New Pages
1. Create new EJS template in `views/`
2. Add route in `server.js`
3. Update navigation in `layout.ejs`

### Customizing Styles
The CSS is organized with:
- CSS custom properties (variables) at the top
- Component-specific styles
- Responsive media queries at the bottom

## 📞 Contact Information

**BrightPath Career Institute**
- 📧 Email: info@brightpathinstitute.com
- 📱 Phone: +91-98765 43210
- 📍 Address: Near City Center, YourCity

## 🚀 Deployment

### Local Development
1. Install dependencies: `npm install`
2. Start server: `npm run dev`
3. Visit: `http://localhost:3000`

### Production Deployment
1. Set environment variables
2. Install dependencies: `npm install --production`
3. Start server: `npm start`

### Hosting Options
- **Heroku**: Easy deployment with Git integration
- **Vercel**: Serverless deployment
- **DigitalOcean**: VPS hosting
- **AWS**: Elastic Beanstalk or EC2

## 📈 Performance Features

- **Image Optimization**: Fallback placeholders for missing images
- **Lazy Loading**: Intersection Observer for animations
- **Debounced Scrolling**: Optimized scroll event handling
- **Minimal Dependencies**: Lightweight external libraries
- **CSS Optimization**: Organized styles with minimal specificity

## ♿ Accessibility Features

- Semantic HTML structure
- ARIA labels for interactive elements
- Keyboard navigation support
- High contrast color ratios
- Alt text for images
- Focus management for modals

## 🔒 Security Considerations

- Input validation on forms
- XSS protection through proper templating
- No inline scripts or styles
- Secure headers (can be added with helmet.js)

## 📄 License

This project is licensed under the MIT License - see the project files for details.

## 🤝 Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📝 Notes

- This is a template/demo website for educational institutes
- Replace placeholder content with actual institute information
- Add real images to the `public/images/` directory
- Consider adding a CMS for content management in production
- The contact form currently shows success messages but doesn't send actual emails

---

**Built with ❤️ for educational excellence**