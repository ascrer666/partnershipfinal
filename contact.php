<?php
require_once __DIR__ . '/PHPMailer/src/PHPMailer.php';
require_once __DIR__ . '/PHPMailer/src/SMTP.php';
require_once __DIR__ . '/PHPMailer/src/Exception.php';

use PHPMailer\PHPMailer\PHPMailer;
use PHPMailer\PHPMailer\Exception;

header('Content-Type: application/json; charset=utf-8');

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    echo json_encode(['success' => false, 'message' => 'Method not allowed']);
    exit;
}

// Get form data - handle both JSON and form data
$input = file_get_contents('php://input');
$jsonData = json_decode($input, true);

// Use JSON data if available, otherwise use POST data
if ($jsonData && is_array($jsonData)) {
    $data = $jsonData;
} else {
    $data = $_POST;
}

$name = isset($data['name']) ? trim($data['name']) : '';
$phone = isset($data['phone']) ? trim($data['phone']) : '';
$email = isset($data['email']) ? trim($data['email']) : '';
$service = isset($data['service']) ? trim($data['service']) : '';
$location = isset($data['location']) ? trim($data['location']) : '';
$message = isset($data['message']) ? trim($data['message']) : '';
$captcha = isset($data['captcha']) ? intval($data['captcha']) : null;

// Basic validation
if (empty($name) || empty($phone) || empty($email) || empty($service) || empty($location)) {
    echo json_encode(['success' => false, 'message' => 'Tüm zorunlu alanları doldurunuz.']);
    exit;
}

// Captcha validation - SPAM PROTECTION
if ($captcha !== 4) {
    echo json_encode(['success' => false, 'message' => 'Please solve the math problem correctly: 2 + 2 = ?']);
    exit;
}

if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
    echo json_encode(['success' => false, 'message' => 'Geçerli bir e-posta adresi giriniz.']);
    exit;
}

// Load configuration from config.php - THIS WORKS ON ALL SERVERS!
$config = require_once __DIR__ . '/config.php';

// Validate configuration
if (empty($config['smtp_password'])) {
    echo json_encode(['success' => false, 'message' => 'Mail sistemi yapılandırılmamış. Lütfen yönetici ile iletişime geçin.']);
    exit;
}

// Set encryption based on config
$encryption = ($config['smtp_encryption'] === 'ssl') ? PHPMailer::ENCRYPTION_SMTPS : PHPMailer::ENCRYPTION_STARTTLS;

// Prepare email content - HTML FORMAT FOR BETTER READABILITY
$subject = 'YENİ PARTNERSHIP BAŞVURUSU - ' . $name;

$emailBody = '
<!DOCTYPE html>
<html>
<head>
    <meta charset="UTF-8">
    <style>
        body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
        .container { max-width: 600px; margin: 0 auto; padding: 20px; }
        .header { background-color: #2c5aa0; color: white; padding: 15px; text-align: center; }
        .content { background-color: #f9f9f9; padding: 20px; }
        .field { margin-bottom: 15px; }
        .label { font-weight: bold; color: #2c5aa0; display: inline-block; width: 120px; }
        .value { margin-left: 10px; }
        .footer { background-color: #e8e8e8; padding: 10px; text-align: center; font-size: 12px; }
    </style>
</head>
<body>
    <div class="container">
        <div class="header">
            <h2>🏥 QUARTZ CLINIQUE - PARTNERSHIP BAŞVURUSU</h2>
        </div>
        <div class="content">
            <div class="field">
                <span class="label">👤 Ad Soyad:</span>
                <span class="value">' . htmlspecialchars($name) . '</span>
            </div>
            <div class="field">
                <span class="label">📞 Telefon:</span>
                <span class="value">' . htmlspecialchars($phone) . '</span>
            </div>
            <div class="field">
                <span class="label">📧 E-posta:</span>
                <span class="value">' . htmlspecialchars($email) . '</span>
            </div>
            <div class="field">
                <span class="label">🏥 Hizmet:</span>
                <span class="value">' . htmlspecialchars($service) . '</span>
            </div>
            <div class="field">
                <span class="label">🌍 Lokasyon:</span>
                <span class="value">' . htmlspecialchars($location) . '</span>
            </div>';

if (!empty($message)) {
    $emailBody .= '
            <div class="field">
                <span class="label">💬 Mesaj:</span>
                <span class="value">' . nl2br(htmlspecialchars($message)) . '</span>
            </div>';
}

$emailBody .= '
        </div>
        <div class="footer">
            📅 Başvuru Tarihi: ' . date('d.m.Y H:i:s') . '
        </div>
    </div>
</body>
</html>';

// Plain text version for email clients that don't support HTML
$emailBodyPlain = "QUARTZ CLINIQUE - PARTNERSHIP BAŞVURUSU\n\n";
$emailBodyPlain .= "Ad Soyad: " . $name . "\n";
$emailBodyPlain .= "Telefon: " . $phone . "\n";
$emailBodyPlain .= "E-posta: " . $email . "\n";
$emailBodyPlain .= "Hizmet: " . $service . "\n";
$emailBodyPlain .= "Lokasyon: " . $location . "\n";
if (!empty($message)) {
    $emailBodyPlain .= "Mesaj: " . $message . "\n";
}
$emailBodyPlain .= "\nBaşvuru Tarihi: " . date('d.m.Y H:i:s');

// Create PHPMailer instance
$mailer = new PHPMailer(true);

try {
    // SMTP configuration
    $mailer->isSMTP();
    $mailer->Host       = $config['smtp_host'];
    $mailer->Port       = $config['smtp_port'];
    $mailer->SMTPAuth   = true;
    $mailer->Username   = $config['smtp_username'];
    $mailer->Password   = $config['smtp_password'];
    $mailer->SMTPSecure = $encryption;
    $mailer->CharSet    = 'UTF-8';

    // Email settings
    $mailer->setFrom($config['from_email'], $config['from_name']);
    $mailer->addAddress('info@quartz.com.tr'); // Primary recipient
    $mailer->addReplyTo($email, $name); // Reply to customer
    
    // Optional: Add BCC if needed
    // $mailer->addBCC('contact@quartzclinique.com');

    // Enable HTML email
    $mailer->isHTML(true);
    $mailer->Subject = $subject;
    $mailer->Body    = $emailBody;
    $mailer->AltBody = $emailBodyPlain;

    // Send email
    $mailer->send();
    echo json_encode(['success' => true, 'message' => 'Randevu talebiniz başarıyla gönderildi! En kısa sürede size dönüş yapacağız.']);
    
} catch (Exception $e) {
    error_log('PHPMailer Error: ' . $mailer->ErrorInfo);
    echo json_encode(['success' => false, 'message' => 'E-posta gönderilirken bir hata oluştu. Lütfen telefon ile iletişime geçin.']);
}
?>