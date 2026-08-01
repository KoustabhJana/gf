# Codebase Analysis

## 1. Project Overview & Purpose
The current codebase in this repository is designed as a **highly interactive, artistic, and romantic web-based scrapbook**. 
It appears to be a personalized website dedicated to a significant other (specifically referencing "Happy Girlfriend's Day"). The application focuses heavily on aesthetics, animations, smooth scrolling, and visual storytelling.

## 2. Technology Stack
The project is a modern Single Page Application (SPA) built with the following core technologies:
*   **Framework & Build Tool:** React 18 with TypeScript, bundled via Vite.
*   **Styling:** Tailwind CSS, heavily customized in `tailwind.config.js` with romantic themes (colors like `crimson`, `vibrantPink`, `cream`) and decorative fonts (`Great Vibes`, `Quicksand`, `Patrick Hand`).
*   **Animation & Interactions:** 
    *   **GSAP (GreenSock) & ScrollTrigger:** Used for complex, scroll-linked animations and fading elements.
    *   **Framer Motion:** Used for declarative UI animations and transitions.
    *   **Lenis:** Implemented in `App.tsx` for fluid, custom smooth-scrolling physics.
    *   **Canvas Confetti:** Used for celebratory particle effects (likely in the Finale or Certificate sections).

## 3. Architecture & File Structure
The codebase is structured intuitively, separating data, hooks, and UI components:

*   **`src/App.tsx`:** The central orchestrator. It initializes the smooth scrolling (Lenis) and global GSAP scroll triggers, and sequentially renders the scrapbook sections (Hero, FavoritePerson, Bouquets, LoveLetter, PolaroidCollage, Certificate, and Finale).
*   **`src/data/data.ts`:** A centralized content file. It holds all the textual content, Pexels image placeholder URLs, and configuration data for the various sections. This makes updating the scrapbook content completely decoupled from the UI logic.
*   **`src/hooks/`:** Contains utility hooks for animations and state:
    *   `useInView.ts` & `useScrollProgress.ts`: For triggering animations when elements enter the viewport.
    *   `usePrefersReducedMotion.ts`: An accessibility hook to disable heavy animations for users who prefer reduced motion.
    *   `useCountdown.ts`: Likely for a timed reveal or event.
*   **`src/components/`:** Divided into logical sub-directories:
    *   **`scrapbook/`:** The main thematic sections of the site (e.g., `HeroSection.tsx`, `FavoritePerson.tsx`, `Certificate.tsx`).
    *   **`ambient/`:** Background and atmospheric effects (e.g., `CursorGlow.tsx`, `FloatingPetals.tsx`, `ParticleField.tsx`).
    *   **`primitives/`:** Reusable UI building blocks with built-in animations (e.g., `Reveal.tsx`, `SplitText.tsx`, `SmartImage.tsx`).

## 4. Note on Global Design Rules
This specific codebase is an artistic, animated project heavily utilizing gradients, floating elements, custom cursors, and rounded elements. It structurally contrasts with a "high-density utility application" standard, fulfilling a completely different, presentational use case.
