import { createBrandIcon } from "./_lib/brand-icon";

export const dynamic = "force-static";
export const size = { width: 96, height: 96 };
export const contentType = "image/png";

export default function Icon() {
  return createBrandIcon(size.width);
}
