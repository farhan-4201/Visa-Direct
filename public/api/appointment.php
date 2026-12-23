<?php
error_reporting(0);
ini_set('display_errors', '0');
ob_start();

header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: POST, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type');
header('Content-Type: application/json; charset=utf-8');

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit;
}

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    echo json_encode(['success' => false, 'error' => 'Method not allowed.']);
    exit;
}

$rawInput = file_get_contents('php://input');
$data = json_decode($rawInput, true);

if (!$data) {
    http_response_code(400);
    echo json_encode(['success' => false, 'error' => 'Invalid JSON payload.']);
    exit;
}

$name = isset($data['name']) ? trim($data['name']) : '';
$email = isset($data['email']) ? trim($data['email']) : '';
$phone = isset($data['phone']) ? trim($data['phone']) : '';
$nationality = isset($data['nationality']) ? trim($data['nationality']) : '';
$consultationType = isset($data['consultationType']) ? trim($data['consultationType']) : 'General Consultation';
$selectedDate = isset($data['selectedDate']) ? trim($data['selectedDate']) : '';
$selectedTime = isset($data['selectedTime']) ? trim($data['selectedTime']) : '';
$visaType = isset($data['visaType']) ? trim($data['visaType']) : '';
$notes = isset($data['notes']) ? trim($data['notes']) : '';

if (empty($name) || empty($email) || empty($phone)) {
    http_response_code(422);
    echo json_encode(['success' => false, 'error' => 'Name, email, and phone are required.']);
    exit;
}

$apiKey = getenv('RESEND_API_KEY');
if ($apiKey === false || trim($apiKey) === '') {
    http_response_code(500);
    echo json_encode(['success' => false, 'error' => 'Email service is not configured.']);
    exit;
}

$officeEmail = getenv('OFFICE_EMAIL') ?: 'info@visadirectimmigration.com';
$fromEmail = getenv('FROM_EMAIL') ?: 'Visa Direct Immigration <info@visadirectimmigration.com>';

$clientConfirmationHtml = <<<HTML
<!DOCTYPE html>
<html>
<body style="font-family:sans-serif;font-size:14px;color:#0f172a;line-height:1.6;">
  <h2 style="color:#0c4c6d;">Consultation Request Received</h2>
  <p>Dear {$name},</p>
  <p>Thank you for contacting Visa Direct Immigration. We have received your consultation request and will confirm the appointment within 24 business hours.</p>
  <table style="border-collapse:collapse;width:100%;max-width:500px;margin:16px 0;">
    <tr><td style="padding:8px;border:1px solid #e2e8f0;font-weight:600;">Consultation Type</td><td style="padding:8px;border:1px solid #e2e8f0;">{$consultationType}</td></tr>
    <tr><td style="padding:8px;border:1px solid #e2e8f0;font-weight:600;">Date</td><td style="padding:8px;border:1px solid #e2e8f0;">{$selectedDate}</td></tr>
    <tr><td style="padding:8px;border:1px solid #e2e8f0;font-weight:600;">Time</td><td style="padding:8px;border:1px solid #e2e8f0;">{$selectedTime}</td></tr>
  </table>
  <p>If you need assistance, contact us at <a href="mailto:info@visadirectimmigration.com">info@visadirectimmigration.com</a> or 0333 0040117.</p>
</body>
</html>
HTML;

$officeNotificationHtml = <<<HTML
<!DOCTYPE html>
<html>
<body style="font-family:sans-serif;font-size:14px;color:#0f172a;line-height:1.6;">
  <h2 style="color:#0c4c6d;">New Appointment Request</h2>
  <table style="border-collapse:collapse;width:100%;max-width:550px;margin:16px 0;">
    <tr><td style="padding:8px;border:1px solid #e2e8f0;font-weight:600;background:#f8fafc;">Name</td><td style="padding:8px;border:1px solid #e2e8f0;">{$name}</td></tr>
    <tr><td style="padding:8px;border:1px solid #e2e8f0;font-weight:600;background:#f8fafc;">Email</td><td style="padding:8px;border:1px solid #e2e8f0;"><a href="mailto:{$email}">{$email}</a></td></tr>
    <tr><td style="padding:8px;border:1px solid #e2e8f0;font-weight:600;background:#f8fafc;">Phone</td><td style="padding:8px;border:1px solid #e2e8f0;">{$phone}</td></tr>
    <tr><td style="padding:8px;border:1px solid #e2e8f0;font-weight:600;background:#f8fafc;">Nationality</td><td style="padding:8px;border:1px solid #e2e8f0;">{$nationality}</td></tr>
    <tr><td style="padding:8px;border:1px solid #e2e8f0;font-weight:600;background:#f8fafc;">Consultation Type</td><td style="padding:8px;border:1px solid #e2e8f0;">{$consultationType}</td></tr>
    <tr><td style="padding:8px;border:1px solid #e2e8f0;font-weight:600;background:#f8fafc;">Date</td><td style="padding:8px;border:1px solid #e2e8f0;">{$selectedDate}</td></tr>
    <tr><td style="padding:8px;border:1px solid #e2e8f0;font-weight:600;background:#f8fafc;">Time</td><td style="padding:8px;border:1px solid #e2e8f0;">{$selectedTime}</td></tr>
    <tr><td style="padding:8px;border:1px solid #e2e8f0;font-weight:600;background:#f8fafc;">Visa Type</td><td style="padding:8px;border:1px solid #e2e8f0;">{$visaType}</td></tr>
    <tr><td style="padding:8px;border:1px solid #e2e8f0;font-weight:600;background:#f8fafc;">Notes</td><td style="padding:8px;border:1px solid #e2e8f0;">{$notes}</td></tr>
  </table>
</body>
</html>
HTML;

function sendViaResend($apiKey, $from, $to, $subject, $html) {
    $ch = curl_init('https://api.resend.com/emails');
    $payload = json_encode([
        'from' => $from,
        'to' => $to,
        'subject' => $subject,
        'html' => $html
    ]);

    curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
    curl_setopt($ch, CURLOPT_POST, true);
    curl_setopt($ch, CURLOPT_POSTFIELDS, $payload);
    curl_setopt($ch, CURLOPT_HTTPHEADER, [
        'Authorization: Bearer ' . $apiKey,
        'Content-Type: application/json'
    ]);
    curl_setopt($ch, CURLOPT_TIMEOUT, 8);
    curl_setopt($ch, CURLOPT_CONNECTTIMEOUT, 5);
    curl_setopt($ch, CURLOPT_SSL_VERIFYPEER, false);

    $response = curl_exec($ch);
    $httpCode = curl_getinfo($ch, CURLINFO_HTTP_CODE);
    curl_close($ch);

    return ($httpCode >= 200 && $httpCode < 300);
}

// 0. Always log incoming inquiry locally so NO LEADS are ever lost
$logEntry = date('Y-m-d H:i:s') . " | Name: {$name} | Email: {$email} | Phone: {$phone} | Type: {$consultationType} | Date: {$selectedDate} {$selectedTime} | Notes: {$notes}\n";
@file_put_contents(__DIR__ . '/inquiries.log', $logEntry, FILE_APPEND);

// 1. Try sending via Resend API
$sentOffice = sendViaResend($apiKey, $fromEmail, $officeEmail, "New Appointment Request: {$name} — {$consultationType}", $officeNotificationHtml);
$sentClient = sendViaResend($apiKey, $fromEmail, $email, "Your Consultation Request — Visa Direct Immigration", $clientConfirmationHtml);

// 2. Fallback to PHP native mail() if Resend is restricted or domain not verified
if (!$sentOffice && function_exists('mail')) {
    $headers  = "MIME-Version: 1.0\r\n";
    $headers .= "Content-Type: text/html; charset=UTF-8\r\n";
    $headers .= "From: info@visadirectimmigration.com\r\n";
    $headers .= "Reply-To: {$email}\r\n";
    $headers .= "X-Mailer: PHP/" . phpversion() . "\r\n";
    
    // Send to office
    @mail($officeEmail, "New Appointment Request: {$name} — {$consultationType}", $officeNotificationHtml, $headers);
    // Send confirmation to client
    @mail($email, "Your Consultation Request — Visa Direct Immigration", $clientConfirmationHtml, $headers);
}

ob_clean();
echo json_encode([
    'success' => true,
    'message' => 'Appointment request submitted successfully.'
]);
exit;
