<?php

namespace App\Http\Controllers;

use App\Models\Order;
use App\Models\Cart;
use App\Models\Product; // Zid hadi darouri
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;

class OrderController extends Controller
{
 public function checkout(Request $request)
{
    $user = Auth::user();
    
    // Khass n-jibu s-sel3a men l-Request (React) mashi men Table Cart
    $items = $request->items; // React ghadi i-sift lina array smitou items

    if (!$items || count($items) == 0) {
        return response()->json(['message' => 'Panier khawi f l-request!'], 400);
    }

    $total = 0;
    $order = Order::create([
        'user_id' => $user->id,
        'total_amount' => 0,
        'address' => $request->address ?? 'Morocco',
        'status' => 'pending'
    ]);

    foreach ($items as $item) {
        $product = Product::find($item['id']);
        if (!$product || $product->stock < 1) {
            return response()->json(['message' => "Stock ma-kafich dyal: " . ($product->name ?? 'Produit')], 400);
        }

        $total += $product->price;

        \App\Models\OrderItem::create([
            'order_id' => $order->id,
            'product_id' => $product->id,
            'quantity' => 1,
            'price' => $product->price
        ]);

        $product->decrement('stock', 1);
    }

    $order->update(['total_amount' => $total]);

    return response()->json([
        'message' => 'Commande t-dart b naja7!',
        'order_id' => $order->id,
        'total' => $total
    ]);
}
/////
    public function index()
    {
        $orders = Order::where('user_id', auth()->id())->get();
        return response()->json(Order::with('user')->get());
    }
    public function show($id){
        //kan jibu l-order m3a l-items o l-produits dyalhom id 
        //with('items.product') bach n-jibu l-produits m3a l-items
        $order = Order::with('items.product')->where('user_id', auth()->id())->find($id);
        if(!$order){
            return response()->json(['message' => 'Order ma-l9itch!'], 404);
        }
        return response()->json($order);
    }
}