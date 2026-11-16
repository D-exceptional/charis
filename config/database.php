<?php

declare(strict_types=1);

return [

    'default' => env('DB_CONNECTION', 'mysql'),

    'mysql' => [

        'host' => env('DB_HOST') ?? 'mysql',

        'name' => env('DB_DATABASE') ?? '',

        'user' => env('DB_USERNAME') ?? '',

        'pass' => env('DB_PASSWORD') ?? '',

    ],
];