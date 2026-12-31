<?php

declare(strict_types=1);

use App\Http\Controllers\HomeController;

// -------------------------------------------------
// HOME ROUTES
// -------------------------------------------------
$router->controller(HomeController::class)
    ->group(function ($router) {
        $router->get('/', 'home')->name('home');
    });