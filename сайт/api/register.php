<?php
include 'db.php';
$data = json_decode(file_get_contents("php://input"), true);
$name = $data['name'];
$email = $data['email'];
$pass = password_hash($data['password'], PASSWORD_BCRYPT);
$conn->query("INSERT INTO users (name,email,password) VALUES ('$name','$email','$pass')");
echo "Регистрация успешно завершена";
?>
