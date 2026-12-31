<?php 
 include_once dirname(__DIR__, 2) . '/includes/errors/data.php'; 
?>

<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Charis | <?= $status ?> — Unauthorized</title>
  <link rel="stylesheet" href="/assets/css/error.css">
  <!-- Include import map file -->
  <?php include_once dirname(__DIR__, 2) . '/includes/importmap.php' ?>
</head>
<body>
  <?php 
    include_once dirname(__DIR__, 2) . '/includes/errors/header.php'; 
  ?>

  <main class="error">
    <?php 
      include_once dirname(__DIR__, 2) . '/includes/errors/code.php'; 
    ?>

    <h2>You need to log in first.</h2>
    <?php if ($debug && !empty($exception)): ?>
      <p class="sub"><?= htmlspecialchars(is_string($exception) ? $exception : $exception->getMessage()) ?></p>
      <?php else: ?>
        <p class="sub">This page is protected. Your session may have expired, or you haven't signed in yet.</p>
    <?php endif; ?>

    <?php 
      include_once dirname(__DIR__, 2) . '/includes/errors/trace.php'; 
    ?>

    <p class="hint">Developer? This route is behind the <code>auth</code> middleware.</p>
  </main>

  <?php 
    include_once dirname(__DIR__, 2) . '/includes/errors/footer.php'; 
  ?>

  <script type="module" src="/assets/js/shared/error/error.js"></script>
</body>
</html>