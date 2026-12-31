<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Charis — Build gracefully</title>
  <meta name="description" content="Charis is a lightweight, modern PHP framework for building fast, elegant web applications.">
  <link rel="stylesheet" href="/assets/css/home.css">
  <!-- Include import map file -->
  <?php include_once dirname(__DIR__) . '/includes/importmap.php' ?>
</head>
<body>

  <header class="nav">
    <a href="/" class="logo">
      <span class="logo-mark">C</span>
      Charis
    </a>
    <nav class="nav-links">
      <a href="#features">Features</a>
      <a href="#code">Code</a>
      <a href="#docs">Docs</a>
      <a href="https://github.com" target="_blank" rel="noopener">GitHub</a>
    </nav>
    <a href="#get-started" class="btn btn-small">Get Started</a>
  </header>

  <main>
    <section class="hero">
      <p class="badge">v1.0 is here</p>
      <h1>Build web apps<br><span class="gradient">with grace.</span></h1>
      <p class="hero-sub">
        Charis is a lightweight PHP framework with modern JavaScript,
        clean routing, and zero build step. Just write code and ship.
      </p>
      <div class="hero-actions">
        <a href="#get-started" class="btn btn-primary">Start Building</a>
        <a href="#docs" class="btn btn-ghost">Read the Docs</a>
      </div>
      <div class="install">
        <code id="install-cmd">composer create-project charis/charis my-app</code>
        <button id="copy-btn" type="button">Copy</button>
      </div>
    </section>

    <section class="code-section" id="code">
      <div class="code-window">
        <div class="code-header">
          <span class="dot red"></span>
          <span class="dot yellow"></span>
          <span class="dot green"></span>
          <span class="code-title">routes/web.php</span>
        </div>
        <pre>
            <code>
                <span class="tok-kw">use</span> Charis\Http\Route;

                    Route::<span class="tok-fn">get</span>(<span class="tok-str">"/"</span>, <span class="tok-kw">fn</span> () =&gt; <span class="tok-fn">view</span>(<span class="tok-str">"home"</span>));

                    Route::<span class="tok-fn">get</span>(<span class="tok-str">"/users/{id}"</span>, [UserController::<span class="tok-kw">class</span>, <span class="tok-str">"show"</span>]);
            </code>
        </pre>
      </div>

      <div class="code-window">
        <div class="code-header">
          <span class="dot red"></span>
          <span class="dot yellow"></span>
          <span class="dot green"></span>
          <span class="code-title">public/assets/js/features/users.js</span>
        </div>
        <pre>
            <code>
                <span class="tok-kw">import</span> { api } <span class="tok-kw">from</span> <span class="tok-str">"@core/api.js"</span>;

                <span class="tok-kw">const</span> response = <span class="tok-kw">await</span> api.<span class="tok-fn">get</span>(<span class="tok-str">"/users"</span>);

                <span class="tok-kw">if</span> (response.<span class="tok-fn">isSuccessful</span>()) { console.<span class="tok-fn">log</span>(response.data); }
            </code>
        </pre>
      </div>
    </section>

    <section class="features" id="features">
      <h2>Everything you need, nothing you don't</h2>
      <div class="grid">
        <article class="card">
          <div class="card-icon">⚡</div>
          <h3>Fast by default</h3>
          <p>No build step, no bundler config. Native ES modules and import maps, straight in the browser.</p>
        </article>
        <article class="card">
          <div class="card-icon">🧭</div>
          <h3>Clean routing</h3>
          <p>Expressive routes, middleware, and controllers that read like the code you meant to write.</p>
        </article>
        <article class="card">
          <div class="card-icon">🛡️</div>
          <h3>Secure out of the box</h3>
          <p>CSRF protection, validation, and safe defaults baked in from the first request.</p>
        </article>
        <article class="card">
          <div class="card-icon">🎨</div>
          <h3>Modern frontend</h3>
          <p>A typed-feeling JavaScript core with a clean API client, downloads, uploads, and timeouts handled.</p>
        </article>
        <article class="card">
          <div class="card-icon">🗄️</div>
          <h3>Simple data layer</h3>
          <p>Query builder and models without the magic. You always know what SQL is running.</p>
        </article>
        <article class="card">
          <div class="card-icon">📦</div>
          <h3>Small footprint</h3>
          <p>Charis stays lean. Learn the whole framework in an afternoon, master it in a week.</p>
        </article>
      </div>
    </section>

    <section class="cta" id="get-started">
      <h2>Ready to build with Charis?</h2>
      <p>Create your first project in under a minute.</p>
      <a href="#code" class="btn btn-primary">Get Started</a>
    </section>
  </main>

  <footer class="footer" id="docs">
    <p><strong>Charis</strong> — build gracefully.</p>
    <p class="footer-sub">Released under the MIT License.</p>
  </footer>

  <script type="module" src="/assets/js/app.js"></script>
</body>
</html>