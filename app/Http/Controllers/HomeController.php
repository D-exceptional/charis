<?php

declare(strict_types=1);

namespace App\Http\Controllers;

use App\Http\Request;
use App\Http\Response;

class HomeController extends Controller
{
    public function __construct(
        protected Response $response,
    ) {}

    public function home(Request $request): Response
    {
        return $this->response->view('home');
    }
}
