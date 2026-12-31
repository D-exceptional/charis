<?php

declare(strict_types=1);

use App\Facades\Route;
use App\Http\Controllers\HomeController;

// -------------------------------------------------
// HOME ROUTES
// -------------------------------------------------
Route::controller(HomeController::class)
    ->group(function () {
        Route::get('/', 'home')->name('home');
    });
