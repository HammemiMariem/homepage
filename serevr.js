// server.js

const express = require('express');
const path = require('path');
const checkWorkingHours = require('./middleware/workingHours');

const app = express();
const PORT = 3000;

// Serve static files (like styles.css) from the 'public' directory
app.use(express.static(path.join(__dirname, 'public')));

// Apply the custom middleware to ALL routes
app.use(checkWorkingHours);

// Helper function for page HTML structure
const createPage = (title, content) => `
    <!DOCTYPE html>
    <html lang="en">
    <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>${title}</title>
        <link rel="stylesheet" href="/styles.css">
    </head>
    <body>
        <nav>
            <a href="/" class="${title === 'Home Page' ? 'active' : ''}">Home</a>
            <a href="/services" class="${title === 'Our Services' ? 'active' : ''}">Our Services</a>
            <a href="/contact" class="${title === 'Contact Us' ? 'active' : ''}">Contact Us</a>
        </nav>
        <div class="container">
            ${content}
        </div>
    </body>
    </html>
`;


// --- ROUTES ---

// Home Page
app.get('/', (req, res) => {
    const content = `
        <h1>Welcome to Our Express App!</h1>
        <p>This is the main entry point, protected by our working hours middleware.</p>
        <img src="https://placehold.co/600x200/4F46E5/FFFFFF?text=HOME+BANNER" alt="Home Banner" />
    `;
    res.send(createPage('Home Page', content));
});

// Our Services Page
app.get('/services', (req, res) => {
    const content = `
        <h1>Our Services</h1>
        <div class="service-list">
            <div class="service-item">Web Development</div>
            <div class="service-item">Database Management</div>
            <div class="service-item">Cloud Solutions</div>
        </div>
        <p>We offer cutting-edge solutions to meet your business needs, but only during 9 to 5!</p>
    `;
    res.send(createPage('Our Services', content));
});

// Contact Us Page
app.get('/contact', (req, res) => {
    const content = `
        <h1>Contact Us</h1>
        <p>You can reach us via phone or email during our working hours.</p>
        <form class="contact-form">
            <input type="text" placeholder="Your Name" required>
            <input type="email" placeholder="Your Email" required>
            <textarea placeholder="Your Message"></textarea>
            <button type="submit">Send Message</button>
        </form>
    `;
    res.send(createPage('Contact Us', content));
});


// Start the server
app.listen(PORT, () => {
    console.log(`Server listening on port ${PORT}. Access it at http://localhost:${PORT}`);
});
