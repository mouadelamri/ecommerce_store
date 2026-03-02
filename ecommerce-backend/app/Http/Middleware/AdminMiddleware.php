<?php

namespace App\Http\Middleware;

use Closure;
use Illuminate\Http\Request;
use Symfony\Component\HttpFoundation\Response;

class AdminMiddleware
{
    public function handle(Request $request, Closure $next): Response
    {
        $user = $request->user();

        // Check s7i7: wach l-user kkayn O wach admin
        if ($user && (int)$user->is_admin === 1) {
            return $next($request);
        }

        // Ila ma-khdemch, ghadi i-rejo3 lina had l-ma3loumat
        return response()->json([
            'message' => 'Check admin permissions.',
            'your_id' => $user ? $user->id : 'No User',
            'your_is_admin' => $user ? $user->is_admin : 'No Status'
        ], 403);
    }
}