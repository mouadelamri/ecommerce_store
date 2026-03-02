<?php

namespace App\Http\Controllers;
use App\Models\Product;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;

class ProductController extends Controller
{
    /**
     * Display a listing of the resource.
     */
 public function index()
{
    $products = Product::all()->map(function ($product) {
        if ($product->image) {
            // T'akked men 'products/' hna bach i-koun l-path s7i7
            $product->image = asset('storage/products/' . $product->image);
        }
        return $product;
    });
    return response()->json($products);
}
    /**
     * Store a newly created resource in storage.
     */
public function store(Request $request) {
    $request->validate([
        'name' => 'required',
        'price' => 'required|numeric',
        'stock' => 'required|integer',
        'image' => 'required|image|mimes:jpeg,png,jpg|max:2048'
    ]);

    if ($request->hasFile('image')) {
        $image = $request->file('image');
        $imageName = time().'.'.$image->getClientOriginalExtension();
        // Had l-tariqa a7san:
        $image->move(public_path('storage/products'), $imageName);
    }

    $product = \App\Models\Product::create([
        'name' => $request->name,
        'description' => $request->description,
        'price' => $request->price,
        'stock' => $request->stock,
        'image' => $imageName,
    ]);

    return response()->json(['message' => 'Produit t-zad naja7!', 'product' => $product]);
}

    /**
     * Display the specified resource.
     */
   public function show(Product $product)
{
    if ($product->image) {
        $product->image = asset('storage/products/' . $product->image);
    }
    return response()->json($product);
}

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, Product $product)
    {
        $validatedData = $request->validate([
            'name' => 'string|max:255',
            'description' => 'string',
            'price' => 'numeric',
            'stock' => 'integer'
        ]);
        $product->update($validatedData);
        return response()->json($product);
        //
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(Product $product)
{
    // 1. Check wach l-produit 3ndo t-tswira
    if ($product->image) {
        $product->image = asset('storage/products/' . $product->image); // Zid 'products/' hna
        // 2. Kan-7iydo l-URL l-kamél o n-khlliw ghir l-path (products/name.jpg)
        // Hit l-URL fih http://127.0.0.1... o 7na bghina ghir smit l-fichier
        $path = str_replace(asset('storage/'), '', $product->image);

        // 3. Msse7 l-fichier men l-dossier public
        Storage::disk('public')->delete($path);
    }

    // 4. Msse7 l-produit men l-base de données
    $product->delete();

    return response()->json(['message' => 'Produit o t-tswira dyalo t-ms7o b-naja7!']);
}
}
