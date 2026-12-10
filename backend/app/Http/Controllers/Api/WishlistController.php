<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\WishlistItem;
use App\Models\Place;
use App\Models\Event;
use Illuminate\Http\Request;
use Carbon\Carbon;

class WishlistController extends Controller
{
    public function index(Request $request)
    {
        $items = WishlistItem::where('user_id', $request->user()->id)
            ->with(['place', 'event'])
            ->get();

        return response()->json([
            'status' => 'success',
            'data' => [
                'places' => $items->pluck('place')->filter()->values(),
                'events' => $items->pluck('event')->filter()->values(),
            ]
        ]);
    }

    /**
     * Toggle an item in the user's wishlist.
     */
    public function toggle(Request $request)
    {
        $request->validate([
            'place_id' => 'nullable|required_without:event_id|exists:places,id',
            'event_id' => 'nullable|required_without:place_id|exists:events,id',
        ]);

        $user = $request->user();
        $placeId = $request->place_id;
        $eventId = $request->event_id;

        $query = WishlistItem::where('user_id', $user->id);
        if ($placeId) {
            $query->where('place_id', $placeId);
        } else {
            $query->where('event_id', $eventId);
        }

        $item = $query->first();

        if ($item) {
            $item->delete();
            $status = 'removed';
        } else {
            WishlistItem::create([
                'user_id' => $user->id,
                'place_id' => $placeId,
                'event_id' => $eventId,
                'wishlistable_type' => $placeId ? 'place' : 'event',
                'added_at' => Carbon::now(),
            ]);
            $status = 'added';

            // Trigger Notification
            $title = $placeId ? 'Place Wishlisted!' : 'Event Wishlisted!';
            $name = $placeId ? Place::whereKey($placeId)->value('name') : Event::whereKey($eventId)->value('title');
            \App\Models\Notification::create([
                'user_id' => $user->id,
                'type' => 'wishlist',
                'title' => $title,
                'message' => "You've added \"{$name}\" to your wishlist.",
            ]);
        }

        // Optional: Update wishlist count on user model
        $user->wishlist_count = WishlistItem::where('user_id', $user->id)->count();
        $user->save();

        return response()->json([
            'status' => 'success',
            'wishlist_status' => $status,
            'wishlist_count' => $user->wishlist_count
        ]);
    }

    public function ids(Request $request)
    {
        $items = WishlistItem::where('user_id', $request->user()->id)
            ->where(fn ($q) => $q->whereHas('place')->orWhereHas('event'))
            ->get(['place_id', 'event_id']);

        return response()->json([
            'status' => 'success',
            'data' => [
                'places' => $items->pluck('place_id')->filter()->values(),
                'events' => $items->pluck('event_id')->filter()->values(),
            ]
        ]);
    }
}
