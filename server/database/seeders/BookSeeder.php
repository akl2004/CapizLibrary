<?php

namespace Database\Seeders;

use App\Models\Book;
use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;

class BookSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        Book::create([
            'title' => 'Filipino Customs and Traditions',
            'authors' => ['Juan Dela Cruz'], // ✅ no need json_encode
            'editors' => null,
            'edition' => '1st',
            'volume' => 'Vol. 1',
            'date_published' => '2020-01-01',
            'publication' => 'National Publishing',
            'copyright' => '2020',
            'number_of_pages' => 250,
            'includes_index' => true,
            'includes_appendix' => false,
            'includes_glossary' => true,
            'includes_bibliographical_references' => true,
            'isbn' => '978-1234567890',
            'subjects' => 'Culture, Filipino Customs',
            'class_section' => 'FIL',
            'dewey_decimal' => '395.13',
            'author_number' => 'A12',
            'call_number' => 'FIL 395.13 A12 2020',
            'source' => 'donated',
        ]);

    }
}
