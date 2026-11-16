<?php

declare(strict_types=1);


return [

    /*
    |--------------------------------------------------------------------------
    | Route Collections
    |--------------------------------------------------------------------------
    |
    | These files will be loaded during application bootstrapping and
    | when generating the route cache.
    | You can add more entries to the collections, 
    | with each corresponding to a file in the `routes/` folder
    |
    */

    'collections' => [

        'api',
        
        'web',

    ],

    'cache'          => true,

    'case_sensitive' => false,

    'trailing_slash' => false,

];