
"use client";

import { useCallback, useEffect, useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { Loader2, MessageSquareText, Star, Trash2 } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { ConfirmDialog } from "@/components/ui/confirm-dialog";
import { api, errorMessage } from "@/lib/api";
import { useAuth } from "@/providers/auth-provider";
import type { Review } from "@/types/review";
import type { Studio } from "@/types/studio";

function timeAgo(iso: string): string {
  const then = new Date(iso).getTime();
  if (Number.isNaN(then)) return "";
  const diff = Math.max(0, Date.now() - then);
  const minutes = Math.floor(diff / 60000);
  if (minutes < 1) return "just now";
  if (minutes < 60) return `${minutes}m ago`;
  const hours = Math.floor(minutes / 60);
  if (hours < 24) return `${hours}h ago`;
  const days = Math.floor(hours / 24);
  if (days < 30) return `${days}d ago`;
  return new Date(iso).toLocaleDateString();
}

function StarPicker({
  value,
  onChange,
  idPrefix,
}: {
  value: number;
  onChange: (value: number) => void;
  idPrefix: string;
}) {
  return (
    <div className="flex items-center gap-1" role="radiogroup" aria-label="Rating">
      {[1, 2, 3, 4, 5].map((star) => (
        <button
          key={star}
          type="button"
          role="radio"
          aria-checked={value === star}
          aria-label={`${star} star${star === 1 ? "" : "s"}`}
          id={`${idPrefix}-${star}`}
          onClick={() => onChange(star)}
          className="transition-transform hover:scale-110"
        >
          <Star
            size={22}
            className={
              star <= value
                ? "fill-[#C87545] text-[#C87545]"
                : "text-muted-foreground"
            }
          />
        </button>
      ))}
    </div>
  );
}

export function ReviewSection({ studio }: { studio: Studio }) {
  const { user } = useAuth();
  const router = useRouter();

  const [reviews, setReviews] = useState<Review[]>([]);
  const [loading, setLoading] = useState(true);
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [pending, setPending] = useState(false);
  const [deleteTarget, setDeleteTarget] = useState<Review | null>(null);
  const [deleting, setDeleting] = useState(false);

  const load = useCallback(() => {
    return api<{ data: Review[] }>(`/api/reviews/${studio._id}`)
      .then((res) => setReviews(Array.isArray(res.data) ? res.data : []))
      .catch(() => {
        // Reviews are non-critical — leave the list empty rather than failing.
      })
      .finally(() => setLoading(false));
  }, [studio._id]);

  useEffect(() => {
    void load();
  }, [load]);

  // Safely check studio ownership.
  const isOwner = Boolean(
    user?.email &&
      studio?.ownerEmail &&
      user.email.toLowerCase() === studio.ownerEmail.toLowerCase()
  );

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError(null);

    if (!user) {
      toast.info("Sign in to leave a review");
      router.push(`/login?next=${encodeURIComponent(`/studios/${studio._id}`)}`);
      return;
    }

    if (isOwner) {
      setError("You can't review your own studio");
      return;
    }

    if (comment.trim().length < 10) {
      setError("Your review must be at least 10 characters");
      return;
    }

    setPending(true);
    try {
      await api("/api/reviews", {
        method: "POST",
        body: { studioId: studio._id, rating, comment: comment.trim() },
      });
      toast.success("Thanks — your review is live");
      setComment("");
      setRating(5);
      await load();
    } catch (err) {
      const message = errorMessage(err, "Could not post your review");
      setError(message);
      toast.error(message);
    } finally {
      setPending(false);
    }
  };

  const handleDelete = async () => {
    if (!deleteTarget) return;
    setDeleting(true);
    try {
      await api(`/api/reviews/${deleteTarget._id}`, { method: "DELETE" });
      toast.success("Review deleted");
      setDeleteTarget(null);
      await load();
    } catch (err) {
      toast.error(errorMessage(err, "Could not delete the review"));
    } finally {
      setDeleting(false);
    }
  };

  return (
    <section aria-labelledby="reviews-heading" className="mt-12">
      <div className="flex items-center gap-2">
        <MessageSquareText size={18} className="text-[#C87545]" />
        <h2
          id="reviews-heading"
          className="font-heading text-xl font-bold tracking-tight sm:text-2xl"
        >
          Reviews
        </h2>
        <span className="text-sm text-muted-foreground">
          ({reviews.length})
        </span>
      </div>

      <form
        onSubmit={handleSubmit}
        noValidate
        className="mt-5 rounded-xl border border-border bg-card p-5"
      >
        <p className="text-sm font-medium">
          {user
            ? isOwner
              ? "You own this studio"
              : "Share your experience"
            : "Sign in to review this studio"}
        </p>

        <div className="mt-3">
          <StarPicker
            value={rating}
            onChange={setRating}
            idPrefix="review-star"
          />
        </div>

        <Textarea
          rows={3}
          maxLength={1000}
          value={comment}
          onChange={(event) => {
            setComment(event.target.value);
            if (error) setError(null);
          }}
          disabled={!user || isOwner}
          placeholder={
            isOwner
              ? "Owners cannot review their own listing"
              : "How was the lighting, sound isolation and host support?"
          }
          aria-label="Your review"
          className="mt-3 bg-background"
        />

        {error && <p className="mt-2 text-xs text-destructive">{error}</p>}

        <div className="mt-3 flex items-center justify-between gap-4">
          <span className="text-xs text-muted-foreground">
            {comment.length}/1000
          </span>
          <Button
            type="submit"
            disabled={pending || !user || isOwner}
            className="gap-2 bg-[#C87545] text-white hover:bg-[#B66538]"
          >
            {pending && <Loader2 size={15} className="animate-spin" />}
            Post review
          </Button>
        </div>
      </form>

      <div className="mt-6 space-y-4">
        {loading ? (
          Array.from({ length: 3 }).map((_, index) => (
            <div
              key={index}
              className="h-24 animate-pulse rounded-xl border border-border bg-muted/40"
            />
          ))
        ) : reviews.length === 0 ? (
          <div className="rounded-xl border border-dashed border-border px-6 py-10 text-center">
            <p className="text-sm font-medium">No reviews yet</p>
            <p className="mt-1 text-sm text-muted-foreground">
              Be the first to share how this space worked for your project.
            </p>
          </div>
        ) : (
          reviews.map((review) => {
            const mine = user && review.userId === user.id;
            return (
              <article
                key={review._id}
                className="rounded-xl border border-border bg-card p-5"
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <span className="flex size-9 items-center justify-center rounded-full bg-[#C87545]/15 text-sm font-semibold text-[#C87545]">
                      {(review.userName || "?").charAt(0).toUpperCase()}
                    </span>
                    <div>
                      <p className="text-sm font-semibold">
                        {review.userName || "Anonymous"}
                      </p>
                      <p className="text-xs text-muted-foreground">
                        {timeAgo(review.createdAt)}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-3">
                    <div
                      className="flex items-center gap-0.5"
                      aria-label={`${review.rating} out of 5 stars`}
                    >
                      {[1, 2, 3, 4, 5].map((star) => (
                        <Star
                          key={star}
                          size={14}
                          className={
                            star <= review.rating
                              ? "fill-[#C87545] text-[#C87545]"
                              : "text-muted-foreground"
                          }
                        />
                      ))}
                    </div>

                    {mine && (
                      <button
                        type="button"
                        onClick={() => setDeleteTarget(review)}
                        aria-label="Delete your review"
                        className="text-muted-foreground transition-colors hover:text-destructive"
                      >
                        <Trash2 size={15} />
                      </button>
                    )}
                  </div>
                </div>

                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                  {review.comment}
                </p>
              </article>
            );
          })
        )}
      </div>

      <ConfirmDialog
        open={Boolean(deleteTarget)}
        onOpenChange={(next) => {
          if (!next) setDeleteTarget(null);
        }}
        title="Delete your review?"
        description="This removes the review and recalculates the studio's rating. This can't be undone."
        confirmLabel="Delete review"
        destructive
        pending={deleting}
        onConfirm={() => void handleDelete()}
      />
    </section>
  );
}
