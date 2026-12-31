<?php
  /*
  $status  = $status  ?? 500;
  $message = $message ?? 'Something went wrong.';
  $method  = $method  ?? ($_SERVER['REQUEST_METHOD'] ?? 'GET');
  $path    = $path    ?? parse_url($_SERVER['REQUEST_URI'] ?? '/', PHP_URL_PATH);
  $debug   = $debug   ?? false;

  $digits = str_split((string) $status);

  $titles = [
      401 => 'Unauthorized',
      403 => 'Forbidden',
      404 => 'Page Not Found',
      405 => 'Method Not Allowed',
      419 => 'Page Expired',
      422 => 'Validation Failed',
      429 => 'Too Many Requests',
      500 => 'Server Error',
  ];

  $title = $titles[$status] ?? 'Error';
  */

  include_once dirname(__DIR__, 2) . '/includes/errors/data.php';
?>

<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Charis | <?= $status ?> — <?= htmlspecialchars($title) ?></title>
  <link rel="stylesheet" href="/assets/css/error.css">
  <?php include_once dirname(__DIR__, 2) . '/includes/importmap.php'; ?>
</head>
<body>
  <?php 
    include_once dirname(__DIR__, 2) . '/includes/errors/code.php'; 
  ?>

  <main class="error">
    <?php 
      include_once dirname(__DIR__, 2) . '/includes/errors/code.php'; 
    ?>

    <h2><?= htmlspecialchars($message) ?></h2>

    <?php if ($debug && !empty($exception)): ?>
      <p class="sub"><?= htmlspecialchars(is_string($exception) ? $exception : $exception->getMessage()) ?></p>
    <?php endif; ?>

    <?php 
      include_once dirname(__DIR__, 2) . '/includes/errors/trace.php'; 
    ?>

    <?php if ($debug && !empty($exception) && $exception instanceof Throwable): ?>
      <p class="hint">
        <?= htmlspecialchars(get_class($exception)) ?> in
        <code><?= htmlspecialchars($exception->getFile()) ?>:<?= $exception->getLine() ?></code>
      </p>
    <?php endif; ?>
  </main>

  <?php 
    include_once dirname(__DIR__, 2) . '/includes/errors/footer.php'; 
  ?>

  <script type="module" src="/assets/js/shared/error/error.js"></script>
</body>
</html>