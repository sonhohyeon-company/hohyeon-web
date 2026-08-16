"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useRef, type ComponentProps } from "react";

type IntentPrefetchLinkProps = Omit<ComponentProps<typeof Link>, "href" | "prefetch"> & {
  href: string;
};

export function IntentPrefetchLink({
  href,
  onFocus,
  onMouseEnter,
  onPointerEnter,
  onPointerDown,
  ...props
}: IntentPrefetchLinkProps) {
  const router = useRouter();
  const prefetched = useRef(false);

  const prepareRoute = () => {
    if (prefetched.current) return;
    prefetched.current = true;
    router.prefetch(href);
  };

  return <Link
    {...props}
    href={href}
    prefetch={false}
    onFocus={(event) => {
      prepareRoute();
      onFocus?.(event);
    }}
    onMouseEnter={(event) => {
      prepareRoute();
      onMouseEnter?.(event);
    }}
    onPointerEnter={(event) => {
      if (event.pointerType !== "touch") prepareRoute();
      onPointerEnter?.(event);
    }}
    onPointerDown={(event) => {
      if (event.pointerType !== "touch") prepareRoute();
      onPointerDown?.(event);
    }}
  />;
}
