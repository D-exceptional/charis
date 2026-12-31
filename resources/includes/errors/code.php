<p class="badge">Error <?= $status ?></p>

<h1 class="code">
    <?php foreach ($digits as $i => $digit): ?>
        <?php if ($i === 1): ?>
            <span class="gradient"><?= $digit ?></span>
            <?php else: ?>
                <?= $digit ?>
        <?php endif; ?>
    <?php endforeach; ?>
</h1>