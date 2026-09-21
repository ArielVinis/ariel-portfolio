import type { ReactNode } from "react";

import { siteCopy } from "@/content/profile";

export function SkipToContent(): ReactNode {
  return (
    <a href="#main-content" className="skip-to-content">
      {siteCopy.skipToContent}
    </a>
  );
}
