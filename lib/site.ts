import type { Metadata } from "next";

export const SITE_NAME = "hohyeon.dev";
export const SITE_DESCRIPTION = "코드를 직접 실행하며 배우고, 현장에서 겪은 문제의 분석과 해결 과정을 편하게 읽는 한국어 개발 학습 사이트";

function configuredSiteUrl() {
  const value = process.env.SITE_URL?.trim().replace(/\/$/, "");
  if (!value) return "https://hohyeon.dev";
  try {
    return new URL(value).origin;
  } catch {
    throw new Error("SITE_URL은 https://hohyeon.dev 형식의 올바른 origin이어야 합니다.");
  }
}

export const SITE_URL = configuredSiteUrl();
export const SHARE_IMAGE_PATH = "/opengraph-cat-original-v3.png";

export function absoluteUrl(path = "/") {
  return new URL(path, `${SITE_URL}/`).toString();
}

export function pageMetadata({
  title,
  description,
  path,
  noIndex = false,
  type = "website",
}: {
  title?: string;
  description: string;
  path: string;
  noIndex?: boolean;
  type?: "website" | "article";
}): Metadata {
  const canonical = absoluteUrl(path);
  return {
    ...(title ? { title } : {}),
    description,
    alternates: { canonical },
    robots: noIndex
      ? { index: false, follow: true, nocache: true }
      : {
          index: true,
          follow: true,
          googleBot: {
            index: true,
            follow: true,
            "max-image-preview": "large",
            "max-snippet": -1,
            "max-video-preview": -1,
          },
        },
    openGraph: {
      type,
      locale: "ko_KR",
      siteName: SITE_NAME,
      title: title ?? SITE_NAME,
      description,
      url: canonical,
      images: [{ url: absoluteUrl(SHARE_IMAGE_PATH), width: 1200, height: 630, alt: `${SITE_NAME} 흰색 태비 고양이 개발 학습 사이트` }],
    },
    twitter: {
      card: "summary_large_image",
      title: title ?? SITE_NAME,
      description,
      images: [absoluteUrl(SHARE_IMAGE_PATH)],
    },
  };
}

export function isoDate(value: string) {
  return /^\d{4}\.\d{2}\.\d{2}$/.test(value) ? value.replaceAll(".", "-") : value;
}
