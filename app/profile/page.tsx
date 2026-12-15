"use client";
import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "sonner";
import { CalendarCheck, CalendarPlus, ClipboardList, Sparkles } from "lucide-react";
import { apiGet, apiPatch, clearToken } from "@/lib/api";
import { profileSchema, type ProfileInput } from "@/lib/validations";
import { useRequireAuth, GuardLoading } from "@/lib/auth-guard";
import { signOut, useSession } from "@/lib/auth-client";
import { useRouter } from "next/navigation";
import { Input, Label } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/badge";
import { ErrorState } from "@/components/empty-state";

interface ProfileData {
  id: string; name: string; email: string; image?: string;
  stats: { eventsCreated: number; eventsJoined: number; upcomingActivities: number };
}

export default function ProfilePage() {
  const { user, loading } = useRequireAuth();
  const { refetch: refetchSession } = useSession();
  const router = useRouter();
  const [profile, setProfile] = useState<ProfileData | null>(null);
  const [err, setErr] = useState("");
  const { register, handleSubmit, reset, formState: { errors, isSubmitting } } = useForm<ProfileInput>({ resolver: zodResolver(profileSchema) });

  const load = () => {
    setErr("");
    apiGet<ProfileData>("/api/profile")
      .then((p) => { setProfile(p); reset({ name: p.name, image: p.image || "" }); })
      .catch((e) => setErr(e.message));
  };
  useEffect(() => { if (user) load(); }, [user]);

  if (loading || !user) return <GuardLoading />;
  if (err) return <div className="mx-auto max-w-3xl px-4 py-16"><ErrorState message={err} onRetry={load} /></div>;
  if (!profile)
    return <div className="mx-auto max-w-3xl px-4 py-16"><Skeleton className="h-64 w-full" /></div>;

  const submit = async (v: ProfileInput) => {
    try {
      const updated = await apiPatch<ProfileData>("/api/profile", { name: v.name, image: v.image || "" });
      setProfile((p) => (p ? { ...p, name: updated.name ?? v.name, image: v.image || "" } : p));
      // Refresh session so navbar (name/avatar) updates everywhere without a manual reload.
      clearToken();
      await refetchSession().catch(() => undefined);
      toast.success("Profile updated");
      router.refresh();
    } catch (e: any) {
      toast.error(e.message || "Could not update profile");
    }
  };

  const stats = [
    { icon: CalendarPlus, label: "Events created", value: profile.stats.eventsCreated },
    { icon: CalendarCheck, label: "Events joined", value: profile.stats.eventsJoined },
    { icon: ClipboardList, label: "Upcoming activities", value: profile.stats.upcomingActivities },
  ];

  return (
    <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6">
      <div className="flex flex-col items-start gap-5 sm:flex-row sm:items-center">
        {profile.image ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={profile.image} alt={profile.name} className="size-20 rounded-full object-cover" />
        ) : (
          <span className="grid size-20 place-items-center rounded-full bg-forest-900 font-display text-2xl font-extrabold text-white">{profile.name?.[0] || "U"}</span>
        )}
        <div>
          <h1 className="font-display text-3xl font-extrabold">{profile.name}</h1>
          <p className="text-stone-500">{profile.email}</p>
        </div>
      </div>

      <section className="mt-8" aria-label="Community impact dashboard">
        <h2 className="flex items-center gap-2 font-display text-xl font-bold"><Sparkles className="size-5 text-ember" />Community impact dashboard</h2>
        <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-3">
          {stats.map((s) => (
            <div key={s.label} className="rounded-2xl border bg-white p-6 shadow-card dark:bg-stone-900 dark:border-stone-800">
              <s.icon className="size-6 text-ember" />
              <p className="mt-3 font-display text-3xl font-extrabold">{s.value}</p>
              <p className="text-sm text-stone-500">{s.label}</p>
            </div>
          ))}
        </div>
      </section>

      <Card className="mt-8">
        <CardHeader><CardTitle>Update profile</CardTitle></CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit(submit)} className="space-y-4">
            <div>
              <Label>Display name</Label>
              <Input className="mt-1.5" {...register("name")} />
              {errors.name && <p className="mt-1 text-xs text-red-600">{errors.name.message}</p>}
            </div>
            <div>
              <Label>Photo URL</Label>
              <Input className="mt-1.5" type="url" placeholder="https://example.com/photo.jpg" {...register("image")} />
              {errors.image && <p className="mt-1 text-xs text-red-600">{errors.image.message}</p>}
            </div>
            <div className="flex flex-wrap gap-3 pt-1">
              <Button type="submit" variant="ember" disabled={isSubmitting}>{isSubmitting ? "Saving..." : "Save changes"}</Button>
              <Button type="button" variant="outline" onClick={async () => { clearToken(); await signOut(); toast.success("Logged out"); router.push("/login"); router.refresh(); }}>Logout</Button>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
