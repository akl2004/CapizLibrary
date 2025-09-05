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
    Schema::create('books', function (Blueprint $table) {
        $table->id();
        $table->string('title');
        $table->json('authors')->nullable(); // multiple authors
        $table->json('editors')->nullable(); // multiple editors
        $table->string('edition')->nullable();
        $table->string('volume')->nullable();
        $table->date('date_published')->nullable();
        $table->string('publication')->nullable();
        $table->string('copyright')->nullable();
        $table->integer('number_of_pages')->nullable();

        // checklist
        $table->boolean('includes_index')->default(false);
        $table->boolean('includes_appendix')->default(false);
        $table->boolean('includes_glossary')->default(false);
        $table->boolean('includes_bibliographical_references')->default(false);

        $table->string('isbn')->nullable();
        $table->string('subjects')->nullable();

        // Call number (broken down)
        $table->string('class_section');   // FIL / GC
        $table->string('dewey_decimal');
        $table->string('author_number')->nullable();
        $table->string('call_number');     // combined

        $table->enum('source', ['library', 'donated'])->default('library');

        $table->timestamps();
    });
}


    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('books');
    }
};
