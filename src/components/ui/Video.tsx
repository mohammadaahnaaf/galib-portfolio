"use client";

import type { ComponentProps } from "react";

/**
 * <video> without the download button in the player menu or the right-click "Save video as".
 * The file URL is still public, so this only removes the easy ways to download.
 */
export function Video(props: ComponentProps<"video">) {
  return <video controlsList="nodownload" onContextMenu={(e) => e.preventDefault()} {...props} />;
}
