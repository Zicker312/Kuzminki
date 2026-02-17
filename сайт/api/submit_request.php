<?php
include 'db.php';
$data = json_decode(file_get_contents("php://input"), true);
$name = $data['name'];
$email = $data['email'];
$message = $data['message'];
$conn->query("INSERT INTO requests (name,email,message) VALUES ('$name','$email','$message')");
echo "Заявка отправлена!";
?>
