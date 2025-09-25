# Partnership Application - Quartz Clinique

## Overview
A PHP-based medical tourism partnership website for Quartz Clinique, featuring a landing page for healthcare professionals and agencies interested in joining their partnership program.

## Recent Changes
- **2025-09-24**: Successfully cloned real project from GitHub repository (ascrer666/partnership)
- **2025-09-24**: Set up PHP 8.2 environment for the application
- **2025-09-24**: Fixed PHP strict_types BOM character issue in csrf.php
- **2025-09-24**: Added placeholder images for missing media files (logos, clinic photos, certificates)
- **2025-09-24**: Configured PHP development server to run on port 5000
- **2025-09-24**: Set up deployment configuration for autoscale deployment

## Project Architecture
- **Backend**: PHP 8.2 with built-in development server
- **Frontend**: HTML, CSS, JavaScript (vanilla)
- **Development Server**: PHP built-in server on port 5000 (configured for 0.0.0.0 to work with Replit proxy)
- **Content**: Medical tourism partnership landing page with contact forms
- **Deployment**: Configured for autoscale deployment on Replit

## Key Features
- Partnership program landing page for Quartz Clinique
- Contact form with CSRF protection
- Responsive design for medical tourism services
- Multi-language support (Turkish/English)
- Video background and clinic gallery
- International patient service information

## Development
- Run `php -S 0.0.0.0:5000` to start the development server
- The application will be available on port 5000
- CSRF token handling for secure form submissions

## File Structure
- `index.html` - Main landing page
- `contact.php` - Contact form handler
- `csrf.php` - CSRF token generator
- `styles.css` - Main stylesheet
- `script.js` - JavaScript functionality
- `logo/` - Logo images
- `img/` - General images and certificates
- `klinik/` - Clinic photos

## Deployment
- Configured for autoscale deployment
- Run command: `php -S 0.0.0.0:5000`

## User Preferences
- Turkish medical tourism company
- Professional healthcare partnership platform
- Focus on international patient services

## Notes
- Successfully imported from GitHub repository ascrer666/partnership
- Added placeholder images for missing media files
- All server configurations optimized for Replit environment
- CSRF protection implemented for contact forms

## Known Issues & Next Steps
- **Email Configuration**: Contact form currently uses PHP mail() which doesn't work on Replit. For production, configure SMTP credentials (SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS) and update sendSimpleMail() function to use PHPMailer or email API
- **Contact Form**: Frontend validation and submission works correctly, but email delivery needs SMTP/API setup
- **Rate Limiting**: Implemented and working correctly
- **Security**: CSRF protection, input sanitization, and rate limiting all functional