## 1. Technology Stack
We have selected a robust, modern stack focused on developer velocity and application performance.

### **Frontend & Mobile Infrastructure**
* **Framework:** **React Native (via Expo)** – Ensures a native-grade experience on both iOS and Android with a single codebase.
* **Language:** **TypeScript** – Provides strict type safety to reduce runtime errors and enhance code maintainability.
* **Routing:** **Expo Router** – File-based routing for seamless navigation and deep-linking capabilities.
* **Media:** **Expo Video** – High-performance video playback engine supporting fullscreen, seeking, and custom control overlays.
* **Styling:** Custom Component Architecture with **Expo Linear Gradient** and **Expo Blur** for the signature "Glassmorphism" dark-mode aesthetic.

### **Backend & Infrastructure (BaaS)**
* **Core Backend:** **Supabase** – An open-source Firebase alternative providing:
    * **PostgreSQL Database:** Relational data storage for structured lesson content.
    * **Authentication:** Secure user management (Email/Password + OAuth providers).
    * **Storage:** Hosting for user assets (avatars) and static resources.
    * **Row Level Security (RLS):** granular data protection policies.

## 2. Core Feature Modules

### **A. User Authentication & Profile**
* Secure Sign-Up/Sign-In flows.
* Password recovery workflows (Deep linking).
* User profiles with customizable avatars and "Rank" display (e.g., Knight, Queen).

### **B. Educational Content Delivery**
* **Categorized Learning:** Content organized into "Foundations," "Mechanics," and "Styles."
* **Search Engine:** Real-time filtering of categories and individual lessons.
* **Immersive Player:** Custom video player with gesture controls, skip-forward/back (15s), and distraction-free fullscreen mode.

### **C. Analytics & Gamification**
* **Progress Tracking:** Visual progress bars indicating course completion rates.
* **Currency System:** "Diamonds" earned via lesson completion to drive user retention.
* **Streak Tracking:** Analytics dashboard to monitor daily activity and watched history.

## 3. High-Level Data Schema (Supabase)

To support the features above, the database schema is structured as follows:

* `users`: Stores ID, email, display name, current rank, and total XP/Diamonds.
* `categories`: Stores grouping logic (e.g., "Alternate Picking") and thumbnail assets.
* `lessons`: Contains video URLs, descriptions, duration, and foreign key links to Categories.
* `user_progress`: A join table tracking which user has completed which lesson and their playback timestamp.
