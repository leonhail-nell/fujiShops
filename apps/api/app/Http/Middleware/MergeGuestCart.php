<?php

namespace App\Http\Middleware;

use App\Actions\Cart\MergeGuestCartIntoUserCartAction;
use Closure;
use Illuminate\Http\Request;
use Symfony\Component\HttpFoundation\Response;

/**
 * After login, if the request still has the guest session cookie, merge the
 * guest cart into the authenticated user's cart and forget the cookie.
 */
class MergeGuestCart
{
    public function __construct(private readonly MergeGuestCartIntoUserCartAction $merge)
    {
    }

    public function handle(Request $request, Closure $next): Response
    {
        $response = $next($request);

        $user = $request->user();
        $guestSessionId = $request->cookie('fj_guest_session');

        if ($user && $guestSessionId) {
            $this->merge->execute($guestSessionId, $user);
            $response->headers->clearCookie('fj_guest_session');
        }

        return $response;
    }
}
