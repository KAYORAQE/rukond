<?php

use Illuminate\Support\Facades\Route;
use Illuminate\Support\Facades\Auth;
use Illuminate\Http\Request;
use Illuminate\Foundation\Auth\EmailVerificationRequest;
use Illuminate\Validation\Rule;
use Inertia\Inertia; 
use Illuminate\Support\Facades\Log;

// --- ИМПОРТ КОНТРОЛЛЕРОВ ---
// ... (Импорты остались без изменений)

use App\Http\Controllers\Main\IndexController as MainIndex;
use App\Http\Controllers\Auth\RegisterController;
use App\Http\Controllers\Auth\LoginController;
use App\Http\Controllers\Auth\LogoutController;
use App\Http\Controllers\Auth\PasswordResetController;

// Категории
use App\Http\Controllers\Category\IndexController as CategoryIndex;
use App\Http\Controllers\Category\CreateController as CategoryCreate;
use App\Http\Controllers\Category\StoreController as CategoryStore;
use App\Http\Controllers\Category\ShowController as CategoryShow;
use App\Http\Controllers\Category\EditController as CategoryEdit;
use App\Http\Controllers\Category\UpdateController as CategoryUpdate;
use App\Http\Controllers\Category\DeleteController as CategoryDelete;

// Рассылки (Broadcasts)
use App\Http\Controllers\Broadcast\IndexController as BroadcastIndex;
use App\Http\Controllers\Broadcast\CreateController as BroadcastCreate;
use App\Http\Controllers\Broadcast\StoreController as BroadcastStore;
use App\Http\Controllers\Broadcast\ShowController as BroadcastShow;
use App\Http\Controllers\Broadcast\EditController as BroadcastEdit;
use App\Http\Controllers\Broadcast\UpdateController as BroadcastUpdate;
use App\Http\Controllers\Broadcast\DeleteController as BroadcastDelete;
use App\Http\Controllers\Broadcast\SubscriberDeleteController as BroadcastSubscriberDelete;

// Продукты
use App\Http\Controllers\Product\IndexController as ProductIndex;
use App\Http\Controllers\Product\CreateController as ProductCreate;
use App\Http\Controllers\Product\StoreController as ProductStore;
use App\Http\Controllers\Product\ShowController as ProductShow;
use App\Http\Controllers\Product\EditController as ProductEdit;
use App\Http\Controllers\Product\UpdateController as ProductUpdate;
use App\Http\Controllers\Product\DeleteController as ProductDelete;

// Теги (Добавлен импорт для устранения ошибки Ziggy с 'admin.tag.index')
use App\Http\Controllers\Tag\IndexController as TagIndex;
use App\Http\Controllers\Tag\CreateController as TagCreate;
use App\Http\Controllers\Tag\StoreController as TagStore;
use App\Http\Controllers\Tag\ShowController as TagShow;
use App\Http\Controllers\Tag\EditController as TagEdit;
use App\Http\Controllers\Tag\UpdateController as TagUpdate;
use App\Http\Controllers\Tag\DeleteController as TagDelete;

// Промокоды
use App\Http\Controllers\Promo\IndexController as PromoIndex;
use App\Http\Controllers\Promo\CreateController as PromoCreate;
use App\Http\Controllers\Promo\StoreController as PromoStore;
use App\Http\Controllers\Promo\EditController as PromoEdit;
use App\Http\Controllers\Promo\UpdateController as PromoUpdate;
use App\Http\Controllers\Promo\DeleteController as PromoDelete;
use App\Http\Controllers\Promo\ApplyController as PromoApply;

// Пользователи (Добавлен импорт для следующего шага)
use App\Http\Controllers\User\IndexController as UserIndex;
use App\Http\Controllers\User\CreateController as UserCreate;
use App\Http\Controllers\User\StoreController as UserStore;
use App\Http\Controllers\User\ShowController as UserShow;
use App\Http\Controllers\User\EditController as UserEdit;
use App\Http\Controllers\User\UpdateController as UserUpdate;
use App\Http\Controllers\User\DeleteController as UserDelete;

// Admin main content controllers
use App\Http\Controllers\Admin\MainController as AdminMain;
use App\Http\Controllers\Admin\MainApiController as AdminMainApi;



// --- КОРНЕВОЙ МАРШРУТ ---
Route::get('/', MainIndex::class)->name('main.index');

// --- Публичная страница продуктов ---
use App\Http\Controllers\Main\ProductsController;
use App\Models\Product;
Route::get('/products', ProductsController::class)->name('products');

// Публичный маршрут показа одного продукта (Inertia -> Main/Show)
Route::get('/products/{id}', function ($id) {
    try {
        $product = Product::with(['category', 'productImages', 'tags'])->findOrFail($id);

        // Temporary debug log: write full product payload to dedicated log
        try {
            Log::channel('products_debug')->info('Product page loaded', [
                'id' => $id,
                'product' => $product ? $product->toArray() : null,
            ]);
        } catch (\Exception $logEx) {
            // If logging to custom channel fails, fall back to default log
            Log::error('products_debug log failed: ' . $logEx->getMessage());
        }

        // Also prepare a pool of products to pass to the frontend so the
        // `Show.vue` component can compute similar products. We exclude the
        // current product and only include published items.
        $productsPool = Product::with(['category', 'productImages', 'tags'])
            ->where('is_published', true)
            ->where('id', '<>', $id)
            ->take(50)
            ->get();

        try {
            Log::channel('products_debug')->info('Products pool prepared', [
                'requested_product_id' => $id,
                'pool_count' => $productsPool->count(),
                'pool_ids' => $productsPool->pluck('id')->values()->all(),
            ]);
        } catch (\Exception $logEx) {
            Log::error('products_debug log failed: ' . $logEx->getMessage());
        }

        if (!$product->category) {
            try {
                Log::channel('products_debug')->warning('Product has no category', [
                    'id' => $id,
                ]);
            } catch (\Exception $logEx) {
                Log::error('products_debug log failed: ' . $logEx->getMessage());
            }
        }

        return Inertia::render('Main/Show', [
            'product' => $product,
            'products' => $productsPool,
        ]);
    } catch (\Exception $e) {
        // Log the exception with stack trace to the products debug log
        try {
            Log::channel('products_debug')->error('Product page error', [
                'id' => $id,
                'message' => $e->getMessage(),
                'trace' => $e->getTraceAsString(),
            ]);
        } catch (\Exception $logEx) {
            Log::error('products_debug log failed: ' . $logEx->getMessage());
        }

        // Rethrow so Laravel handles the error normally (and you see the response)
        throw $e;
    }
})->name('products.show');


// --- КОРЗИНА (Cart) ---
Route::get('/cart', function () {
    return Inertia::render('Cart/Index');
})->name('cart.index');

Route::get('/empty-cart', function () {
    $products = \App\Models\Product::with('productImages')->orderBy('created_at', 'desc')->limit(10)->get();
    return Inertia::render('Cart/Empty', ['products' => $products]);
})->name('cart.empty');

// Public endpoint to create an order from storefront
Route::post('/orders', [\App\Http\Controllers\API\OrderController::class, 'store'])->middleware(['auth','throttle:10,1'])->name('orders.store');

// Public quick-order endpoint for "Buy in 1 click" (allows guest submissions)
Route::post('/quick-order', [\App\Http\Controllers\API\OrderController::class, 'store'])->middleware('throttle:10,1')->name('quick.order');

// NOTE: Orders page moved to admin area (see admin group below)


// --- WISHLIST ---
use App\Http\Controllers\Main\WishlistController;
Route::get('/wishlist', WishlistController::class)->name('wishlist.index');

// --- ABOUT PAGE ---
Route::get('/about', function () {
    return Inertia::render('About/About');
})->name('about');

// --- FAQ / DELIVERY / INFORMATION PAGES ---
Route::get('/faq', function () {
    // Передаём на страницу FAQ актуальные последние 4 опубликованных товара
    try {
        $products = Product::with(['productImages', 'category'])
            ->where('is_published', true)
            ->orderBy('created_at', 'desc')
            ->limit(4)
            ->get();
    } catch (\Exception $e) {
        $products = collect();
    }

    return Inertia::render('Main/Faq', [
        'products' => $products,
    ]);
})->name('faq');

// Endpoint to receive question from FAQ page and send to admin
use App\Http\Controllers\Main\FaqController as MainFaqController;
Route::post('/faq/question', [MainFaqController::class, 'sendQuestion'])->middleware('throttle:10,1')->name('faq.question');


// --- PRIVACY POLICY ---
Route::get('/privacy-policy', function () {
    return Inertia::render('Policy/PrivacyPolicy');
})->name('privacy.policy');


// --- PERSONAL DATA POLICY ---
Route::get('/personal-data-policy', function () {
    return Inertia::render('Policy/PersonalDataPolicy');
})->name('privacy.personal');


// --- AUTH PAGES (Login / Register) ---
// Public login page — only for guests
Route::get('/login', function () {
    return Inertia::render('Auth/Login');
})->middleware('guest')->name('login');

// Обработчик входа (POST)
Route::post('/login', LoginController::class)->middleware('throttle:5,1')->name('login.attempt');
// Logout
Route::post('/logout', LogoutController::class)->name('logout');

Route::get('/register', function () {
    return Inertia::render('Auth/Register');
})->middleware('guest')->name('register');

// Обработчик регистрации (POST)
Route::post('/register', RegisterController::class)->middleware('throttle:5,1');

// Password reset API used by SPA modals
Route::middleware('throttle:5,1')->group(function () {
    Route::post('/password/request-code', [PasswordResetController::class, 'requestCode']);
    Route::post('/password/verify-code', [PasswordResetController::class, 'verifyCode']);
    Route::post('/password/reset', [PasswordResetController::class, 'reset']);
});

// Email verification notice (Inertia view)
Route::get('/email/verify', function () {
    return Inertia::render('Auth/VerifyNotice');
})->middleware('auth')->name('verification.notice');

// Email verification handler (signed URL) — allow guests to verify via signed link
Route::get('/email/verify/{id}/{hash}', function (Request $request, $id, $hash) {
    // Ensure the URL signature is valid
    if (! $request->hasValidSignature()) {
        abort(403);
    }

    $user = \App\Models\User::findOrFail($id);

    // Validate the hash matches the user's email
    if (! hash_equals((string) $hash, sha1($user->getEmailForVerification()))) {
        abort(403);
    }

    if (! $user->hasVerifiedEmail()) {
        $user->markEmailAsVerified();
        event(new \Illuminate\Auth\Events\Verified($user));
    }

    // Log the user in after successful verification
    Auth::login($user);

    return redirect()->intended(route('profile.index'));
})->middleware('signed')->name('verification.verify');

// Resend verification link
Route::post('/email/verification-notification', function (Request $request) {
    $request->user()->sendEmailVerificationNotification();
    return back()->with('status', 'verification-link-sent');
})->middleware(['auth','throttle:6,1'])->name('verification.send');


// --- Профиль / личный кабинет (Inertia) ---
Route::middleware(['auth','verified'])->name('profile.')->prefix('profile')->group(function () {
    Route::get('/', function () { 
        $user = Auth::user();
        return Inertia::render('Profile/Index', [
            'user' => $user ? $user->only(['id','name','surname','patronymic','gender','age','address','email','phone','pending_email']) : null,
        ]);
    })->name('index');
    Route::get('/orders', function () { 
        $user = Auth::user();
        return Inertia::render('Profile/Index', [
            'tab' => 'orders',
            'user' => $user ? $user->only(['id','name','surname','patronymic','gender','age','address','email','phone','pending_email']) : null,
        ]);
    })->name('orders');
    Route::get('/downloads', function () { 
        $user = Auth::user();
        return Inertia::render('Profile/Index', [
            'tab' => 'downloads',
            'user' => $user ? $user->only(['id','name','surname','patronymic','gender','age','address','email','phone','pending_email']) : null,
        ]);
    })->name('downloads');
    Route::get('/address', function () { 
        $user = Auth::user();
        return Inertia::render('Profile/Index', [
            'tab' => 'address',
            'user' => $user ? $user->only(['id','name','surname','patronymic','gender','age','address','email','phone','pending_email']) : null,
        ]);
    })->name('address');
    Route::get('/account', function () { 
        $user = Auth::user();
        return Inertia::render('Profile/Index', [
            'tab' => 'account',
            'user' => $user ? $user->only(['id','name','surname','patronymic','gender','age','address','email','phone','pending_email']) : null,
        ]);
    })->name('account');

    // Сохранение профиля (обновление данных пользователя)
    Route::patch('/', function (Request $request) {
        try {
            $user = Auth::user();
            if (!$user) {
                if ($request->expectsJson()) {
                    return response()->json(['message' => 'Unauthenticated'], 401);
                }
                return redirect()->route('login');
            }

            $data = $request->validate([
                'name' => ['nullable','string','max:255'],
                'surname' => ['nullable','string','max:255'],
                'patronymic' => ['nullable','string','max:255'],
                'gender' => ['nullable','string','max:50'],
                'age' => ['nullable','integer','min:0'],
                'address' => ['nullable','string','max:1000'],
                'phone' => ['nullable','string','max:50'],
                'email' => ['nullable','email','max:255', Rule::unique('users','email')->ignore($user->id)],
            ]);

            foreach ($data as $key => $val) {
                $user->{$key} = $val;
            }
            $user->save();

            // Если запрос ожидает JSON (axios/XHR), возвращаем JSON вместо редиректа,
            // чтобы избежать проблем с цепочками редиректов в клиенте.
            if ($request->expectsJson()) {
                return response()->json(['success' => true, 'user' => $user->only(['id','name','surname','patronymic','gender','age','address','email','phone'])]);
            }

            return redirect()->route('profile.index');
        } catch (\Illuminate\Validation\ValidationException $ve) {
            if ($request->expectsJson()) {
                return response()->json(['errors' => $ve->errors()], 422);
            }
            return redirect()->back()->withErrors($ve->errors())->withInput();
        } catch (\Exception $e) {
            Log::error('Profile update failed: ' . $e->getMessage());
            if ($request->expectsJson()) {
                return response()->json(['message' => 'Ошибка при сохранении профиля. Пожалуйста, попробуйте позже.'], 500);
            }
            return redirect()->back()->with('error', 'Ошибка при сохранении профиля. Пожалуйста, попробуйте позже.');
        }
    })->name('profile.update');

    // Запрос на смену e-mail (с подтверждением по ссылке)
    Route::post('/email/change', function (Request $request) {
        try {
            $user = Auth::user();
            if (!$user) return response()->json(['message' => 'Unauthenticated'], 401);

            $data = $request->validate([
                'new_email' => ['required','email','max:255', Rule::unique('users','email')->ignore($user->id)],
                'current_password' => ['required','string'],
            ]);

            // Re-authenticate: check current password
            if (!\Illuminate\Support\Facades\Hash::check($data['current_password'], $user->password)) {
                return response()->json(['errors' => ['current_password' => ['Неверный пароль']]], 422);
            }

            // Create token and save pending_email
            $token = bin2hex(random_bytes(20));
            $user->pending_email = $data['new_email'];
            $user->pending_email_token = hash('sha256', $token);
            $user->pending_email_created_at = now();
            $user->save();

            // Build confirmation URL (signed & contains token)
            $confirmUrl = url(route('profile.email.confirm', ['id' => $user->id, 'token' => $token], false));

            // Send confirmation to new email
            try {
                \Mail::to($data['new_email'])->send(new \App\Mail\ConfirmNewEmail($user, $confirmUrl));
            } catch (\Exception $e) {
                // If mail fails, clear pending fields
                $user->pending_email = null;
                $user->pending_email_token = null;
                $user->pending_email_created_at = null;
                $user->save();
                return response()->json(['message' => 'Не удалось отправить письмо подтверждения. Попробуйте позже.'], 500);
            }

            // Notify old email that change was requested (best-effort)
            if ($user->email) {
                try {
                    \Mail::raw('Запрошена смена e-mail для вашего аккаунта. Если это были не вы, обратитесь в поддержку.', function ($m) use ($user) {
                        $m->to($user->email)->subject('Запрос на смену e-mail');
                    });
                } catch (\Exception $e) {
                    // ignore
                }
            }

            return response()->json(['message' => 'Письмо с подтверждением отправлено на новый адрес. Проверьте почту.']);
        } catch (\Illuminate\Validation\ValidationException $ve) {
            return response()->json(['errors' => $ve->errors()], 422);
        } catch (\Exception $e) {
            Log::error('Email change request failed: ' . $e->getMessage());
            return response()->json(['message' => 'Ошибка сервера'], 500);
        }
    })->name('email.change');

    // Смена пароля (пользователь авторизован)
    Route::post('/password', function (Request $request) {
        try {
            $user = Auth::user();
            if (!$user) return response()->json(['message' => 'Unauthenticated'], 401);

            $data = $request->validate([
                'current_password' => ['required','string','max:255'],
                'password' => ['required','string','min:8','max:255','confirmed'],
            ]);

            // Verify current password
            if (!\Illuminate\Support\Facades\Hash::check($data['current_password'], $user->password)) {
                return response()->json(['errors' => ['current_password' => ['Неверный текущий пароль']]], 422);
            }

            // Update password
            $user->password = \Illuminate\Support\Facades\Hash::make($data['password']);
            $user->save();

            return response()->json(['message' => 'Пароль успешно изменён.']);
        } catch (\Illuminate\Validation\ValidationException $ve) {
            return response()->json(['errors' => $ve->errors()], 422);
        } catch (\Exception $e) {
            Log::error('Password change failed: ' . $e->getMessage());
            return response()->json(['message' => 'Ошибка сервера при смене пароля'], 500);
        }
    })->name('password.change');

    // Подтверждение нового e-mail по токену
    Route::get('/email/confirm/{id}/{token}', function (Request $request, $id, $token) {
        try {
            $user = \App\Models\User::findOrFail($id);
            if (!$user->pending_email || !$user->pending_email_token) {
                return redirect()->route('profile.index')->with('error', 'Нет ожидающей смены e-mail.');
            }

            // Token check and expiration (24 hours)
            if (!hash_equals($user->pending_email_token, hash('sha256', $token))) {
                return redirect()->route('profile.index')->with('error', 'Неверный или просроченный токен подтверждения.');
            }

            if ($user->pending_email_created_at && $user->pending_email_created_at->lt(now()->subHours(24))) {
                // expired
                $user->pending_email = null;
                $user->pending_email_token = null;
                $user->pending_email_created_at = null;
                $user->save();
                return redirect()->route('profile.index')->with('error', 'Срок подтверждения нового e-mail истёк.');
            }

            $old = $user->email;
            $user->email = $user->pending_email;
            $user->pending_email = null;
            $user->pending_email_token = null;
            $user->pending_email_created_at = null;
            $user->email_verified_at = now();
            $user->save();

            // Notify old email if existed — send styled Blade message
            if ($old) {
                try {
                    \Mail::send('emails.email_changed', ['new_email' => $user->email, 'name' => $user->name ?? null], function ($m) use ($old) {
                        $m->to($old)->subject('E-mail изменён');
                    });
                } catch (\Exception $e) {
                    // ignore send failures
                }
            }

            return redirect()->route('profile.index')->with('success', 'E-mail успешно подтверждён и изменён.');
        } catch (\Exception $e) {
            Log::error('Email confirm failed: ' . $e->getMessage());
            return redirect()->route('profile.index')->with('error', 'Ошибка при подтверждении e-mail.');
        }
    })->name('email.confirm');
});

// --- API for current user orders (protected by session auth) ---
Route::middleware('auth')->group(function () {
    Route::get('/user-orders', [\App\Http\Controllers\API\OrderController::class, 'userOrders']);
});

// --- Мои заказы (для авторизованных пользователей) ---
Route::middleware('auth')->group(function () {
    Route::get('/my-orders', function () {
        $user = Auth::user();
        // Load user's orders with items
        $orders = \App\Models\Order::where('user_id', $user->id)->with(['items.product'])->orderBy('created_at', 'desc')->get();
        return Inertia::render('Orders/MyOrders', [
            'orders' => $orders,
        ]);
    })->name('my.orders');
});

// Fallback route: render Inertia NotFound page for any unmatched web routes
// This should be the last route defined so it doesn't override existing routes.
// Newsletter subscription endpoint used by front-end (AJAX)
use App\Http\Controllers\NewsletterController;

Route::post('/subscribe', [NewsletterController::class, 'subscribe'])->middleware('throttle:10,1')->name('subscribe');
Route::get('/unsubscribe', [NewsletterController::class, 'unsubscribe'])->name('unsubscribe');

Route::fallback(function (
    \Illuminate\Http\Request $request
) {
    // Return Inertia 404 page. Use toResponse to set HTTP status 404.
    try {
        return Inertia::render('Errors/NotFound')
            ->toResponse($request)
            ->setStatusCode(404);
    } catch (\Throwable $e) {
        // If Inertia rendering fails for some reason, return a simple view fallback
        return response('Not Found', 404);
    }
});


// --- МАРШРУТЫ ДЛЯ АДМИН-ПАНЕЛИ (CRUD) ---
// Login page for admin (no middleware) — redirect authenticated users to admin main
Route::get('/admin', function () {
    // If user is authenticated and has admin flag, send to admin main.
    if (Auth::check() && (Auth::user()->is_admin ?? false)) {
        return redirect()->route('admin.main.index');
    }

    // Otherwise show admin login (unauthenticated users or non-admins)
    return Inertia::render('Admin/Auth/Login');
})->name('admin.login');

// Обработчик входа в админку (POST)
Route::post('/admin', LoginController::class)->name('admin.login.attempt');

// Protected admin routes
Route::prefix('admin')->middleware(['auth','admin'])->group(function () {
    
    // --- Группа маршрутов для КАТЕГОРИЙ (admin.category.*) ---
    Route::name('admin.category.')->prefix('categories')->group(function () {
        Route::get('/', CategoryIndex::class)->name('index');         
        Route::get('/create', CategoryCreate::class)->name('create');   
        Route::post('/', CategoryStore::class)->name('store');         
        Route::get('/{category}', CategoryShow::class)->name('show');   
        Route::get('/{category}/edit', CategoryEdit::class)->name('edit'); 
        Route::patch('/{category}', CategoryUpdate::class)->name('update'); // PATCH оставлен для категорий
        Route::delete('/{category}', CategoryDelete::class)->name('delete'); 
    });

    // --- Группа маршрутов для ПРОДУКТОВ (admin.product.*) ---
    Route::name('admin.product.')->prefix('products')->group(function () {
        Route::get('/', ProductIndex::class)->name('index');
        Route::get('/create', ProductCreate::class)->name('create');
        Route::post('/', ProductStore::class)->name('store');
        Route::get('/{product}', ProductShow::class)->name('show');
        Route::get('/{product}/edit', ProductEdit::class)->name('edit');
        
        // ✅ ИСПРАВЛЕНИЕ: Изменено с Route::patch на Route::post для обхода ошибки 405 при загрузке файлов.
        Route::post('/{product}', ProductUpdate::class)->name('update'); 
        
        Route::delete('/{product}', ProductDelete::class)->name('delete');
    });

    // --- Группа маршрутов для ТЕГОВ (admin.tag.*) --- (ДОБАВЛЕНО)
    Route::name('admin.tag.')->prefix('tags')->group(function () {
        Route::get('/', TagIndex::class)->name('index');
        Route::get('/create', TagCreate::class)->name('create');
        Route::post('/', TagStore::class)->name('store');
        Route::get('/{tag}', TagShow::class)->name('show');
        Route::get('/{tag}/edit', TagEdit::class)->name('edit');
        Route::patch('/{tag}', TagUpdate::class)->name('update');
        Route::delete('/{tag}', TagDelete::class)->name('delete');
    });

    // --- Группа маршрутов для ПОЛЬЗОВАТЕЛЕЙ (admin.user.*) --- (ДОБАВЛЕНО)
    Route::name('admin.user.')->prefix('users')->group(function () {
        Route::get('/', UserIndex::class)->name('index');
        Route::get('/create', UserCreate::class)->name('create');
        Route::post('/', UserStore::class)->name('store');
        Route::get('/{user}', UserShow::class)->name('show');
        Route::get('/{user}/edit', UserEdit::class)->name('edit');
        Route::patch('/{user}', UserUpdate::class)->name('update');
        Route::delete('/{user}', UserDelete::class)->name('delete');
    });

    // --- Группа маршрутов для ПРОМОКОДОВ (admin.promo.*) ---
    Route::name('admin.promo.')->prefix('promos')->group(function () {
        Route::get('/', PromoIndex::class)->name('index');
        Route::get('/create', PromoCreate::class)->name('create');
        Route::post('/', PromoStore::class)->name('store');
        Route::get('/{promo}/edit', PromoEdit::class)->name('edit');
        // Use POST for update to avoid PATCH being blocked by some server configs
        Route::post('/{promo}', PromoUpdate::class)->name('update');
        Route::delete('/{promo}', PromoDelete::class)->name('delete');
    });

    // --- Admin Main page (управление контентом главной) ---
    Route::name('admin.main.')->prefix('main')->group(function () {
        Route::get('/', AdminMain::class)->name('index');
        // API endpoints for AJAX CRUD
        Route::get('/api', [AdminMainApi::class, 'index'])->name('api.index');
        Route::post('/api/banners', [AdminMainApi::class, 'storeBanner'])->name('api.banners.store');
        Route::post('/api/banners/{banner}', [AdminMainApi::class, 'updateBanner'])->name('api.banners.update');
        Route::delete('/api/banners/{banner}', [AdminMainApi::class, 'destroyBanner'])->name('api.banners.destroy');

        Route::post('/api/categories', [AdminMainApi::class, 'storeCategory'])->name('api.categories.store');
        Route::post('/api/categories/{category}', [AdminMainApi::class, 'updateCategory'])->name('api.categories.update');
        Route::delete('/api/categories/{category}', [AdminMainApi::class, 'destroyCategory'])->name('api.categories.destroy');

        Route::post('/api/testimonials', [AdminMainApi::class, 'storeTestimonial'])->name('api.testimonials.store');
        Route::post('/api/testimonials/{testimonial}', [AdminMainApi::class, 'updateTestimonial'])->name('api.testimonials.update');
        Route::delete('/api/testimonials/{testimonial}', [AdminMainApi::class, 'destroyTestimonial'])->name('api.testimonials.destroy');

        // (moved admin broadcasts route to admin group root)
        // Upload endpoint for images used by admin main page
        Route::post('/api/upload', [AdminMainApi::class, 'upload'])->name('api.upload');
        Route::get('/api/breadcrumbs', [AdminMainApi::class, 'getBreadcrumbs'])->name('api.breadcrumbs.get');
        Route::post('/api/breadcrumbs', [AdminMainApi::class, 'storeBreadcrumb'])->name('api.breadcrumbs.store');
    });

    // --- Группа маршрутов для РАССЫЛОК (admin.broadcast.*) ---
    Route::name('admin.broadcast.')->prefix('broadcasts')->group(function () {
        Route::get('/', BroadcastIndex::class)->name('index');
        Route::get('/create', BroadcastCreate::class)->name('create');
        Route::post('/', BroadcastStore::class)->name('store');
        Route::get('/{broadcast}', BroadcastShow::class)->name('show');
        Route::get('/{broadcast}/edit', BroadcastEdit::class)->name('edit');
        // Use POST for update when file uploads are present (avoids some server configs blocking PATCH)
        Route::post('/{broadcast}', BroadcastUpdate::class)->name('update');
            Route::delete('/{broadcast}', BroadcastDelete::class)->name('delete');
            Route::delete('/subscriber/{subscriber}', BroadcastSubscriberDelete::class)->name('subscriber.delete');
    });

    // Admin orders page (Inertia)
    Route::get('/orders', function () {
        return Inertia::render('Orders/Index');
    })->name('admin.orders.index');
    // Admin orders data (JSON) — returns orders for admin UI
    Route::get('/orders/data', [\App\Http\Controllers\API\OrderController::class, 'index'])->name('admin.orders.data');
    // Admin order show (Inertia) — view single order
    Route::get('/orders/{order}', function ($orderId) {
        // Try using Eloquent model if available
        if (class_exists(\App\Models\Order::class)) {
            try {
                $order = \App\Models\Order::with(['items', 'user'])->find($orderId);
                if ($order) return Inertia::render('Orders/Show', ['order' => $order]);
            } catch (\Throwable $e) {
                // fallback to DB below
            }
        }

        // Fallback to DB tables
        if (!\Illuminate\Support\Facades\Schema::hasTable('orders')) {
            abort(404);
        }

        $o = \Illuminate\Support\Facades\DB::table('orders')->where('id', $orderId)->first();
        if (!$o) abort(404);
        if (\Illuminate\Support\Facades\Schema::hasTable('order_items')) {
            $o->items = \Illuminate\Support\Facades\DB::table('order_items')->where('order_id', $o->id)->get();
        } else {
            $o->items = [];
        }

        return Inertia::render('Orders/Show', ['order' => $o]);
    })->name('admin.orders.show');
    // Admin order delete
    Route::delete('/orders/{order}', [\App\Http\Controllers\API\OrderController::class, 'destroy'])->name('admin.orders.delete');
});

// Public endpoint to validate/apply promo codes (AJAX)
Route::post('/promo/apply', PromoApply::class)->name('promo.apply');