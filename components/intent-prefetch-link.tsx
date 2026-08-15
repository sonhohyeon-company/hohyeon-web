"use client";

import Link from "next/link";
import { useState, type ComponentProps } from "react";

type IntentPrefetchLinkProps = Omit<ComponentProps<typeof Link>, "prefetch">;

export function IntentPrefetchLink({
  onFocus,
  onMouseEnter,
  onPointerDown,
  ...props
}: IntentPrefetchLinkProps) {
  const [shouldPrefetch, setShouldPrefetch] = useState(false);

  return <Link
    {...props}
    prefetch={shouldPrefetch}
    onFocus={(event) => {
      setShouldPrefetch(true);
      onFocus?.(event);
    }}
    onMouseEnter={(event) => {
      setShouldPrefetch(true);
      onMouseEnter?.(event);
    }}
    onPointerDown={(event) => {
      setShouldPrefetch(true);
      onPointerDown?.(event);
    }}
  />;
}
