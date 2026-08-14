"use client";

import { useEffect, useLayoutEffect, type MouseEvent } from "react";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

const STORAGE_KEY = "hohyeon:notes-return";
const MAX_AGE_MS = 30 * 60 * 1_000;

type ReturnState = {
  from: string;
  to: string;
  scrollY: number;
  savedAt: number;
  returning?: boolean;
};

function readReturnState() {
  try {
    const value = JSON.parse(sessionStorage.getItem(STORAGE_KEY) ?? "null") as Partial<ReturnState> | null;
    if (!value || typeof value.from !== "string" || typeof value.to !== "string" || typeof value.scrollY !== "number" || typeof value.savedAt !== "number") return undefined;
    if (Date.now() - value.savedAt > MAX_AGE_MS) return undefined;
    return value as ReturnState;
  } catch {
    return undefined;
  }
}

function writeReturnState(state: ReturnState) {
  try {
    sessionStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    return true;
  } catch {
    return false;
  }
}

function clearReturnState() {
  try {
    sessionStorage.removeItem(STORAGE_KEY);
  } catch {
    // 저장소 사용이 제한된 환경에서는 일반 링크 동작만 유지합니다.
  }
}

export function NotesReturnRecorder() {
  useEffect(() => {
    const state = readReturnState();
    const currentLocation = `${window.location.pathname}${window.location.search}`;
    let restoreFrame: number | undefined;
    let settleFrame: number | undefined;
    if (state?.returning && state.from === currentLocation) {
      restoreFrame = window.requestAnimationFrame(() => {
        settleFrame = window.requestAnimationFrame(() => {
          window.scrollTo({ top: state.scrollY, left: 0, behavior: "auto" });
          window.history.scrollRestoration = "auto";
          clearReturnState();
        });
      });
    }

    const rememberList = (event: globalThis.MouseEvent) => {
      if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      const target = event.target;
      if (!(target instanceof Element)) return;
      const link = target.closest<HTMLAnchorElement>("a[data-note-detail-link]");
      if (!link) return;
      const destination = new URL(link.href, window.location.href);
      writeReturnState({
        from: `${window.location.pathname}${window.location.search}`,
        to: destination.pathname,
        scrollY: window.scrollY,
        savedAt: Date.now(),
      });
    };

    document.addEventListener("click", rememberList, { capture: true });
    return () => {
      document.removeEventListener("click", rememberList, { capture: true });
      if (restoreFrame !== undefined) window.cancelAnimationFrame(restoreFrame);
      if (settleFrame !== undefined) window.cancelAnimationFrame(settleFrame);
    };
  }, []);

  return null;
}

export function NotesDetailScrollTop() {
  useLayoutEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: "auto" });
  }, []);

  return null;
}

export function NotesBackLink() {
  const goBack = (event: MouseEvent<HTMLAnchorElement>) => {
    if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    const state = readReturnState();
    if (!state || state.to !== window.location.pathname || window.history.length < 2) return;
    if (!writeReturnState({ ...state, returning: true })) return;
    event.preventDefault();
    window.history.scrollRestoration = "manual";
    window.history.back();
  };

  return <Link className="back-link" href="/notes" prefetch={false} onClick={goBack} aria-label="개발 노트 목록으로 돌아가기">
    <ArrowLeft aria-hidden="true" size={16}/>
    목록으로
  </Link>;
}
