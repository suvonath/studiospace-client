"use client";

import { useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { ImagePlus, Loader2, Plus, X } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { api, errorMessage } from "@/lib/api";
import { STUDIO_CATEGORIES, type Studio, type StudioInput } from "@/types/studio";

const IMGBB_KEY = process.env.NEXT_PUBLIC_IMGBB_KEY || "";

type FieldErrors = Partial<
  Record<
    | "title"
    | "category"
    | "hourlyRate"
    | "securityDeposit"
    | "maxCapacity"
    | "location"
    | "imageUrl"
    | "amenities"
    | "overview",
    string
  >
>;

interface Props {
  /** Present when editing an existing listing. */
  studio?: Studio;
}

export default function StudioForm({ studio }: Props) {
  const router = useRouter();
  const isEditing = Boolean(studio);

  const [title, setTitle] = useState(studio?.title ?? "");
  const [category, setCategory] = useState<string>(
    studio?.category ?? STUDIO_CATEGORIES[0],
  );
  const [hourlyRate, setHourlyRate] = useState(
    studio ? String(studio.hourlyRate) : "",
  );
  const [securityDeposit, setSecurityDeposit] = useState(
    studio?.securityDeposit ? String(studio.securityDeposit) : "",
  );
  const [maxCapacity, setMaxCapacity] = useState(
    studio ? String(studio.maxCapacity) : "",
  );
  const [location, setLocation] = useState(studio?.location ?? "");
  const [imageUrl, setImageUrl] = useState(studio?.imageUrl ?? "");
  const [overview, setOverview] = useState(studio?.overview ?? "");
  const [amenities, setAmenities] = useState<string[]>(
    studio?.amenities ?? [],
  );
  const [amenityDraft, setAmenityDraft] = useState("");

  const [errors, setErrors] = useState<FieldErrors>({});
  const [pending, setPending] = useState(false);
  const [uploading, setUploading] = useState(false);

  const clearError = (field: keyof FieldErrors) =>
    setErrors((prev) => ({ ...prev, [field]: undefined }));

  const addAmenity = () => {
    const value = amenityDraft.trim();
    if (!value) return;
    if (amenities.length >= 20) {
      toast.error("You can list up to 20 amenities");
      return;
    }
    if (amenities.some((item) => item.toLowerCase() === value.toLowerCase())) {
      setAmenityDraft("");
      return;
    }
    setAmenities((prev) => [...prev, value]);
    setAmenityDraft("");
    clearError("amenities");
  };

  const removeAmenity = (value: string) =>
    setAmenities((prev) => prev.filter((item) => item !== value));

  const handleUpload = async (file: File) => {
    if (!IMGBB_KEY) {
      toast.error("Image upload is not configured — paste an image URL instead");
      return;
    }

    if (!file.type.startsWith("image/")) {
      toast.error("Please choose an image file");
      return;
    }
    if (file.size > 5 * 1024 * 1024) {
      toast.error("Image must be smaller than 5 MB");
      return;
    }

    setUploading(true);
    try {
      const form = new FormData();
      form.append("image", file);

      const response = await fetch(
        `https://api.imgbb.com/1/upload?key=${IMGBB_KEY}`,
        { method: "POST", body: form },
      );
      const payload = (await response.json()) as {
        success?: boolean;
        data?: { url?: string };
        error?: { message?: string };
      };

      if (!response.ok || !payload.success || !payload.data?.url) {
        throw new Error(payload.error?.message ?? "Upload failed");
      }

      setImageUrl(payload.data.url);
      clearError("imageUrl");
      toast.success("Image uploaded");
    } catch (error) {
      toast.error(
        errorMessage(error, "Upload failed — paste an image URL instead"),
      );
    } finally {
      setUploading(false);
    }
  };

  const validate = (): FieldErrors => {
    const next: FieldErrors = {};

    if (title.trim().length < 3) next.title = "Title must be at least 3 characters";
    if (title.trim().length > 80) next.title = "Title must be 80 characters or fewer";

    const rate = Number(hourlyRate);
    if (!hourlyRate || Number.isNaN(rate) || rate <= 0) {
      next.hourlyRate = "Enter an hourly rate greater than 0";
    }

    if (securityDeposit) {
      const deposit = Number(securityDeposit);
      if (Number.isNaN(deposit) || deposit < 0) {
        next.securityDeposit = "Deposit must be 0 or more";
      }
    }

    const capacity = Number(maxCapacity);
    if (!maxCapacity || !Number.isInteger(capacity) || capacity < 1) {
      next.maxCapacity = "Enter a whole number of at least 1";
    }

    if (location.trim().length < 3) {
      next.location = "Location must be at least 3 characters";
    }

    if (!imageUrl.trim()) {
      next.imageUrl = "Add an image URL or upload a photo";
    } else if (!/^https?:\/\/\S+$/i.test(imageUrl.trim())) {
      next.imageUrl = "Enter a valid URL starting with http:// or https://";
    }

    if (amenities.length === 0) {
      next.amenities = "Add at least one amenity";
    }

    if (overview.trim().length < 20) {
      next.overview = "Overview must be at least 20 characters";
    }

    return next;
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const nextErrors = validate();
    setErrors(nextErrors);
    if (Object.values(nextErrors).some(Boolean)) {
      toast.error("Please fix the highlighted fields");
      return;
    }

    const body: StudioInput = {
      title: title.trim(),
      category,
      hourlyRate: Number(hourlyRate),
      maxCapacity: Number(maxCapacity),
      location: location.trim(),
      imageUrl: imageUrl.trim(),
      amenities,
      overview: overview.trim(),
      ...(securityDeposit ? { securityDeposit: Number(securityDeposit) } : {}),
    };

    setPending(true);
    try {
      if (isEditing && studio) {
        await api(`/api/studios/${studio._id}`, {
          method: "PUT",
          body,
        });
        toast.success("Listing updated");
        router.push(`/studios/${studio._id}`);
      } else {
        const res = await api<{ data: Studio }>("/api/studios", {
          method: "POST",
          body,
        });
        toast.success("Studio published");
        router.push(`/studios/${res.data._id}`);
      }
      router.refresh();
    } catch (error) {
      toast.error(errorMessage(error, "Could not save the listing"));
      setPending(false);
    }
  };

  const fieldClass = (field: keyof FieldErrors) =>
    errors[field] ? "border-destructive aria-invalid:border-destructive" : "";

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-6">
      {/* Title */}
      <div>
        <label htmlFor="studio-title" className="mb-1.5 block text-sm font-medium">
          Studio name
        </label>
        <Input
          id="studio-title"
          value={title}
          onChange={(event) => {
            setTitle(event.target.value);
            clearError("title");
          }}
          placeholder="e.g. Sunlit Photo Loft"
          aria-invalid={Boolean(errors.title)}
          className={`bg-background ${fieldClass("title")}`}
        />
        {errors.title && (
          <p className="mt-1.5 text-xs text-destructive">{errors.title}</p>
        )}
      </div>

      {/* Category */}
      <fieldset>
        <legend className="mb-1.5 block text-sm font-medium">Category</legend>
        <div className="flex flex-wrap gap-2">
          {STUDIO_CATEGORIES.map((option) => (
            <button
              key={option}
              type="button"
              onClick={() => {
                setCategory(option);
                clearError("category");
              }}
              aria-pressed={category === option}
              className={`rounded-full border px-3.5 py-1.5 text-sm font-medium transition-colors ${
                category === option
                  ? "border-[#C87545] bg-[#C87545] text-white"
                  : "border-border bg-background text-muted-foreground hover:border-[#C87545] hover:text-[#C87545]"
              }`}
            >
              {option}
            </button>
          ))}
        </div>
        {errors.category && (
          <p className="mt-1.5 text-xs text-destructive">{errors.category}</p>
        )}
      </fieldset>

      {/* Rates */}
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-3">
        <div>
          <label htmlFor="studio-rate" className="mb-1.5 block text-sm font-medium">
            Hourly rate (USD)
          </label>
          <Input
            id="studio-rate"
            type="number"
            min={1}
            step="1"
            value={hourlyRate}
            onChange={(event) => {
              setHourlyRate(event.target.value);
              clearError("hourlyRate");
            }}
            placeholder="45"
            aria-invalid={Boolean(errors.hourlyRate)}
            className={`bg-background ${fieldClass("hourlyRate")}`}
          />
          {errors.hourlyRate && (
            <p className="mt-1.5 text-xs text-destructive">
              {errors.hourlyRate}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="studio-deposit" className="mb-1.5 block text-sm font-medium">
            Deposit (USD) <span className="text-muted-foreground">optional</span>
          </label>
          <Input
            id="studio-deposit"
            type="number"
            min={0}
            step="1"
            value={securityDeposit}
            onChange={(event) => {
              setSecurityDeposit(event.target.value);
              clearError("securityDeposit");
            }}
            placeholder="200"
            aria-invalid={Boolean(errors.securityDeposit)}
            className={`bg-background ${fieldClass("securityDeposit")}`}
          />
          {errors.securityDeposit && (
            <p className="mt-1.5 text-xs text-destructive">
              {errors.securityDeposit}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="studio-capacity" className="mb-1.5 block text-sm font-medium">
            Max capacity
          </label>
          <Input
            id="studio-capacity"
            type="number"
            min={1}
            step="1"
            value={maxCapacity}
            onChange={(event) => {
              setMaxCapacity(event.target.value);
              clearError("maxCapacity");
            }}
            placeholder="12"
            aria-invalid={Boolean(errors.maxCapacity)}
            className={`bg-background ${fieldClass("maxCapacity")}`}
          />
          {errors.maxCapacity && (
            <p className="mt-1.5 text-xs text-destructive">
              {errors.maxCapacity}
            </p>
          )}
        </div>
      </div>

      {/* Location */}
      <div>
        <label htmlFor="studio-location" className="mb-1.5 block text-sm font-medium">
          Location
        </label>
        <Input
          id="studio-location"
          value={location}
          onChange={(event) => {
            setLocation(event.target.value);
            clearError("location");
          }}
          placeholder="Neighbourhood, city"
          aria-invalid={Boolean(errors.location)}
          className={`bg-background ${fieldClass("location")}`}
        />
        {errors.location && (
          <p className="mt-1.5 text-xs text-destructive">{errors.location}</p>
        )}
      </div>

      {/* Image */}
      <div>
        <label htmlFor="studio-image" className="mb-1.5 block text-sm font-medium">
          Cover image URL
        </label>
        <div className="flex gap-2">
          <Input
            id="studio-image"
            type="url"
            value={imageUrl}
            onChange={(event) => {
              setImageUrl(event.target.value);
              clearError("imageUrl");
            }}
            placeholder="https://images.unsplash.com/…"
            aria-invalid={Boolean(errors.imageUrl)}
            className={`bg-background ${fieldClass("imageUrl")}`}
          />
          {IMGBB_KEY && (
            <label
              className={`flex h-9 shrink-0 cursor-pointer items-center gap-1.5 rounded-lg border border-border px-3 text-sm font-medium transition-colors hover:bg-muted ${
                uploading ? "pointer-events-none opacity-60" : ""
              }`}
            >
              {uploading ? (
                <Loader2 size={15} className="animate-spin" />
              ) : (
                <ImagePlus size={15} />
              )}
              {uploading ? "Uploading…" : "Upload"}
              <input
                type="file"
                accept="image/*"
                className="sr-only"
                onChange={(event) => {
                  const file = event.target.files?.[0];
                  if (file) void handleUpload(file);
                  event.target.value = "";
                }}
              />
            </label>
          )}
        </div>
        {errors.imageUrl && (
          <p className="mt-1.5 text-xs text-destructive">{errors.imageUrl}</p>
        )}
        {!IMGBB_KEY && (
          <p className="mt-1.5 text-xs text-muted-foreground">
            Paste a direct link to your studio photo.
          </p>
        )}

        {imageUrl && /^https?:\/\/\S+$/i.test(imageUrl.trim()) && (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={imageUrl}
            alt="Studio cover preview"
            className="mt-3 aspect-[16/9] w-full max-w-md rounded-lg border border-border object-cover"
          />
        )}
      </div>

      {/* Amenities */}
      <fieldset>
        <legend className="mb-1.5 block text-sm font-medium">Amenities</legend>
        <div className="flex gap-2">
          <Input
            value={amenityDraft}
            onChange={(event) => {
              setAmenityDraft(event.target.value);
              clearError("amenities");
            }}
            onKeyDown={(event) => {
              if (event.key === "Enter") {
                event.preventDefault();
                addAmenity();
              }
            }}
            placeholder="Type an amenity and press Enter"
            aria-label="Add an amenity"
            className="bg-background"
          />
          <Button
            type="button"
            variant="outline"
            onClick={addAmenity}
            className="shrink-0"
          >
            <Plus size={15} />
          </Button>
        </div>

        {amenities.length > 0 && (
          <ul className="mt-3 flex flex-wrap gap-2">
            {amenities.map((amenity) => (
              <li
                key={amenity}
                className="flex items-center gap-1.5 rounded-full border border-border bg-muted px-3 py-1 text-sm"
              >
                {amenity}
                <button
                  type="button"
                  onClick={() => removeAmenity(amenity)}
                  aria-label={`Remove ${amenity}`}
                  className="text-muted-foreground transition-colors hover:text-destructive"
                >
                  <X size={13} />
                </button>
              </li>
            ))}
          </ul>
        )}

        {errors.amenities && (
          <p className="mt-1.5 text-xs text-destructive">{errors.amenities}</p>
        )}
      </fieldset>

      {/* Overview */}
      <div>
        <label htmlFor="studio-overview" className="mb-1.5 block text-sm font-medium">
          Overview
        </label>
        <Textarea
          id="studio-overview"
          rows={5}
          maxLength={2000}
          value={overview}
          onChange={(event) => {
            setOverview(event.target.value);
            clearError("overview");
          }}
          placeholder="Describe the lighting, acoustics, access and what makes this space work for creators…"
          aria-invalid={Boolean(errors.overview)}
          className={`bg-background ${fieldClass("overview")}`}
        />
        <div className="mt-1.5 flex items-center justify-between">
          <span className="text-xs text-muted-foreground">
            {overview.length}/2000 · minimum 20 characters
          </span>
          {errors.overview && (
            <span className="text-xs text-destructive">{errors.overview}</span>
          )}
        </div>
      </div>

      <div className="flex flex-col-reverse gap-3 border-t border-border pt-6 sm:flex-row sm:justify-end">
        <Button
          type="button"
          variant="outline"
          onClick={() => router.back()}
          disabled={pending}
        >
          Cancel
        </Button>
        <Button
          type="submit"
          disabled={pending}
          className="gap-2 bg-[#C87545] px-6 text-white hover:bg-[#B66538]"
        >
          {pending && <Loader2 size={15} className="animate-spin" />}
          {isEditing ? "Save changes" : "Publish studio"}
        </Button>
      </div>
    </form>
  );
}
