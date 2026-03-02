<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use App\Models\Product;

class ProductSeeder extends Seeder
{
    public function run(): void
    {
        Product::create([
            'name' => 'Produit 1',
            'description' => 'Had l-produit wa3er bzaf',
            'price' => 100.00,
            'stock' => 10,
            'image' => 'https://via.placeholder.com/150'
        ]);

        Product::create([
            'name' => 'Produit 2',
            'description' => 'Hada tani mzyan',
            'price' => 250.50,
            'stock' => 5,
            'image' => 'https://via.placeholder.com/150'
        ]);
    }
}