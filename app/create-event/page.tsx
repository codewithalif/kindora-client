"use client";
import { Suspense, useEffect, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { toast } from "sonner";
import { apiGet, apiPatch, apiPost } from "@/lib/api";
import type { EventInput } from "@/lib/validations";
import type { KindoraEvent } from "@/lib/utils";
import { EventForm, toLocalInput } from "@/components/event-form";
import { useRequireAuth, GuardLoading } from "@/lib/auth-guard";
import { Skeleton } from "@/components/ui/badge";

function Form() {
  const { user, loading } = useRequireAuth();
  const sp = useSearchParams();
  const editId = sp.get("edit");
  const router = useRouter();
  const [defaults, setDefaults] = useState<Partial<EventInput> | undefined>(undefined);
  const [ready, setReady] = useState(!editId);

  useEffect(() => {
    if (!editId) return;
    apiGet<KindoraEvent>(`/api/events/${editId}`)
      .then((ev) =>
        setDefaults({
          title: ev.title,
          description: ev.description,
          type: ev.type as EventInput["type"],
          thumbnail: ev.thumbnail,
          location: ev.location,
          date: toLocalInput(ev.date),
        })
      )
      .catch((e) => toast.error(e.message || "Could not load event"))
      .finally(() => setReady(true));
  }, [editId]);

  if (loading || !user) return <GuardLoading />;
  if (!ready)
    return (
      <div className="mx-auto max-w-2xl px-4 py-16">
        <Skeleton className="h-96 w-full" />
      </div>
    );

  const submit = async (v: EventInput) => {
    if (editId) {
      await apiPatch(`/api/events/${editId}`, v);
      toast.success("Event updated");
      router.push("/manage-events");
    } else {
      await apiPost("/api/events", v);
      toast.success("Event created");
      router.push("/upcoming-events");
    }
    router.refresh();
  };

  return (
    <div className="px-4 py-12">
      <EventForm defaultValues={defaults} onSubmit={submit} submitLabel={editId ? "Update event" : "Create event"} />
    </div>
  );
}

export default function CreateEventPage() {
  return (
    <Suspense fallback={<GuardLoading />}>
      <Form />
    </Suspense>
  );
}
