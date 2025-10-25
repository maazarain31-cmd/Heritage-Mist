<?php
// db_connect.php
// DB connection + session_start()
// Edit $dbHost, $dbUser, $dbPass if your XAMPP/MySQL uses different credentials.

$dbHost = '127.0.0.1';
$dbName = 'perfume_store';
$dbUser = 'root';      // default XAMPP MySQL user
$dbPass = '';          // default XAMPP MySQL password is empty

// Set error reporting for development (disable in production)
ini_set('display_errors', 1);
error_reporting(E_ALL);

// Start session for login persistence
if (session_status() === PHP_SESSION_NONE) {
    session_start();
}

// Create connection (mysqli)
$conn = new mysqli($dbHost, $dbUser, $dbPass, $dbName);
if ($conn->connect_error) {
    http_response_code(500);
    echo json_encode(["status" => "error", "message" => "DB connect failed: " . $conn->connect_error]);
    exit;
}

// Set JSON response header by default for API endpoints
header('Content-Type: application/json; charset=utf-8');

// Allow CORS for local dev (adjust origin in production)
if (!headers_sent()) {
    header("Access-Control-Allow-Origin: http://localhost:3000"); // change to your frontend origin
    header("Access-Control-Allow-Credentials: true");
    header("Access-Control-Allow-Methods: GET, POST, OPTIONS");
    header("Access-Control-Allow-Headers: Content-Type");
}
?>