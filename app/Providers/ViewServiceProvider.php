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
        $this->container()
            ->singleton(
                View::class
            );
    }
    
    public function boot(): void
    {
        $view = $this->container()
            ->get(View::class);

        $session = $this->container()
            ->get(SessionInterface::class);

        $cache = $this->container()
            ->get(CacheInterface::class);

        // CSRF Token
        $csrfToken = $session->token();

        // -----------------------------------------
        // SHARE VIEW DATA GLOBALLY ACROSS APP
        // ----------------------------------------
        $appData = $this->config()
            ->get('app');

        // Global Shared Data
        $view->share('appName', $appData['name']);
        $view->share('appUrl', $appData['url']);
        $view->share('csrfToken', $csrfToken);
        // Additional shared data can be added here as needed
    }
}