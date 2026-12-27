<?php
/**
 * The Oil Jar — Contact & Workshop Enquiry Handler
 * Designed for domains.co.za cPanel hosting (PHP mail).
 *
 * Setup:
 * 1. Create info@theoiljar.co.za in cPanel -> Email Accounts.
 * 2. Update $recipient below if you want enquiries delivered to a different address.
 */

header('Content-Type: application/json; charset=UTF-8');

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    echo json_encode(['ok' => false, 'message' => 'Method not allowed.']);
    exit;
}

// Recipient inbox (update once your domains.co.za mailbox is live)
$recipient = 'info@theoiljar.co.za';
$fromAddress = 'no-reply@theoiljar.co.za';

// Basic honeypot anti-spam check
if (!empty($_POST['website'])) {
    echo json_encode(['ok' => true, 'message' => 'Thank you — your enquiry has been received.']);
    exit;
}

function clean_input($value) {
    $value = trim((string) $value);
    $value = str_replace(["\r", "\n"], ' ', $value);
    return htmlspecialchars($value, ENT_QUOTES, 'UTF-8');
}

$name    = clean_input($_POST['name'] ?? '');
$email   = filter_var(trim($_POST['email'] ?? ''), FILTER_VALIDATE_EMAIL);
$phone   = clean_input($_POST['phone'] ?? '');
$type    = clean_input($_POST['enquiry_type'] ?? 'General Question');
$item    = clean_input($_POST['item'] ?? '');
$message = trim((string) ($_POST['message'] ?? ''));

if ($name === '' || !$email || $message === '') {
    http_response_code(400);
    echo json_encode([
        'ok' => false,
        'message' => 'Please complete your name, a valid email address, and your message.'
    ]);
    exit;
}

$subject = "[The Oil Jar Website] {$type}" . ($item !== '' ? " — {$item}" : '');

$bodyLines = [
    "New enquiry from theoiljar.co.za",
    "----------------------------------------",
    "Name: {$name}",
    "Email: {$email}",
    "Phone / WhatsApp: " . ($phone !== '' ? $phone : 'Not provided'),
    "Enquiry Type: {$type}",
];

if ($item !== '') {
    $bodyLines[] = "Product / Workshop: {$item}";
}

$bodyLines[] = "";
$bodyLines[] = "Message:";
$bodyLines[] = $message;
$bodyLines[] = "";
$bodyLines[] = "----------------------------------------";
$bodyLines[] = "Sent from The Oil Jar website contact form.";

$body = implode("\r\n", $bodyLines);

$headers = implode("\r\n", [
    "From: The Oil Jar Website <{$fromAddress}>",
    "Reply-To: {$name} <{$email}>",
    "MIME-Version: 1.0",
    "Content-Type: text/plain; charset=UTF-8",
    "X-Mailer: PHP/" . phpversion()
]);

$sent = @mail($recipient, $subject, $body, $headers);

if ($sent) {
    echo json_encode([
        'ok' => true,
        'message' => 'Thank you! Your message has been sent to Nicolette at The Oil Jar. We will be in touch soon.'
    ]);
} else {
    http_response_code(500);
    echo json_encode([
        'ok' => false,
        'message' => 'Sorry, your message could not be sent automatically right now. Please reach Nicolette directly on WhatsApp: 082 573 2527.'
    ]);
}
