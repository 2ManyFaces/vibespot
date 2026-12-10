"use client";

import { API_URL } from '@/lib/api';
import { useState, useEffect } from 'react';
import { useAuth } from '@/context/AuthContext';
import { MapPin, Loader2, Clock } from 'lucide-react';
import Cookies from 'js-cookie';

interface CheckInButtonProps {
  placeId?: number;
  eventId?: number;
}

export default function CheckInButton({ placeId, eventId }: CheckInButtonProps) {
  const { user, role } = useAuth();
  const [isLoading, setIsLoading] = useState(false);
  const [timeLeft, setTimeLeft] = useState<string | null>(null);
  const [canCheckIn, setCanCheckIn] = useState(true);
  const [venueLastCheckIn, setVenueLastCheckIn] = useState<string | null>(null);

  useEffect(() => {
    if (user && role !== 'admin') {
      fetchStatus();
    }
  }, [user, role, placeId, eventId]);


  const calculateTimeLeft = (lastCheckInStr: string) => {
    const lastCheckIn = new Date(lastCheckInStr).getTime();
    const now = new Date().getTime();
    const twentyFourHours = 24 * 60 * 60 * 1000;
    const diff = (lastCheckIn + twentyFourHours) - now;

    if (diff <= 0) return null;

    const hours = Math.floor(diff / (1000 * 60 * 60));
    const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((diff % (1000 * 60)) / 1000);

    return `${hours}h ${minutes}m ${seconds}s`;
  };

  const fetchStatus = async () => {
    const token = Cookies.get('auth_token');
    if (!token || !user) return;

    try {
      const params = placeId ? `place_id=${placeId}` : `event_id=${eventId}`;
      const res = await fetch(`${API_URL}/check-ins/status?${params}`, {
        headers: { Authorization: `Bearer ${token}`, Accept: 'application/json' },
      });
      if (res.ok) {
        const data = await res.json();
        if (data.status === 'success') {
          setVenueLastCheckIn(data.last_check_in_at);
        }
      }
    } catch (error) {
      console.error('Failed to fetch check-in status:', error);
    }
  };


  useEffect(() => {
    if (!venueLastCheckIn) {
      setCanCheckIn(true);
      setTimeLeft(null);
      return;
    }

    const updateTimer = () => {
      const remaining = calculateTimeLeft(venueLastCheckIn);
      if (remaining) {
        setCanCheckIn(false);
        setTimeLeft(remaining);
      } else {
        setCanCheckIn(true);
        setTimeLeft(null);
      }
    };

    updateTimer();
    const interval = setInterval(updateTimer, 1000);

    return () => clearInterval(interval);
  }, [venueLastCheckIn]);

  const handleCheckIn = async () => {
    if (!user) {
      window.location.href = '/login';
      return;
    }

    setIsLoading(true);
    const token = Cookies.get('auth_token');

    try {
      const res = await fetch(`${API_URL}/check-ins`, {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${token}`,
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({ place_id: placeId, event_id: eventId }),
      });

      if (!res.ok) {
        const errData = await res.json().catch(() => ({}));
        if (errData.message) alert(errData.message);
        return;
      }

      const now = new Date().toISOString();
      setVenueLastCheckIn(now);
      setCanCheckIn(false);
      setTimeLeft("23h 59m 59s");
      window.dispatchEvent(new CustomEvent('refresh-notifications'));
    } catch (error) {
      console.error('Check-in failed:', error);
    } finally {
      setIsLoading(false);
    }
  };

  if (role === 'admin') return null;

  if (!canCheckIn && timeLeft) {
    return (
      <div className="rounded-2xl px-5 py-4 text-center" style={{ backgroundColor: 'var(--bg-elevated)' }}>
        <p className="inline-flex items-center gap-2 font-medium" style={{ color: 'var(--text-primary)' }}>
          <Clock className="h-4 w-4" aria-hidden /> Checked in
        </p>
        <p className="mt-1 text-sm" style={{ color: 'var(--text-muted)' }}>You can check in again in {timeLeft}</p>
      </div>
    );
  }

  return (
    <button
      onClick={handleCheckIn}
      disabled={isLoading || !canCheckIn}
      className={`flex w-full items-center justify-center gap-2 rounded-full px-6 py-3.5 font-semibold transition-colors duration-200 ${
        isLoading || !canCheckIn
          ? 'cursor-not-allowed bg-[var(--bg-elevated)] text-[var(--text-muted)]'
          : 'bg-brand-600 text-white hover:bg-brand-500 active:scale-[0.97]'
      }`}
    >
      {isLoading ? <Loader2 className="h-5 w-5 animate-spin" /> : <MapPin className="h-5 w-5" />}
      {isLoading ? 'Checking in...' : 'Check in here'}
    </button>
  );
}
