<?php 
 include_once dirname(__DIR__, 2) . '/includes/errors/data.php'; 
?>

<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Charis | <?= $status ?> — Forbidden</title>
  <link rel="stylesheet" href="/assets/css/error.css">
  <!-- Include import map file -->
  <?php include_once dirname(__DIR__, 2) . '/includes/importmap.php' ?>
</head>
<body>
  <?php 
    include_once dirname(__DIR__, 2) . '/includes/errors/code.php'; 
  ?>

  <main class="error">
    <?php 
      include_once dirname(__DIR__, 2) . '/includes/errors/code.php'; 
    ?>

    <h2>You don't have permission to access this resource.</h2>
    <?php if ($debug && !empty($exception)): ?>
      <p class="sub"><?= htmlspecialchars(is_string($exception) ? $exception : $exception->getMessage()) ?></p>
      <?php else: ?>
        <p class="sub">You're logged in, but your account isn't allowed to access this resource.</p>
    <?php endif; ?>

    <?php 
      include_once dirname(__DIR__, 2) . '/includes/errors/trace.php'; 
    ?>

    <p class="hint">Developer? A policy or <code>middleware</code> check denied this request.</p>
  </main>

  <?php 
    include_once dirname(__DIR__, 2) . '/includes/errors/footer.php'; 
  ?>

  <script type="module" src="/assets/js/shared/error/error.js"></script>
</body>
</html>