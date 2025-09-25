# 🏥 Quartz Clinique Partnership Website

## 📋 Project Overview

A professional medical tourism partnership website for **Quartz Clinique**, designed to connect international healthcare partners with premium Turkish medical services. The site features secure partnership applications, virtual clinic tours, and responsive design optimized for global audiences.

**Live Demo:** `quartzclinique.com/partnership`

## ✨ Key Features

### 🖼️ **Interactive Gallery System**
- **Modal Image Viewer** with responsive design
- **Timing-optimized** loading (no flickering between images)
- **Multiple Close Methods**: ESC key, background click, white close button
- **Mobile & Desktop** responsive layouts
- **Smooth animations** and professional styling

### 🏥 **360° Virtual Tour Integration** 
- **Real Quartz Clinique** virtual tour integration
- **Full-screen modal** experience
- **Mobile-responsive** iframe sizing
- **Professional presentation** with branded header

### 📧 **Secure Contact System**
- **SMTP Email Integration** with PHPMailer
- **Spam Protection** with mathematical captcha
- **Form Validation** (client & server-side)
- **Professional Email Templates** with clinic branding
- **Error Handling** and success feedback

### 📱 **Responsive Design**
- **Mobile-first** approach
- **Desktop optimization** (1200px+ screens)
- **Cross-browser compatibility**
- **Retina display** support
- **Touch-friendly** interface

### 🚀 **Performance Optimizations**
- **Smooth scroll navigation** between sections
- **Back-to-top button** with scroll detection
- **Optimized image loading**
- **CSS/JS minification ready**
- **MIME type configuration** for all servers

## 🛠️ Technical Specifications

### **Frontend Technologies**
- **HTML5** semantic markup
- **CSS3** with Flexbox & Grid
- **Vanilla JavaScript** (ES6+)
- **Responsive design** principles
- **Accessibility features** (ARIA labels, keyboard navigation)

### **Backend Technologies**
- **PHP 7.4+** server-side processing
- **PHPMailer** for secure email delivery
- **SMTP Configuration** for reliable email sending
- **Form sanitization** and validation

### **Server Compatibility**
- **Apache/Nginx** web servers
- **PHP 7.4+ support**
- **SMTP email services**
- **SSL/TLS encryption** ready
- **Cross-platform** file permissions

## 📁 File Structure

```
├── index.html              # Main website file
├── styles.css              # Complete stylesheet
├── script-fixed.js         # JavaScript functionality
├── contact.php             # Form processing
├── config.php              # Email configuration
├── .htaccess              # Server configuration
├── fix-permissions.php     # File permissions utility
├── PHPMailer/             # Email library
│   ├── PHPMailer.php
│   ├── SMTP.php
│   └── Exception.php
├── logo/                  # Branding assets
│   └── Quartz_Logo (1).png
├── img/                   # Website images
│   ├── certifications-badge-HQrDjiNV.png
│   ├── international-health-tourism-auth-cert.jpeg
│   ├── international.png
│   └── sldier-partnership.mp4
├── klinik/               # Clinic gallery
│   ├── klinik2.png
│   ├── klinik3.png
│   └── klinik4.png
└── README.md             # This documentation
```

## 🚀 Installation & Setup

### **1. Server Requirements**
- PHP 7.4 or higher
- Apache/Nginx web server
- SMTP email service access
- SSL certificate (recommended)

### **2. Quick Deployment**
```bash
# Upload files to your web directory
unzip QUARTZ-COMPLETE-FINAL.zip

# Set file permissions (Linux/Unix)
chmod 644 *.html *.css *.js *.php
chmod 755 PHPMailer/ img/ logo/ klinik/

# Or use the automated script
php fix-permissions.php
```

### **3. Email Configuration**
Edit `config.php` with your SMTP settings:
```php
$smtp_host = 'your-smtp-server.com';
$smtp_username = 'your-email@domain.com';
$smtp_password = 'your-app-password';
$smtp_port = 587; // or 465 for SSL
```

### **4. Domain Configuration**
Update the virtual tour URL in `script-fixed.js` if needed:
```javascript
iframe.src = 'https://www.quartzclinique.com/sanaltur/';
```

## 🔧 Development History & Fixes

### **Major Improvements Implemented**

#### **1. Modal System Overhaul**
- ✅ **Fixed timing issues** between image switches
- ✅ **Added white close button** for better UX
- ✅ **Improved click area detection** (full modal background)
- ✅ **Enhanced mobile responsiveness**
- ✅ **Optimized image loading** with onload events

#### **2. Virtual Tour Integration**
- ✅ **Integrated real Quartz Clinique** 360° tour
- ✅ **Professional modal design** with branded header
- ✅ **Mobile-responsive** iframe sizing
- ✅ **Smooth open/close animations**

#### **3. Navigation & UX**
- ✅ **Fixed smooth scroll conflicts** with form validation
- ✅ **Added back-to-top button** functionality
- ✅ **Improved keyboard navigation** (ESC key support)
- ✅ **Enhanced mobile menu** behavior

#### **4. Form & Email System**
- ✅ **Implemented secure SMTP** email delivery
- ✅ **Added spam protection** with mathematical captcha
- ✅ **Professional email templates** with clinic branding
- ✅ **Enhanced form validation** and error handling

#### **5. Server Compatibility**
- ✅ **Created comprehensive .htaccess** for MIME types
- ✅ **File permissions automation** script
- ✅ **Cross-server compatibility** testing
- ✅ **SSL/HTTPS optimization**

### **Performance Optimizations**
- **Reduced JavaScript conflicts** between components
- **Optimized CSS loading** and rendering
- **Improved image loading** strategies
- **Enhanced mobile performance**
- **Cross-browser compatibility** fixes

## 🔒 Security Features

- **Form input sanitization** and validation
- **CSRF protection** mechanisms
- **Secure email configuration** with encryption
- **File upload restrictions** (if implemented)
- **XSS prevention** in form processing

## 📱 Browser Support

- **Chrome** 80+ ✅
- **Firefox** 75+ ✅
- **Safari** 13+ ✅
- **Edge** 80+ ✅
- **Mobile browsers** (iOS Safari, Chrome Mobile) ✅

## 🤝 GitHub Integration

You can absolutely push this project to your GitHub repository! Here's how:

### **Using Replit Git Pane:**
1. Open **Tools** → **Git** in your Replit
2. **Stage** all files for commit
3. **Commit** with a descriptive message
4. **Push** to your GitHub repository

### **Using Shell Commands:**
```bash
git init
git add .
git commit -m "🏥 Complete Quartz Clinique Partnership Website"
git remote add origin https://github.com/yourusername/your-repo.git
git branch -M main
git push -u origin main
```

## 📧 Support & Contact

For technical support or customization requests:
- **Project**: Quartz Clinique Partnership Portal
- **Status**: Production Ready ✅
- **Last Updated**: September 2025

## 📄 License

This project is proprietary to **Quartz Clinique**. All rights reserved.

---

**Built with ❤️ for Quartz Clinique Medical Tourism**