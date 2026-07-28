<?php
header('Content-Type: application/json; charset=utf-8');

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    echo json_encode(array('status' => 'Please use the contact form.'));
    exit;
}

$name = trim($_POST['name'] ?? '');
$email = filter_var(trim($_POST['email'] ?? ''), FILTER_VALIDATE_EMAIL);
$subjectLine = trim($_POST['subject'] ?? '');
$messageText = trim($_POST['message'] ?? '');

if ($name === '' || !$email || $subjectLine === '' || $messageText === '') {
    http_response_code(422);
    echo json_encode(array('status' => 'Please complete all fields correctly.'));
    exit;
}

$safeName = htmlspecialchars($name, ENT_QUOTES, 'UTF-8');
$safeEmail = htmlspecialchars($email, ENT_QUOTES, 'UTF-8');
$safeSubject = htmlspecialchars($subjectLine, ENT_QUOTES, 'UTF-8');
$safeMessage = nl2br(htmlspecialchars($messageText, ENT_QUOTES, 'UTF-8'));

$to = 'leojairan@gmail.com';
$subject = 'Mangat Farms Enquiry: ' . $subjectLine;
$message = "
<html>
  <body>
    <h2>Mangat Farms Contact Form</h2>
    <p><strong>Name:</strong> {$safeName}</p>
    <p><strong>Email:</strong> {$safeEmail}</p>
    <p><strong>Subject:</strong> {$safeSubject}</p>
    <p><strong>Message:</strong><br>{$safeMessage}</p>
  </body>
</html>";

$headers = "MIME-Version: 1.0\r\n";
$headers .= "Content-Type: text/html; charset=UTF-8\r\n";
$headers .= "From: Mangat Farms <noreply@mangatfarms.com>\r\n";
$headers .= "Reply-To: {$email}\r\n";

if (mail($to, $subject, $message, $headers)) {
    echo json_encode(array('status' => 'Message sent successfully.'));
} else {
    http_response_code(500);
    echo json_encode(array('status' => 'Unable to send your message right now.'));
}
?>
