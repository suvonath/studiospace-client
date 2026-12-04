"use client";

import { useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { CalendarClock, Loader2, MapPin } from "lucide-react";

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { ApiError, api, errorMessage } from "@/lib/api";
import { useAuth } from "@/providers/auth-provider";
import type { Studio } from "@/types/studio";

function todayIso(): string {
  const now = new Date();
  const pad = (value: number) => String(value).padStart(2, "0");
  return `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())}`;
}

function hoursBetween(start: string, end: string): number {
  const toMinutes = (value: string) => {
    const [h, m] = value.split(":").map(Number);
    return h * 60 + m;
  };
  return (toMinutes(end) - toMinutes(start)) / 60;
}

export function BookingModal({
  studio,
  open,
  onOpenChange,
}: {
  studio: Studio;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}) {
  const router = useRouter();
  const { user, loading } = useAuth();

  const [date, setDate] = useState(todayIso());
  const [startTime, setStartTime] = useState("10:00");
  const [endTime, setEndTime] = useState("13:00");
  const [note, setNote] = useState("");
  const [pending, setPending] = useState(false);
  const [conflict, setConflict] = useState<string | null>(null);
  const [fieldError, setFieldError] = useState<string | null>(null);

  const hours = hoursBetween(startTime, endTime);
  const total = hours > 0 ? Math.round(studio.hourlyRate * hours) : 0;

  const reset = () => {
    setConflict(null);
    setFieldError(null);
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    reset();

    if (!user) {
      onOpenChange(false);
      router.push(`/login?next=${encodeURIComponent(`/studios/${studio._id}`)}`);
      return;
    }

    if (hours <= 0) {
      setFieldError("End time must be later than the start time");
      return;
    }

    setPending(true);
    try {
      await api("/api/bookings", {
        method: "POST",
        body: {
          studioId: studio._id,
          date,
          startTime,
          endTime,
          note: note.trim() || undefined,
        },
      });

      toast.success("Booking requested — the host will confirm shortly");
      onOpenChange(false);
      router.push("/my-bookings");
      router.refresh();
    } catch (error) {
      if (error instanceof ApiError && error.status === 409) {
        setConflict(error.message);
      } else {
        const message = errorMessage(error, "Could not create your booking");
        setFieldError(message);
        toast.error(message);
      }
      setPending(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-lg">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2 font-heading text-lg">
            <CalendarClock size={18} className="text-[#C87545]" />
            Book {studio.title}
          </DialogTitle>
          <DialogDescription className="flex items-center gap-1.5">
            <MapPin size={14} />
            {studio.location} · ${studio.hourlyRate}/hour
          </DialogDescription>
        </DialogHeader>

        {conflict && (
          <div
            role="alert"
            className="rounded-lg border border-destructive/40 bg-destructive/10 px-3.5 py-3 text-sm text-destructive"
          >
            {conflict}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label
              htmlFor="booking-date"
              className="mb-1.5 block text-sm font-medium"
            >
              Date
            </label>
            <Input
              id="booking-date"
              type="date"
              min={todayIso()}
              value={date}
              onChange={(event) => {
                setDate(event.target.value);
                reset();
              }}
              required
              className="bg-background"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label
                htmlFor="booking-start"
                className="mb-1.5 block text-sm font-medium"
              >
                Start
              </label>
              <Input
                id="booking-start"
                type="time"
                step={1800}
                min="06:00"
                max="24:00"
                value={startTime}
                onChange={(event) => {
                  setStartTime(event.target.value);
                  reset();
                }}
                required
                className="bg-background"
              />
            </div>

            <div>
              <label
                htmlFor="booking-end"
                className="mb-1.5 block text-sm font-medium"
              >
                End
              </label>
              <Input
                id="booking-end"
                type="time"
                step={1800}
                min="06:00"
                max="24:00"
                value={endTime}
                onChange={(event) => {
                  setEndTime(event.target.value);
                  reset();
                }}
                required
                className="bg-background"
              />
            </div>
          </div>

          <p className="text-xs text-muted-foreground">
            Slots run on the half hour between 06:00 and 24:00. Bookings that
            overlap an existing pending or confirmed reservation are blocked.
          </p>

          <div>
            <label
              htmlFor="booking-note"
              className="mb-1.5 block text-sm font-medium"
            >
              Note for the host <span className="text-muted-foreground">(optional)</span>
            </label>
            <Textarea
              id="booking-note"
              rows={3}
              maxLength={500}
              placeholder="Tell the host about your shoot, crew size or equipment…"
              value={note}
              onChange={(event) => setNote(event.target.value)}
              className="bg-background"
            />
          </div>

          <div className="flex items-center justify-between rounded-lg border border-border bg-muted/50 px-4 py-3">
            <div className="text-sm text-muted-foreground">
              {hours > 0 ? `${hours} ${hours === 1 ? "hour" : "hours"}` : "—"}
            </div>
            <div className="font-heading text-lg font-bold">
              ${total}
              {hours > 0 && (
                <span className="text-xs font-normal text-muted-foreground">
                  {" "}
                  total
                </span>
              )}
            </div>
          </div>

          {fieldError && !conflict && (
            <p className="text-xs text-destructive">{fieldError}</p>
          )}

          <div className="flex flex-col-reverse gap-2 sm:flex-row sm:justify-end">
            <Button
              type="button"
              variant="outline"
              onClick={() => onOpenChange(false)}
              disabled={pending}
            >
              Cancel
            </Button>
            <Button
              type="submit"
              disabled={pending || (loading && !user)}
              className="gap-2 bg-[#C87545] text-white hover:bg-[#B66538]"
            >
              {pending && <Loader2 size={15} className="animate-spin" />}
              {user ? "Request booking" : "Sign in to book"}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}
