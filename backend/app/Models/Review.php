<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\SoftDeletes;
use Illuminate\Database\Eloquent\Factories\HasFactory;

class Review extends Model
{
    use SoftDeletes, HasFactory;

    protected $fillable = [
        'user_id',
        'reviewable_type',
        'place_id',
        'event_id',
        'rating',
        'body',
    ];

    public function user()
    {
        return $this->belongsTo(User::class);
    }
    public function place()
    {
        return $this->belongsTo(Place::class);
    }
    public function event()
    {
        return $this->belongsTo(Event::class);
    }

    public static function syncEntityRatings(string $type, ?int $id): void
    {
        if (!$id) return;

        $column = $type === 'place' ? 'place_id' : 'event_id';
        $modelClass = $type === 'place' ? Place::class : Event::class;

        $agg = self::where($column, $id)
            ->selectRaw('COALESCE(AVG(rating), 0) as avg_rating, COUNT(*) as total')
            ->first();

        $modelClass::whereKey($id)->update([
            'average_rating' => round((float) ($agg->avg_rating ?? 0), 2),
            'total_reviews' => (int) ($agg->total ?? 0),
        ]);
    }
}
