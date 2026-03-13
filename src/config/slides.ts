/**
 * Slide copy configuration.
 *
 * Each slide has:
 * - `id`       — matches the screenshot filename in /public/screenshots/{id}.png
 * - `label`    — human-readable name shown in the UI
 * - `versions` — up to 3 copy variations for A/B testing
 *
 * 🖼️  Put your own screenshots in /public/screenshots/ and update the `id` field
 *     to match (e.g., id: "dashboard" → /public/screenshots/dashboard.png).
 *
 * The demo below uses a fictional "FocusFlow" productivity app.
 */

export interface SlideVersion {
  approach: string;
  headline: string;
  sub?: string;
}

export interface SlideConfig {
  id: string;
  label: string;
  versions: SlideVersion[];
}

export const SLIDE_COPY: SlideConfig[] = [
  {
    id: "hero",
    label: "Hero — Value Prop",
    versions: [
      { approach: "Benefit", headline: "Deep Focus\nZero Distractions", sub: "Productivity Reimagined" },
      { approach: "Outcome", headline: "Get 3× More\nDone Every Day", sub: "Productivity Reimagined" },
      { approach: "Pain Point", headline: "Stop Wasting\nYour Best Hours", sub: "Productivity Reimagined" },
    ],
  },
  {
    id: "dashboard",
    label: "Dashboard Overview",
    versions: [
      { approach: "Benefit", headline: "Your Day\nAt a Glance" },
      { approach: "Outcome", headline: "See Where\nEvery Minute Goes" },
      { approach: "Pain Point", headline: "No More\nLost Afternoons" },
    ],
  },
  {
    id: "focus-timer",
    label: "Focus Timer",
    versions: [
      { approach: "Benefit", headline: "Smart Timer\nAdapts to You" },
      { approach: "Outcome", headline: "2 Hours of Flow\nEvery Session" },
      { approach: "Pain Point", headline: "Pomodoro Is\nNot Enough" },
    ],
  },
  {
    id: "analytics",
    label: "Analytics",
    versions: [
      { approach: "Benefit", headline: "Beautiful\nProductivity Insights" },
      { approach: "Outcome", headline: "Track Progress\nWeek Over Week" },
      { approach: "Pain Point", headline: "Finally Know\nWhere Time Goes" },
    ],
  },
  {
    id: "habits",
    label: "Habit Tracking",
    versions: [
      { approach: "Benefit", headline: "Build Habits\nThat Actually Stick" },
      { approach: "Outcome", headline: "21-Day Streaks\nMade Easy" },
      { approach: "Pain Point", headline: "Stop Breaking\nYour Promises" },
    ],
  },
  {
    id: "widgets",
    label: "Widgets & Integration",
    versions: [
      { approach: "Benefit", headline: "Glanceable\nHome Screen Widgets" },
      { approach: "Outcome", headline: "Stay on Track\nWithout Opening the App" },
      { approach: "Pain Point", headline: "Out of Sight\nOut of Mind? Not Anymore" },
    ],
  },
];
