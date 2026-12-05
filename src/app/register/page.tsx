"use client";

import { Suspense, useState, type FormEvent } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { toast } from "sonner";
import { Check, Eye, EyeOff, Loader2, UserPlus, X } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useAuth } from "@/providers/auth-provider";
import { GoogleButton } from "@/components/auth/google-button";
import { errorMessage } from "@/lib/api";
import { validateEmail, validateName, validatePassword } from "@/lib/validation";

type FieldErrors = {
  name?: string;
  email?: string;
  photoUrl?: string;
  password?: string;
};

function Rule({ passed, children }: { passed: boolean; children: React.ReactNode }) {
  return (
    <li
      className={`flex items-center gap-1.5 text-xs transition-colors ${
        passed ? "text-emerald-600 dark:text-emerald-400" : "text-muted-foreground"
      }`}
    >
      {passed ? <Check size={13} /> : <X size={13} />}
      {children}
    </li>
  );
}

function validatePhotoUrl(value: string): string | undefined {
  const trimmed = value.trim();
  if (!trimmed) return undefined;
  if (!/^https?:\/\/\S+$/i.test(trimmed)) {
    return "Enter a valid http:// or https:// photo URL.";
  }
  return undefined;
}

function RegisterForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { register } = useAuth();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [photoUrl, setPhotoUrl] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [errors, setErrors] = useState<FieldErrors>({});
  const [pending, setPending] = useState(false);

  const nextPath = searchParams.get("next") || "/";

  const hasUppercase = /[A-Z]/.test(password);
  const hasLowercase = /[a-z]/.test(password);
  const hasMinLength = password.length >= 6;

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const nextErrors: FieldErrors = {};
    const nameError = validateName(name);
    const emailError = validateEmail(email);
    const photoError = validatePhotoUrl(photoUrl);
    const passwordError = validatePassword(password);

    if (nameError) nextErrors.name = nameError;
    if (emailError) nextErrors.email = emailError;
    if (photoError) nextErrors.photoUrl = photoError;
    if (passwordError) nextErrors.password = passwordError;

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    setPending(true);
    try {
      const payload: {
        name: string;
        email: string;
        password: string;
        image?: string;
      } = {
        name: name.trim(),
        email: email.trim(),
        password,
      };
      if (photoUrl.trim()) {
        payload.image = photoUrl.trim();
      }

      const user = await register(payload);
      toast.success(
        `Account created for ${user?.name || user?.email || email.trim()}. Please sign in.`
      );
      const loginTarget =
        nextPath !== "/" ? `/login?next=${encodeURIComponent(nextPath)}` : "/login";
      router.push(loginTarget);
      router.refresh();
    } catch (error) {
      toast.error(errorMessage(error, "Could not create your account"));
      setPending(false);
    }
  };

  const clearError = (field: keyof FieldErrors) =>
    setErrors((prev) => ({ ...prev, [field]: undefined }));

  return (
    <div className="mx-auto w-full max-w-md px-5 py-16 sm:px-8">
      <p className="text-xs font-semibold uppercase tracking-widest text-[#C87545]">
        Join the marketplace
      </p>
      <h1 className="mt-2 font-heading text-3xl font-bold tracking-tight sm:text-4xl">
        Create your account
      </h1>
      <p className="mt-3 text-sm text-muted-foreground">
        List your studio, book production spaces and keep every reservation in
        one place.
      </p>

      <form onSubmit={handleSubmit} noValidate className="mt-8 space-y-5">
        <div>
          <label
            htmlFor="name"
            className="mb-1.5 block text-sm font-medium text-foreground"
          >
            Full name
          </label>
          <Input
            id="name"
            type="text"
            autoComplete="name"
            placeholder="Alex Rivera"
            value={name}
            onChange={(event) => {
              setName(event.target.value);
              clearError("name");
            }}
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? "name-error" : undefined}
            className="bg-background"
          />
          {errors.name && (
            <p id="name-error" className="mt-1.5 text-xs text-destructive">
              {errors.name}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="email"
            className="mb-1.5 block text-sm font-medium text-foreground"
          >
            Email address
          </label>
          <Input
            id="email"
            type="email"
            autoComplete="email"
            placeholder="you@studio.com"
            value={email}
            onChange={(event) => {
              setEmail(event.target.value);
              clearError("email");
            }}
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? "email-error" : undefined}
            className="bg-background"
          />
          {errors.email && (
            <p id="email-error" className="mt-1.5 text-xs text-destructive">
              {errors.email}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="photoUrl"
            className="mb-1.5 block text-sm font-medium text-foreground"
          >
            Photo URL
          </label>
          <Input
            id="photoUrl"
            type="url"
            placeholder="https://example.com/avatar.jpg"
            value={photoUrl}
            onChange={(event) => {
              setPhotoUrl(event.target.value);
              clearError("photoUrl");
            }}
            aria-invalid={Boolean(errors.photoUrl)}
            aria-describedby={errors.photoUrl ? "photo-error" : undefined}
            className="bg-background"
          />
          {errors.photoUrl && (
            <p id="photo-error" className="mt-1.5 text-xs text-destructive">
              {errors.photoUrl}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="password"
            className="mb-1.5 block text-sm font-medium text-foreground"
          >
            Password
          </label>
          <div className="relative">
            <Input
              id="password"
              type={showPassword ? "text" : "password"}
              autoComplete="new-password"
              placeholder="Create a password"
              value={password}
              onChange={(event) => {
                setPassword(event.target.value);
                clearError("password");
              }}
              aria-invalid={Boolean(errors.password)}
              aria-describedby="password-rules"
              className="bg-background pr-11"
            />
            <button
              type="button"
              onClick={() => setShowPassword((value) => !value)}
              aria-label={showPassword ? "Hide password" : "Show password"}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground transition-colors hover:text-foreground"
            >
              {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
            </button>
          </div>

          <ul id="password-rules" className="mt-2 space-y-1">
            <Rule passed={hasMinLength}>At least 6 characters</Rule>
            <Rule passed={hasUppercase}>One uppercase letter</Rule>
            <Rule passed={hasLowercase}>One lowercase letter</Rule>
          </ul>

          {errors.password && (
            <p className="mt-1.5 text-xs text-destructive">{errors.password}</p>
          )}
        </div>

        <Button
          type="submit"
          disabled={pending}
          className="w-full gap-2 bg-[#C87545] py-5 text-white hover:bg-[#B66538]"
        >
          {pending ? (
            <Loader2 className="animate-spin" size={17} />
          ) : (
            <UserPlus size={17} />
          )}
          {pending ? "Creating account…" : "Create account"}
        </Button>
      </form>

      <div className="my-7 flex items-center gap-4">
        <span className="h-px flex-1 bg-border" />
        <span className="text-xs uppercase tracking-wider text-muted-foreground">
          or
        </span>
        <span className="h-px flex-1 bg-border" />
      </div>

      <GoogleButton callbackURL={nextPath} label="Sign up with Google" />

      <p className="mt-8 text-center text-sm text-muted-foreground">
        Already have an account?{" "}
        <Link
          href={`/login${nextPath !== "/" ? `?next=${encodeURIComponent(nextPath)}` : ""}`}
          className="font-medium text-[#C87545] hover:underline"
        >
          Sign in
        </Link>
      </p>
    </div>
  );
}

export default function RegisterPage() {
  return (
    <Suspense
      fallback={
        <div className="mx-auto w-full max-w-md px-5 py-16 sm:px-8">
          <div className="h-9 w-56 animate-pulse rounded bg-muted" />
          <div className="mt-3 h-4 w-full animate-pulse rounded bg-muted" />
          <div className="mt-2 h-4 w-2/3 animate-pulse rounded bg-muted" />
        </div>
      }
    >
      <RegisterForm />
    </Suspense>
  );
}