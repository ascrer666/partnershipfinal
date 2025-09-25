<?php
// SMTP Configuration for Quartz Clinique Partnership Website
// This file contains your email server settings

// For security, this file should NOT be accessible from web
// Consider moving it outside public_html or use .htaccess protection

return [
    // SMTP Server Settings
    'smtp_host'       => 'ms7.guzel.net.tr',
    'smtp_port'       => 465,
    'smtp_username'   => 'info@quartz.com.tr',
    'smtp_password'   => 'JSU*BEC74yDrEN', // Replace with your actual password
    'smtp_encryption' => 'ssl', // ssl or tls
    
    // Email Settings
    'from_email'      => 'info@quartz.com.tr',
    'from_name'       => 'Quartz Clinique - Partnership Program',
    'reply_to'        => 'info@quartz.com.tr',
    
    // Contact Form Settings
    'contact_email'   => 'info@quartz.com.tr', // Where contact form emails go
    'bcc_email'       => '', // Optional BCC email
    
    // Debug Settings
    'debug_mode'      => false, // Set to false in production
    'log_errors'      => true,
];
?>