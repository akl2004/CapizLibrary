<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class BookCopy extends Model
{
    use HasFactory;

    protected $fillable = [
        'book_id',
        'accession_number',
        'barcode',
        'status',
        'date_added',
    ];

    public function book()
    {
        return $this->belongsTo(Book::class);
    }
}

