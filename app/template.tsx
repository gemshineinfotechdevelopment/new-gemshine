"use client";

import type { ReactNode } from "react";
import { CinematicTransition } from "@/components/animation";

/** Smooth non-blocking route transition across all App Router pages. */
export default function Template({ children }: { children: ReactNode }) {
  return <CinematicTransition>{children}</CinematicTransition>;
}
