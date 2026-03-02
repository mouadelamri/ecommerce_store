<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
   public function up(): void
{
    Schema::create('carts', function (Blueprint $table) {
        $table->id();
        // n-rbtou l-panier m3a l-user (chkoun li chra)
        $table->foreignId('user_id')->constrained()->onDelete('cascade');
        // n-rbtou l-panier m3a l-produit (chno chra)
        $table->foreignId('product_id')->constrained()->onDelete('cascade');
        // ch7al chra
        $table->integer('quantity')->default(1);
        $table->timestamps();
    });
}

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('carts');
    }
};
