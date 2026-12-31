<div class="route-box">
    <span class="method"><?= htmlspecialchars($method) ?></span>
    <code id="missing-path"><?= htmlspecialchars($path) ?></code>
    <span class="status"><?= $status ?></span>
</div>

<div class="actions">
    <a href="/login" class="btn btn-primary">Log In</a>
    <button type="button" class="btn btn-ghost" id="back-btn">Go Back</button>
</div>