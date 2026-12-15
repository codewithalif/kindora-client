"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { toast } from "sonner";
import { Pencil, Trash2, Users, CalendarDays, MapPin } from "lucide-react";
import { apiDelete, apiGet } from "@/lib/api";
import type { KindoraEvent } from "@/lib/utils";
import { fmtDate } from "@/lib/utils";
import { useRequireAuth, GuardLoading } from "@/lib/auth-guard";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { EmptyState, ErrorState } from "@/components/empty-state";
import { ConfirmDialog } from "@/components/confirm-dialog";
import { EventCardSkeleton } from "@/components/event-card";

export default function ManageEventsPage() {
  const { user, loading } = useRequireAuth();
  const [events, setEvents] = useState<KindoraEvent[] | null>(null);
  const [err, setErr] = useState("");
  const [target, setTarget] = useState<KindoraEvent | null>(null);
  const [deleting, setDeleting] = useState(false);

  const load = () => {
    setErr("");
    apiGet<KindoraEvent[]>("/api/events/mine")
      .then(setEvents)
      .catch((e) => { setErr(e.message); setEvents([]); });
  };
  useEffect(() => { if (user) load(); }, [user]);

  if (loading || !user) return <GuardLoading />;

  const doDelete = async () => {
    if (!target) return;
    setDeleting(true);
    try {
      await apiDelete(`/api/events/${target._id}`);
      toast.success("Event deleted");
      setTarget(null);
      load();
    } catch (e: any) {
      toast.error(e.message || "Could not delete event");
    } finally { setDeleting(false); }
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="font-display text-4xl font-extrabold">Manage events</h1>
          <p className="mt-2 text-stone-500">Events you created. Edit details or remove them — ownership is checked on the server.</p>
        </div>
        <Button asChild variant="ember"><Link href="/create-event">Create event</Link></Button>
      </div>

      {err ? (
        <div className="mt-10"><ErrorState message={err} onRetry={load} /></div>
      ) : events === null ? (
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">{Array.from({ length: 3 }).map((_, i) => <EventCardSkeleton key={i} />)}</div>
      ) : events.length === 0 ? (
        <div className="mt-10"><EmptyState title="No events yet" desc="You have not created any events. Start one and invite your community." ctaHref="/create-event" ctaLabel="Create an event" /></div>
      ) : (
        <div className="mt-8 space-y-4">
          {events.map((ev) => (
            <article key={ev._id} className="flex flex-col gap-4 rounded-2xl border bg-white p-5 shadow-card dark:bg-stone-900 dark:border-stone-800 sm:flex-row sm:items-center">
              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center gap-2">
                  <h3 className="font-display text-lg font-bold">{ev.title}</h3>
                  <Badge>{ev.type}</Badge>
                </div>
                <p className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-sm text-stone-500">
                  <span className="inline-flex items-center gap-1.5"><CalendarDays className="size-4 text-forest-600" />{fmtDate(ev.date)}</span>
                  <span className="inline-flex items-center gap-1.5"><MapPin className="size-4 text-forest-600" />{ev.location}</span>
                  <span className="inline-flex items-center gap-1.5"><Users className="size-4 text-forest-600" />{ev.volunteerCount} joined</span>
                </p>
              </div>
              <div className="flex gap-2">
                <Button asChild variant="outline" size="sm"><Link href={`/create-event?edit=${ev._id}`}><Pencil />Edit</Link></Button>
                <Button variant="destructive" size="sm" onClick={() => setTarget(ev)}><Trash2 />Delete</Button>
              </div>
            </article>
          ))}
        </div>
      )}

      <ConfirmDialog
        open={!!target}
        onOpenChange={(v) => !v && setTarget(null)}
        title="Delete this event?"
        description={`"${target?.title}" and its joins will be permanently removed. This cannot be undone.`}
        onConfirm={doDelete}
        loading={deleting}
      />
    </div>
  );
}
