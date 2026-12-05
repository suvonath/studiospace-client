"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { toast } from "sonner";
import {
  Aperture,
  Heart,
  LayoutDashboard,
  LogOut,
  Menu,
  Moon,
  Plus,
  Sun,
} from "lucide-react";

import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
  DropdownMenuGroup,
} from "@/components/ui/dropdown-menu";

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button, buttonVariants } from "@/components/ui/button";
import { useAuth } from "@/providers/auth-provider";
import { useTheme } from "next-themes";

const navigationLinks = [
  { name: "Home", href: "/" },
  { name: "Explore Studios", href: "/studios" },
  { name: "How It Works", href: "/how-it-works" },
  { name: "About Us", href: "/about-us" },
];

const accountLinks = [
  { name: "Dashboard", href: "/dashboard", icon: LayoutDashboard },
  { name: "My Listings", href: "/my-listings", icon: LayoutDashboard },
  { name: "My Bookings", href: "/my-bookings", icon: Heart },
  { name: "Add Studio", href: "/add-studio", icon: Plus },
];

function initials(name: string, email: string): string {
  const source = name.trim() || email;

  return source
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part.charAt(0).toUpperCase())
    .join("");
}

function getUserAvatarUrl(user: unknown): string | undefined {
  if (!user || typeof user !== "object") return undefined;
  const record = user as Record<string, unknown>;
  const candidate =
    typeof record.image === "string" && record.image.trim()
      ? record.image.trim()
      : typeof record.photoURL === "string" && record.photoURL.trim()
        ? record.photoURL.trim()
        : undefined;
  return candidate;
}

function ThemeToggle({ className }: { className?: string }) {
  const { resolvedTheme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  const isDark = mounted && resolvedTheme === "dark";

  useEffect(() => {
    queueMicrotask(() => setMounted(true));
  }, []);

  return (
    <button
      type="button"
      aria-label={isDark ? "Switch to light theme" : "Switch to dark theme"}
      onClick={() => setTheme(isDark ? "light" : "dark")}
      className={
        className ??
        "flex size-9 items-center justify-center rounded-lg border border-border text-muted-foreground transition-colors hover:border-[#C87545] hover:text-[#C87545]"
      }
    >
      {isDark ? <Sun size={17} /> : <Moon size={17} />}
    </button>
  );
}

export default function Navbar() {
  const pathname = usePathname();
  const router = useRouter();
  const { user, loading, logout } = useAuth();

  const avatarUrl = getUserAvatarUrl(user);

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  const handleLogout = async () => {
    try {
      await logout();
      toast.success("Signed out successfully");
      router.push("/");
    } catch (error) {
      console.error("Logout failed:", error);
      toast.error("Could not sign out. Please try again.");
    }
  };

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border bg-background/95 backdrop-blur-md">
      <div className="mx-auto flex h-18 max-w-7xl items-center justify-between px-6 sm:px-8 lg:px-10">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2.5">
          <span className="flex size-9 items-center justify-center rounded-lg bg-primary text-primary-foreground">
            <Aperture size={21} />
          </span>

          <span className="font-heading text-xl font-bold tracking-tight">
            Studio<span className="text-[#C87545]">Space</span>
          </span>
        </Link>

        {/* Desktop Navigation */}
        <nav
          aria-label="Main navigation"
          className="hidden items-center gap-8 lg:flex"
        >
          {navigationLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`text-sm font-medium transition-colors hover:text-[#C87545] ${
                isActive(link.href) ? "text-[#C87545]" : "text-muted-foreground"
              }`}
            >
              {link.name}
            </Link>
          ))}
        </nav>

        {/* Desktop Actions */}
        <div className="hidden items-center gap-3 lg:flex">
          <ThemeToggle />

          {!loading && !user && (
            <>
              <Button variant="ghost" asChild>
                <Link href="/login">Login</Link>
              </Button>

              <Button
                asChild
                className="bg-[#C87545] text-white hover:bg-[#B66538]"
              >
                <Link href="/register">Get Started</Link>
              </Button>
            </>
          )}

          {!loading && user && (
            <DropdownMenu>
              <DropdownMenuTrigger
                aria-label="Open account menu"
                className="flex size-9 items-center justify-center rounded-full border border-border outline-none transition-colors hover:border-[#C87545]"
              >
                <Avatar className="size-8">
                  {avatarUrl && (
                    <AvatarImage
                      src={avatarUrl}
                      alt={user.name || user.email}
                      className="object-cover"
                      onError={() => {
                        console.warn("Avatar image failed to load:", avatarUrl);
                      }}
                    />
                  )}

                  <AvatarFallback className="bg-[#C87545] text-xs font-semibold text-white">
                    {initials(user.name, user.email)}
                  </AvatarFallback>
                </Avatar>
              </DropdownMenuTrigger>

              <DropdownMenuContent align="end" className="w-60">
                <DropdownMenuGroup>
                  {accountLinks.map((link) => (
                    <DropdownMenuItem
                      key={link.href}
                      render={
                        <Link
                          href={link.href}
                          className="flex items-center gap-2.5"
                        />
                      }
                    >
                      <link.icon size={15} />
                      {link.name}
                    </DropdownMenuItem>
                  ))}
                </DropdownMenuGroup>

                <DropdownMenuSeparator />

                <DropdownMenuItem
                  onClick={() => {
                    console.log("Sign out clicked");
                    void handleLogout();
                  }}
                  className="gap-2.5 text-destructive focus:text-destructive"
                >
                  <LogOut size={15} />
                  Sign out
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          )}
        </div>

        {/* Mobile Navigation */}
        <div className="flex items-center gap-2 lg:hidden">
          <ThemeToggle className="flex size-9 items-center justify-center rounded-lg border border-border text-muted-foreground transition-colors hover:border-[#C87545] hover:text-[#C87545]" />

          <Sheet>
            <SheetTrigger
              render={
                <Button
                  variant="outline"
                  size="icon"
                  aria-label="Open navigation menu"
                />
              }
            >
              <Menu size={21} />
            </SheetTrigger>

            <SheetContent side="right" className="w-[300px] sm:w-[360px]">
              <SheetTitle className="flex items-center gap-2 font-heading text-xl">
                <Aperture className="text-[#C87545]" size={22} />
                StudioSpace
              </SheetTitle>

              <nav
                aria-label="Mobile navigation"
                className="mt-10 flex flex-col gap-2"
              >
                {navigationLinks.map((link) => (
                  <SheetClose
                    key={link.href}
                    render={
                      <Link
                        href={link.href}
                        className={`rounded-lg px-4 py-3 text-sm font-medium transition-colors hover:bg-secondary ${
                          isActive(link.href)
                            ? "bg-secondary text-[#C87545]"
                            : "text-foreground"
                        }`}
                      />
                    }
                  >
                    {link.name}
                  </SheetClose>
                ))}
              </nav>

              <div className="mt-8 flex flex-col gap-3 border-t border-border pt-6">
                {user ? (
                  <>
                    <div className="flex items-center gap-3 px-4 pb-3">
                      <Avatar className="size-9">
                        {avatarUrl && (
                          <AvatarImage
                            src={avatarUrl}
                            alt={user.name || user.email}
                            onError={() => {
                              console.warn(
                                "Mobile avatar image failed to load:",
                                avatarUrl,
                              );
                            }}
                          />
                        )}
                        <AvatarFallback className="bg-[#C87545] text-white">
                          {initials(user.name, user.email)}
                        </AvatarFallback>
                      </Avatar>

                      <span className="truncate text-sm font-medium">
                        {user.name || user.email}
                      </span>
                    </div>

                    {accountLinks.map((link) => (
                      <SheetClose
                        key={link.href}
                        render={
                          <Link
                            href={link.href}
                            className="flex items-center gap-2.5 rounded-lg px-4 py-3 text-sm font-medium text-foreground transition-colors hover:bg-secondary"
                          />
                        }
                      >
                        <link.icon size={15} />
                        {link.name}
                      </SheetClose>
                    ))}

                    <button
                      type="button"
                      onClick={() => void handleLogout()}
                      className="mt-1 flex items-center gap-2.5 rounded-lg border border-border px-4 py-3 text-sm font-medium text-destructive transition-colors hover:bg-destructive/10"
                    >
                      <LogOut size={15} />
                      Sign out
                    </button>
                  </>
                ) : (
                  <>
                    <SheetClose
                      render={
                        <Link
                          href="/login"
                          className={buttonVariants({
                            variant: "outline",
                            className: "w-full",
                          })}
                        />
                      }
                    >
                      Login
                    </SheetClose>

                    <SheetClose
                      render={
                        <Link
                          href="/register"
                          className={buttonVariants({
                            className:
                              "w-full bg-[#C87545] text-white hover:bg-[#B66538]",
                          })}
                        />
                      }
                    >
                      Get Started
                    </SheetClose>
                  </>
                )}

                {!loading && !user && (
                  <p className="px-1 pt-1 text-xs text-muted-foreground">
                    Signed in? Your bookings and listings follow you across
                    devices.
                  </p>
                )}
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}