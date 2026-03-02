<?php

namespace App\Http\Controllers;

use App\Models\Cart;
use App\Models\Product;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;

class CartController extends Controller
{
    // 1. Zid produit l-panier
    public function addToCart(Request $request)
    {
        $request->validate([
            'product_id' => 'required|exists:products,id',
            'quantity' => 'required|integer|min:1',
        ]);

        $cartItem = Cart::where('user_id', Auth::id())
                        ->where('product_id', $request->product_id)
                        ->first();

        if ($cartItem) {
            $cartItem->quantity += $request->quantity;
            $cartItem->save();
        } else {
            Cart::create([
                'user_id' => Auth::id(),
                'product_id' => $request->product_id,
                'quantity' => $request->quantity,
            ]);
        }

        return response()->json(['message' => 'Produit t-zad l-panier!']);
    }

    // 2. Chouf l-panier
    public function getCart()
    {
        $cartItems = Cart::where('user_id', Auth::id())
                         ->with('product')
                         ->get();

        return response()->json($cartItems);
    }

    // 3. Msa7 produit men l-panier
    public function removeFromCart($id)
    {
        $cartItem = Cart::where('user_id', Auth::id())
                        ->where('id', $id)
                        ->first();

        if (!$cartItem) {
            return response()->json(['message' => 'Hada makiynch f l-panier!'], 404);
        }

        $cartItem->delete();

        return response()->json(['message' => 'Produit t-msa7 men l-panier!']);
    }
}