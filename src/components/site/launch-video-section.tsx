import Link from "next/link";
import { ArrowRight, Play } from "lucide-react";

const VIDEO_URL =
  "https://res.cloudinary.com/glkirxkk/video/upload/v1798779094/Pari_ksm0ev.mp4";
const VIDEO_POSTER =
  "https://res.cloudinary.com/glkirxkk/video/upload/so_1,w_1600,q_auto,f_jpg/v1798779094/Pari_ksm0ev.jpg";

export function LaunchVideoSection() {
  return (
    <section
      id="launch-video"
      className="relative overflow-hidden bg-cream-soft py-16 sm:py-20 lg:py-24"
    >
      <div className="pointer-events-none absolute -right-28 -top-32 h-80 w-80 rounded-full bg-sand/50 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-36 left-[28%] h-72 w-72 rounded-full bg-leaf/10 blur-3xl" />

      <div className="relative mx-auto grid max-w-7xl items-center gap-9 px-4 sm:px-6 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16 lg:px-8">
        <div className="max-w-xl">
          <span className="inline-flex items-center gap-2 rounded-full border border-[#D9CFB8] bg-cream px-3.5 py-1.5 text-xs font-semibold uppercase tracking-[0.16em] text-moss">
            <Play className="h-3.5 w-3.5 fill-terracotta text-terracotta" />
            The PARI launch film
          </span>
          <h2 className="mt-5 font-display text-3xl font-semibold leading-tight tracking-tight text-bark sm:text-4xl lg:text-5xl">
            A better way to bring the{" "}
            <span className="brush-underline text-moss">harvest home.</span>
          </h2>
          <p className="mt-5 max-w-lg text-base leading-relaxed text-stone sm:text-lg">
            See how PARI brings tree owners and verified local climbers
            together for easy bookings, fair cash payment, and a smoother
            harvest day.
          </p>
          <Link
            href="/#how-it-works"
            className="mt-6 inline-flex min-h-11 items-center gap-2 rounded-full border border-[#D9CFB8] bg-cream px-5 text-sm font-semibold text-bark transition-colors hover:border-moss/40 hover:text-moss"
          >
            Explore how it works
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="relative rounded-[1.75rem] border border-[#D9CFB8] bg-bark p-1.5 shadow-[0_30px_70px_-35px_rgba(43,33,24,0.55)] sm:p-2">
          <video
            aria-label="PARI launch film"
            className="aspect-video w-full rounded-[1.25rem] bg-bark object-cover"
            controls
            playsInline
            preload="none"
            poster={VIDEO_POSTER}
          >
            <source src={VIDEO_URL} type="video/mp4" />
            Your browser does not support HTML video.
          </video>
        </div>
      </div>
    </section>
  );
}
