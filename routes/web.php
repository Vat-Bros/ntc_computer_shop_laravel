<?php

use App\Http\Controllers\InsertController;
use App\Http\Controllers\StorefrontController;
use Illuminate\Support\Facades\Route;

Route::get('/', StorefrontController::class);
Route::post('/', [InsertController::class, 'store']);
