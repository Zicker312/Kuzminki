<?php
include 'db.php';
session_start();
$data = json_decode(file_get_contents("php://input"), true);
$email = $data['email'];
$pass = $data['password'];
$res = $conn->query("SELECT * FROM users WHERE email='$email'");
if ($res->num_rows > 0) {
  $u = $res->fetch_assoc();
  if (password_verify($pass, $u['password'])) {
    $_SESSION['user'] = $u;
    echo "Вход успешно выполнен";
  } else echo "Неверный пароль";
} else echo "Пользователь не найден";
?>
