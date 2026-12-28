<?php

declare(strict_types=1);

namespace App\Providers;

use App\Core\View;
use App\Contracts\SessionInterface;
use App\Contracts\CacheInterface;
// Import custom shared data classes if needed

class ViewServiceProvider extends ServiceProvider
{
    public function register(): void
    {
        $app = $this->app;

        $app->singleton(View::class);
    }
    
    public function boot(): void
    {
        $app = $this->app;

        $view    = $app->get(View::class);
        $session = $app->get(SessionInterface::class);
        $cache   = $app->get(CacheInterface::class);

        // CSRF Token
        $csrfToken = $session->token();

        // -----------------------------------------
        // SHARE VIEW DATA GLOBALLY ACROSS APP
        // ----------------------------------------
        $appData = $app->config()->get('app');

        // Global Shared Data
        $view->share('appName', $appData['name']);
        $view->share('appUrl', $appData['url']);
        $view->share('csrfToken', $csrfToken);
        // Additional shared data can be added here as needed
    }
}