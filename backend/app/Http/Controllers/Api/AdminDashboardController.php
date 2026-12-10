<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Event;
use App\Models\Place;
use App\Models\Review;
use App\Models\User;
use Carbon\Carbon;
use Illuminate\Http\Request;

class AdminDashboardController extends Controller
{
    public function stats(Request $request)
    {
        $since = Carbon::now()->subDays(6)->startOfDay();
        $last7Days = collect(range(6, 0, -1))
            ->map(fn ($i) => Carbon::now()->subDays($i));

        // 2 indexed range GROUP BY queries instead of 14 per-day COUNT queries
        $reviewsByDay = Review::where('created_at', '>=', $since)
            ->selectRaw('DATE(created_at) as day, COUNT(*) as count')
            ->groupBy('day')
            ->pluck('count', 'day');

        $usersByDay = User::where('created_at', '>=', $since)
            ->selectRaw('DATE(created_at) as day, COUNT(*) as count')
            ->groupBy('day')
            ->pluck('count', 'day');

        $categoryDistribution = Place::selectRaw('category, COUNT(*) as count')
            ->groupBy('category')
            ->get();

        return response()->json([
            'status' => 'success',
            'data' => [
                'total_users' => User::count(),
                'total_places' => (int) $categoryDistribution->sum('count'),
                'total_events' => Event::count(),
                'total_reviews' => Review::count(),
                'recent_activity' => $last7Days->map(fn ($d) => [
                    'date' => $d->format('M d'),
                    'reviews' => (int) ($reviewsByDay[$d->toDateString()] ?? 0),
                ])->values(),
                'user_growth' => $last7Days->map(fn ($d) => [
                    'date' => $d->format('M d'),
                    'users' => (int) ($usersByDay[$d->toDateString()] ?? 0),
                ])->values(),
                'category_distribution' => $categoryDistribution,
            ],
        ]);
    }
}
