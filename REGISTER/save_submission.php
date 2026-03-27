<?php
header('Content-Type: application/json');

// Get POST data
$data = json_decode(file_get_contents('php://input'), true);

if (!$data) {
    echo json_encode(['status' => 'error', 'message' => 'No data received']);
    exit;
}

// Create submissions directory if it doesn't exist
$submissionsDir = __DIR__ . '/submissions';
if (!is_dir($submissionsDir)) {
    mkdir($submissionsDir, 0755, true);
}

// Get existing submissions
$submissionsFile = $submissionsDir . '/submissions.json';
$submissions = [];

if (file_exists($submissionsFile)) {
    $existing = file_get_contents($submissionsFile);
    $submissions = json_decode($existing, true) ?? [];
}

// Add new submission
$submissions[] = $data;

// Save to file with pretty print
$jsonData = json_encode($submissions, JSON_PRETTY_PRINT | JSON_UNESCAPED_SLASHES);
file_put_contents($submissionsFile, $jsonData);

// Also create individual submission file with timestamp
$timestamp = date('Y-m-d_H-i-s');
$userName = preg_replace('/[^a-zA-Z0-9_-]/', '_', $data['fullName']);
$individualFile = $submissionsDir . '/' . $timestamp . '_' . $userName . '.json';
file_put_contents($individualFile, json_encode($data, JSON_PRETTY_PRINT | JSON_UNESCAPED_SLASHES));

echo json_encode([
    'status' => 'success',
    'message' => 'Submission saved successfully',
    'totalSubmissions' => count($submissions)
]);
?>
