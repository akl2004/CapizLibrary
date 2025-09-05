<?php

namespace App\Http\Controllers;

use App\Models\Book;
use App\Models\BookCopy;
use Illuminate\Http\Request;

class BookController extends Controller
{
    public function store(Request $request)
    {
        $validated = $request->validate([
            'title' => 'required|string',
            'authors' => 'nullable|array',
            'editors' => 'nullable|array',
            'edition' => 'nullable|string',
            'volume' => 'nullable|string',
            'date_published' => 'nullable|date',
            'publication' => 'nullable|string',
            'copyright' => 'nullable|string',
            'number_of_pages' => 'nullable|integer',
            'includes_index' => 'boolean',
            'includes_appendix' => 'boolean',
            'includes_glossary' => 'boolean',
            'includes_bibliographical_references' => 'boolean',
            'isbn' => 'nullable|string',
            'subjects' => 'nullable|string',
            'class_section' => 'required|string',
            'dewey_decimal' => 'required|string',
            'author_number' => 'nullable|string',
            'source' => 'required|in:library,donated',
            'copies' => 'required|integer|min:1',
        ]);

        // Generate call number
        $callNumber = $validated['class_section'] . "\n" .
                      $validated['dewey_decimal'] . "\n" .
                      ($validated['author_number'] ?? '') . "\n" .
                      ($validated['copyright'] ?? '');

        // Create book
        $book = Book::create([
            ...$validated,
            'call_number' => $callNumber,
        ]);

        // Determine starting accession number (5-digit)
        $lastCopy = BookCopy::orderBy('id', 'desc')->first();
        $startNumber = $lastCopy ? (int)$lastCopy->accession_number : 0;

        // Create copies with unique accession & barcode
        for ($i = 1; $i <= $validated['copies']; $i++) {
            $nextNumber = $startNumber + $i;

            if ($nextNumber > 99999) {
                return response()->json(['message' => 'Maximum number of books reached (99999).'], 400);
            }

            $accessionNumber = str_pad($nextNumber, 5, '0', STR_PAD_LEFT);
            $barcode = uniqid("BC");

            $book->copies()->create([
                'accession_number' => $accessionNumber,
                'barcode' => $barcode,
            ]);
        }
        
        return response()->json([
            'message' => 'Book added successfully',
            'book' => $book->load('copies'), // <-- include copies
        ], 201);
    }

    public function index()
    {
        // Return all books with their copies
        $books = Book::with('copies')->get();
        return response()->json($books);
    }


    // shows book info with copies
    public function show($id) 
    {
        $book = Book::with('copies')->find($id);

        if (!$book) {
            return response()->json(['message' => 'Book not found'], 404);
        }

        return response()->json($book);
    }

}
