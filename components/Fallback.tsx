import Image, { type StaticImageData } from "next/image";
import marketingImg from "@/assets/digital-marketing.png";
import mobileImg from "@/assets/mobile.png";
import shieldImg from "@/assets/shield.png";
import webDevImg from "@/assets/website-development.png";
import type { ServiceKey } from "@/lib/site";

const serviceIcons: Partial<Record<ServiceKey, { src: StaticImageData; w: number; h: number }>> = {
  security: { src: shieldImg, w: 626, h: 626 },
  web: { src: webDevImg, w: 736, h: 736 },
  marketing: { src: marketingImg, w: 612, h: 612 },
  mobile: { src: mobileImg, w: 735, h: 490 },
};

/** Lightweight CSS/SVG visual: shown while 3D loads, and permanently without WebGL. */
export default function Fallback({
  variant,
  icon,
}: {
  variant: "hero" | "protect" | "cta" | "orbit" | "icon";
  icon?: ServiceKey;
}) {
  if (variant === "cta") return <div aria-hidden className="grid-bg absolute inset-0" />;
  if (variant === "icon") {
    const img = icon ? serviceIcons[icon] : undefined;
    if (img) {
      return (
        <div aria-hidden className="absolute inset-0 grid place-items-center [perspective:900px]">
          <Image
            src={img.src}
            alt=""
            width={img.w}
            height={img.h}
            loading="lazy"
            sizes="140px"
            className="h-28 w-auto drop-shadow-[0_12px_28px_rgb(0_102_255/.65)] [animation:spin-y_10s_linear_infinite]"
          />
        </div>
      );
    }
    return (
      <div
        aria-hidden
        className="absolute inset-0 m-auto h-12 w-12 rotate-45 border border-cyan/70 shadow-[0_0_24px_#0066ff]"
      />
    );
  }
  return (
    <div aria-hidden className="absolute inset-0 grid place-items-center">
      <svg viewBox="0 0 400 400" className="h-full w-full" fill="none">
        {variant !== "protect" && (
          <g stroke="#00a3ff" strokeOpacity=".35">
            <circle cx="200" cy="200" r="150" />
            {[30, 70, 115].map((r) => (
              <ellipse key={r} cx="200" cy="200" rx={r} ry="150" />
            ))}
            {[40, 95].map((r) => (
              <ellipse key={r} cx="200" cy="200" rx="150" ry={r} />
            ))}
            <circle cx="200" cy="200" r="185" strokeDasharray="2 9" stroke="#00e5ff" />
          </g>
        )}
        {variant === "protect" && (
          <g stroke="#00e5ff" strokeWidth="3" strokeLinejoin="round">
            <path
              d="M200 108l72 28v58c0 48-29 80-72 100-43-20-72-52-72-100v-58z"
              fill="#0066ff"
              fillOpacity=".22"
            />
            <path d="M170 199l22 22 40-44" />
          </g>
        )}
      </svg>
      {variant === "hero" && (
        <Image
          src={shieldImg}
          alt=""
          width={626}
          height={626}
          sizes="(max-width: 767px) 220px, 300px"
          className="pointer-events-none absolute w-[48%] max-w-[300px] drop-shadow-[0_24px_48px_rgb(0_102_255/.65)] [animation:spin-y_10s_linear_infinite]"
        />
      )}
    </div>
  );
}
