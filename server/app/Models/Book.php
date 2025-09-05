<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Book extends Model
{
    use HasFactory;

    protected $fillable = [
        'title',
        'authors',
        'editors',
        'edition',
        'volume',
        'date_published',
        'publication',
        'copyright',
        'number_of_pages',
        'includes_index',
        'includes_appendix',
        'includes_glossary',
        'includes_bibliographical_references',
        'isbn',
        'subjects',
        'class_section',
        'dewey_decimal',
        'author_number',
        'call_number',
        'source',
    ];

    protected $casts = [
        'authors' => 'array',
        'editors' => 'array',
        'includes_index' => 'boolean',
        'includes_appendix' => 'boolean',
        'includes_glossary' => 'boolean',
        'includes_bibliographical_references' => 'boolean',
    ];

    public function copies()
    {
        return $this->hasMany(BookCopy::class);
    }
}

