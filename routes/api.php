<?php

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;

/*
|--------------------------------------------------------------------------
| API Routes
|--------------------------------------------------------------------------
|
| Here is where you can register API routes for your application. These
| routes are loaded by the RouteServiceProvider within a group which
| is assigned the "api" middleware group. Enjoy building your API!
|
*/

Route::middleware('auth:sanctum')->get('/user', function (Request $request) {
    return $request->user();
});

Route::post('/products', \App\Http\Controllers\API\Product\IndexController::class);
Route::get('/products/filters', \App\Http\Controllers\API\FilterListController::class);
Route::middleware('web')->post('/wishlist', [\App\Http\Controllers\API\WishlistController::class, 'store']);
Route::middleware('web')->delete('/wishlist/{id}', [\App\Http\Controllers\API\WishlistController::class, 'destroy']);
Route::middleware(['web','auth','admin'])->get('/admin-orders', [\App\Http\Controllers\API\OrderController::class, 'index']);
// Breadcrumbs API: admin-only (removed public read for security)
Route::middleware(['web','auth','admin'])->get('/breadcrumbs', [\App\Http\Controllers\Admin\MainApiController::class, 'getBreadcrumbs']);
Route::middleware(['web','auth','admin'])->post('/breadcrumbs', [\App\Http\Controllers\Admin\MainApiController::class, 'storeBreadcrumb']);