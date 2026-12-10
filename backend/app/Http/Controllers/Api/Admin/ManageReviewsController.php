<?php

namespace App\Http\Controllers\Api\Admin;

use App\Http\Controllers\Controller;
use App\Models\Review;
use Illuminate\Http\Request;

class ManageReviewsController extends Controller
{
    public function index(Request $request)
    {
        $query = Review::with(['user:id,display_name,profile_photo_url', 'place:id,name', 'event:id,title'])
            ->orderBy('created_at', 'desc');

        if ($request->filled('search')) {
            $search = $request->search;
            $query->where(function ($q) use ($search) {
                $q->whereHas('user', fn ($u) => $u->where('display_name', 'ilike', "%{$search}%"))
                  ->orWhere('body', 'ilike', "%{$search}%");
            });
        }

        $reviews = $query->paginate(20);

        return response()->json([
            'status' => 'success',
            'data' => $reviews->items(),
            'meta' => [
                'total' => $reviews->total(),
                'current_page' => $reviews->currentPage(),
                'last_page' => $reviews->lastPage()
            ]
        ]);
    }

    public function destroy($id)
    {
        $review = Review::findOrFail($id);
        $type = $review->place_id ? 'place' : 'event';
        $entityId = $review->place_id ?? $review->event_id;

        $review->delete();
        Review::syncEntityRatings($type, $entityId);

        return response()->json([
            'status' => 'success',
            'message' => 'Review deleted successfully'
        ]);
    }
}
