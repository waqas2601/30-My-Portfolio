"use client";

import { useState } from "react";
import Image from "next/image";
import type { Project } from "@/lib/constants";
import PlaceholderScreen, { screensFor } from "@/components/projects/PlaceholderScreen";

export function screenCount(project: Project) {
  return project.images.length || screensFor(project.slug).length;
}

/* One screen of a project: the real screenshot when there is one,
   otherwise (or if the file is missing) a drawn placeholder. */
export default function ProjectScreen({
  project,
  index,
  sizes,
  fit = "cover",
}: {
  project: Project;
  index: number;
  sizes: string;
  fit?: "cover" | "contain";
}) {
  const src = project.images[index];
  const [failed, setFailed] = useState<string | null>(null);

  if (!src || failed === src) {
    return <PlaceholderScreen slug={project.slug} index={index} label={project.title} />;
  }

  return (
    <Image
      src={src}
      alt={`${project.title}, screen ${index + 1}`}
      fill
      sizes={sizes}
      draggable={false}
      onError={() => setFailed(src)}
      style={{ objectFit: fit }}
    />
  );
}
