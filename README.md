# StudioSpace — Peer-to-Peer Creative Workspace & Production Studio Sharing Platform

**Live Site URL:** `https://your-studiospace-live-url.vercel.app`

## Key Features & Overview
- **Creative Studio Marketplace:** Discover, search, and filter photography cyc walls, film/sound stages, podcast lounges, music suites, and art workshops.
- **Real-Time Slot Booking & Conflict Prevention:** Book hourly studio sessions with overlap validation against existing reservations and instant status tracking (`Pending`, `Confirmed`, `Completed`, `Cancelled`).
- **Host Listing Management:** Create, update, and delete owned studio listings with confirmation modals and read-only host metadata.
- **PDF Booking Invoice & Saved Wishlist:** Download formatted PDF booking invoices with `jsPDF` and save favorite spaces to a MongoDB-backed wishlist.
- **Light/Dark Theme & Responsive UI:** Full theme switching with `next-themes`, `Sonner` toast notifications, branded loading skeletons, and custom `404` page.

## Tech Stack
- **Frontend:** Next.js (App Router), TypeScript, Tailwind CSS, Shadcn UI, Lucide React, Sonner, jsPDF
- **Authentication & Security:** Better Auth (MongoDB Adapter), JWT with HTTPOnly Cookies
- **Backend & Database:** Express.js, MongoDB Atlas

## Local Setup Steps
1. **Clone repositories:**
   ```bash
   git clone <client-repo-url> studiospace-client
   git clone <server-repo-url> studiospace-server