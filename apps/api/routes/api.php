<?php

use App\Http\Controllers\Api\Addresses\AddAddress;
use App\Http\Controllers\Api\Addresses\DeleteAddress;
use App\Http\Controllers\Api\Addresses\ListAddresses;
use App\Http\Controllers\Api\Addresses\UpdateAddress;
use App\Http\Controllers\Api\Admin\ArchiveProduct;
use App\Http\Controllers\Api\Admin\CreateProduct;
use App\Http\Controllers\Api\Admin\DashboardStats;
use App\Http\Controllers\Api\Admin\ListAdminOrders;
use App\Http\Controllers\Api\Admin\ListAdminProducts;
use App\Http\Controllers\Api\Admin\UpdateOrderStatus;
use App\Http\Controllers\Api\Admin\UpdateProduct;
use App\Http\Controllers\Api\Auth\Login;
use App\Http\Controllers\Api\Auth\Logout;
use App\Http\Controllers\Api\Auth\Me;
use App\Http\Controllers\Api\Auth\Register;
use App\Http\Controllers\Api\Cart\AddToCart;
use App\Http\Controllers\Api\Cart\GetCart;
use App\Http\Controllers\Api\Cart\RemoveCartItem;
use App\Http\Controllers\Api\Cart\UpdateCartItem;
use App\Http\Controllers\Api\Catalog\GetProduct;
use App\Http\Controllers\Api\Catalog\ListCategories;
use App\Http\Controllers\Api\Catalog\ListProducts;
use App\Http\Controllers\Api\Checkout\PlaceOrder;
use App\Http\Controllers\Api\Checkout\PreviewCheckout;
use App\Http\Controllers\Api\Orders\GetOrder;
use App\Http\Controllers\Api\Orders\ListOrders;
use App\Http\Controllers\Api\Wishlist\AddToWishlist;
use App\Http\Controllers\Api\Wishlist\ListWishlist;
use App\Http\Controllers\Api\Wishlist\RemoveFromWishlist;
use Illuminate\Support\Facades\Route;

/*
|--------------------------------------------------------------------------
| API routes — action-style.
|
| Convention: every endpoint is POST /api/<verb>-<noun>. Read params travel
| in the JSON body alongside writes, so the frontend always uses the same
| Axios shape. Each route maps to a single-action invokable controller in
| app/Http/Controllers/Api/<Module>/<Verb><Noun>.php; non-trivial logic
| sits in app/Actions/<Module>/<Verb><Noun>Action.php.
|--------------------------------------------------------------------------
*/

Route::prefix('api')->group(function () {

    /* ----------------------------- Catalog (public) ----------------------- */
    Route::post('/list-products', ListProducts::class);
    Route::post('/get-product', GetProduct::class);
    Route::post('/list-categories', ListCategories::class);

    /* ----------------------------- Auth ----------------------------------- */
    Route::post('/register', Register::class);
    Route::post('/login', Login::class);

    /* ----------------------------- Cart (guest + user) ------------------- */
    Route::post('/get-cart', GetCart::class);
    Route::post('/add-to-cart', AddToCart::class);
    Route::post('/update-cart-item', UpdateCartItem::class);
    Route::post('/remove-cart-item', RemoveCartItem::class);

    /* ----------------------------- Authenticated ------------------------- */
    Route::middleware(['auth:sanctum', 'merge.guest.cart'])->group(function () {
        Route::post('/logout', Logout::class);
        Route::post('/me', Me::class);

        Route::post('/preview-checkout', PreviewCheckout::class);
        Route::post('/place-order', PlaceOrder::class);

        Route::post('/list-orders', ListOrders::class);
        Route::post('/get-order', GetOrder::class);

        Route::post('/list-addresses', ListAddresses::class);
        Route::post('/add-address', AddAddress::class);
        Route::post('/update-address', UpdateAddress::class);
        Route::post('/delete-address', DeleteAddress::class);

        Route::post('/list-wishlist', ListWishlist::class);
        Route::post('/add-to-wishlist', AddToWishlist::class);
        Route::post('/remove-from-wishlist', RemoveFromWishlist::class);
    });

    /* ----------------------------- Admin --------------------------------- */
    Route::middleware(['auth:sanctum', 'admin'])->prefix('admin')->group(function () {
        Route::post('/dashboard-stats', DashboardStats::class);

        Route::post('/list-products', ListAdminProducts::class);
        Route::post('/create-product', CreateProduct::class);
        Route::post('/update-product', UpdateProduct::class);
        Route::post('/archive-product', ArchiveProduct::class);

        Route::post('/list-orders', ListAdminOrders::class);
        Route::post('/update-order-status', UpdateOrderStatus::class);
    });
});
