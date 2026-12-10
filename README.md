# StudioSpace — Creative Workspace Marketplace

**Discover, Book & Share Creative Spaces.**

StudioSpace is a peer-to-peer marketplace where creators can discover, explore, and book creative workspaces. From photography studios and film stages to podcast rooms and music suites, StudioSpace connects creative professionals with the perfect spaces for their projects.

🌐 **Live Website:** https://studiospace-client-yhqs.vercel.app/

## ✨ Key Features

- **User Authentication:** Secure registration and login with Better Auth, including social authentication.
- **Explore Studios:** Browse creative workspaces with categories, locations, pricing, and ratings.
- **Studio Management:** Authenticated users can add, update, and delete their own studio listings.
- **Studio Details:** View detailed studio information, amenities, host information, and customer reviews.
- **Booking System:** Book creative spaces and manage reservations from a personalized dashboard.
- **Wishlist:** Save favorite studios for future reference.
- **Responsive Design:** Fully responsive interface for desktop, tablet, and mobile devices.
- **Dark/Light Mode:** Switch between light and dark themes.
- **Toast Notifications:** Get clear feedback for authentication, booking, and CRUD operations.

## 🛠️ Technology Stack

**Frontend:**
- Next.js 16 (App Router)
- React 19
- TypeScript
- Tailwind CSS 4
- shadcn/ui
- Lucide React

**Backend & Database:**
- Node.js
- Express.js
- MongoDB

**Authentication & Other Tools:**
- Better Auth
- MongoDB Adapter
- Sonner (Toast Notifications)
- Vercel (Deployment)
- Git & GitHub

## ⚙️ Local Installation & Setup

Follow these steps to run StudioSpace locally.

### 1. Clone the Repository

```bash
git clone YOUR_CLIENT_GITHUB_REPOSITORY_URL
```

### 2. Navigate to the Project Directory

```bash
cd studiospace-client
```

### 3. Install Dependencies

```bash
npm install
```

### 4. Configure Environment Variables

Create a `.env.local` file in the project root:

```env
BACKEND_URL=http://localhost:5000
```

Configure any additional authentication and provider environment variables required by your local setup.

### 5. Start the Development Server

```bash
npm run dev
```

### 6. Open in Your Browser

Visit:

```text
http://localhost:3000
```

**Note:** The StudioSpace backend must also be running locally for API-dependent features to work.

## 🔐 Examiner Test Credentials

Use the following credentials to explore the authenticated features.

| Field | Credentials |
|---|---|
| Email | YOUR_EXAMINER_TEST_EMAIL |
| Password | YOUR_EXAMINER_TEST_PASSWORD |

*Please replace these placeholders with your actual test account credentials before submission.*

## 🚀 Deployment

The client application is deployed on Vercel.

**Live URL:** https://studiospace-client-yhqs.vercel.app/

## 👨‍💻 Developer

**Suvo Dev Nath**

- GitHub: https://github.com/suvonath
- LinkedIn: https://www.linkedin.com/in/iamsuvodevnath/

---

*StudioSpace — Empowering creators with spaces to create, collaborate, and innovate.*
