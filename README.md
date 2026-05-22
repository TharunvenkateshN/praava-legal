# Praava Legal — AI Operating System for Lawyers

A high-performance, meticulously designed landing page showcasing modern "YC-startup" aesthetics, advanced physics-based micro-interactions, and a flawless responsive layout.

## 🚀 Live Demo & Setup

```bash
# Clone the repository
git clone https://github.com/TharunvenkateshN/praava-legal.git
cd praava-legal

# Install dependencies
npm install

# Start the development server
npm run dev
# → http://localhost:3000
```

## ✨ Engineering & Design Highlights

### 1. Premium YC/Linear Aesthetic
The UI was explicitly engineered to match the top-tier, highly-technical design language of modern hyper-growth startups (like Linear, Vercel, and Formance).
- **Typography**: Employs a dual-font strategy using `Space Grotesk` for sharp, geometric headings and `Inter` for hyper-readable UI text.
- **True Adaptive Glassmorphism**: Cards use advanced backdrop filters and translucent borders that dynamically adapt to both Light Mode (White & Gold) and Dark Mode (Pitch Black & Gold).
- **Dynamic Laser Frame**: Features a mathematically perfect circular frame behind the right-side cascade, rendered using a 1px `radial-gradient` mask and a constantly revolving `conic-gradient` laser edge.

### 2. Physics-Based Micro-Interactions
The interface feels incredibly alive and responsive, moving beyond static CSS.
- **Framer Motion 3D Parallax**: The entire card cascade tracks mouse movement, creating a deeply immersive 3D parallax tilt effect across the Y and X axes.
- **Physics Dragging**: Cards aren't just static—users can physically grab, drag, and snap them using fluid spring physics.
- **Bulletproof Hover Expansion**: Employs robust React `onPointerEnter` state hooks (bypassing native CSS conflicts) to guarantee that cards smoothly scale up (1.05x), cast a glowing gold shadow, and expand to reveal rich contextual data trays.

### 3. Architecture & File Structure

```text
app/
  layout.tsx          # Root layout (Space Grotesk + Inter configuration)
  page.tsx            # Main Landing Page entry point
  globals.css         # Tailwind tokens & Custom Theme Variables

components/
  HeroSection.tsx     # The core split-layout with the 3D parallax cascade
  FloatingCard.tsx    # Reusable interactive card + Compound variant (Notification)
  Navbar.tsx          # Fixed transparent navigation with theme controls
  ThemeProvider.tsx   # React context for persisting Light/Dark mode
```

### 4. Advanced Component Patterns
The `FloatingCard` component uses a powerful **Compound Component** pattern to allow for highly diverse visual representations without cluttering the base API.
```tsx
// Base Usage (Billing, Tasks, Matters)
<FloatingCard 
  variant="blue" 
  icon={<Receipt />} 
  label="Billing" 
  contextualData="$14,200 pending" 
/>

// Compound Usage (Rich Notifications)
<FloatingCard.Notification
  avatarImage="👨🏽‍💼"
  senderName="John Doe"
  channelLabel="Client"
  message="Could you please review a document?"
/>
```

### 5. Flawless Dark Mode
A meticulously engineered custom theme layer inside `globals.css` that provides rich CSS variables for maximum control, bypassing simple Tailwind utility classes. The transition between Pitch Black and Pristine White is perfectly smooth.
