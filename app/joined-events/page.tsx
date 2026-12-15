"use client";
import { useEffect, useState } from "react";
import { apiGet } from "@/lib/api";
import type { KindoraEvent } from "@/lib/utils";
import { useRequireAuth, GuardLoading } from "@/lib/auth-guard";
import { EventCard, EventCardSkeleton } from "@/components/event-card";
import { EmptyState, ErrorState } from "@/components/empty-state";

export default function JoinedEventsPage() {
  const { user, loading } = useRequireAuth();
  const [events, setEvents] = useState<KindoraEvent[] | null>(null);
  const [err, setErr] = useState("");

  const load = () => {
    setErr("");
    apiGet<KindoraEvent[]>("/api/joined-events")
      .then(setEvents)
      .catch((e) => { setErr(e.message); setEvents([]); });
  };
  useEffect(() => { if (user) load(); }, [user]);

  if (loading || !user) return <GuardLoading />;

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
      <h1 className="font-display text-4xl font-extrabold">Joined events</h1>
      <p className="mt-2 text-stone-500">Events you signed up for, soonest first.</p>
      {err ? (
        <div className="mt-10"><ErrorState message={err} onRetry={load} /></div>
      ) : events === null ? (
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">{Array.from({ length: 3 }).map((_, i) => <EventCardSkeleton key={i} />)}</div>
      ) : events.length === 0 ? (
        <div className="mt-10"><EmptyState title="Nothing joined yet" desc="Browse upcoming events and join one — your community could use you." ctaHref="/upcoming-events" ctaLabel="Browse events" /></div>
      ) : (
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {events.map((e) => <EventCard key={e._id} event={e} />)}
        </div>
      )}
    </div>
  );
}
