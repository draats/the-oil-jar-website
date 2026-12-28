<?php
/**
 * The Oil Jar — Contact & Workshop Enquiry Handler
 * Designed for Domains.co.za cPanel hosting (PHP mail).
 *
 * Optional private override:
 * Place `config.private.php` next to this file on the server (never commit it to Git)
 * returning ['recipient' => '...', 'from' => '...'].
 */

header('Content-Type: application/json; charset=UTF-8');

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    echo json_encode(['ok' => false, 'message' => 'Method not allowed.']);
    exit;
}

$defaults = [
    'recipient' => 'info@theoiljar.co.za',
    'from'      => 'no-reply@theoiljar.co.za',
];

$privateConfigPath = __DIR__ . '/config.private.php';
$config = file_exists($privateConfigPath)
    ? array_merge($defaults, (array) require $privateConfigPath)
    : $defaults;

// Basic honeypot anti-spam check
if (!empty($_POST['website'])) {
    echo json_encode(['ok' => true, 'message' => 'Thank you — your enquiry has been received.']);
    exit;
}

function clean_header_value(string $value): string {
    return trim(str_replace(["\r", "\n"], ' ', $value));
}

$rawName  = clean_header_value((string) ($_POST['name'] ?? ''));
$email    = filter_var(trim((string) ($_POST['email'] ?? '')), FILTER_VALIDATE_EMAIL);
$rawPhone = clean_header_value((string) ($_POST['phone'] ?? ''));
$rawType  = clean_header_value((string) ($_POST['enquiry_type'] ?? 'General Question'));
$rawItem  = clean_header_value((string) ($_POST['item'] ?? ''));
$message  = trim((string) ($_POST['message'] ?? ''));

if ($rawName === '' || !$email || $message === '') {
    http_response_code(400);
    echo json_encode([
        'ok' => false,
        'message' => 'Please complete your name, a valid email address, and your message.'
    ]);
    exit;
}

if (mb_strlen($message) > 5000) {
    http_response_code(400);
    echo json_encode([
        'ok' => false,
        'message' => 'Please keep your message under 5,000 characters.'
    ]);
    exit;
}

$subject = "[The Oil Jar Website] {$rawType}" . ($rawItem !== '' ? ": {$rawItem}" : '');

$bodyLines = [
    "New enquiry from theoiljar.co.za",
    "----------------------------------------",
    "Name: {$rawName}",
    "Email: {$email}",
    "Phone / WhatsApp: " . ($rawPhone !== '' ? $rawPhone : 'Not provided'),
    "Enquiry Type: {$rawType}",
];

if ($rawItem !== '') {
    $bodyLines[] = "Product / Workshop: {$rawItem}";
}

$bodyLines[] = "";
$bodyLines[] = "Message:";
$bodyLines[] = $message;
$bodyLines[] = "";
$bodyLines[] = "----------------------------------------";
$bodyLines[] = "Sent from The Oil Jar website contact form.";

$body = implode("\r\n", $bodyLines);

$headers = implode("\r\n", [
    "From: The Oil Jar Website <{$config['from']}>",
    "Reply-To: {$rawName} <{$email}>",
    "MIME-Version: 1.0",
    "Content-Type: text/plain; charset=UTF-8",
    "X-Mailer: PHP/" . phpversion()
]);

$sent = @mail($config['recipient'], $subject, $body, $headers);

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
