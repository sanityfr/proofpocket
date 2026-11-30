<?php

use App\Http\Controllers\AuthController;
use Illuminate\Support\Facades\Route;

Route::controller(AuthController::class)->group(function () {
    Route::get('/login', 'showLogin')->name('login.show');
    Route::get('/register', 'showRegister')->name('register.show');
    Route::get('/forgot-password', 'showForgotPassword')->name('forgotPassword.show');
});
