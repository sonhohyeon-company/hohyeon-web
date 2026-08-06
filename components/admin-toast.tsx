"use client";

import { useEffect } from "react";
import { AlertCircle, CheckCircle2, X } from "lucide-react";

export function AdminToast({ message, type, onDismiss }: { message: string; type: "success" | "error"; onDismiss: () => void }) {
  useEffect(() => {
    const timer = window.setTimeout(onDismiss, type === "error" ? 5200 : 3200);
    return () => window.clearTimeout(timer);
  }, [onDismiss, type]);

  return <div className={`admin-toast ${type}`} role={type === "error" ? "alert" : "status"} onClick={onDismiss}>
    <span className="admin-toast-icon">{type === "success" ? <CheckCircle2 size={18}/> : <AlertCircle size={18}/>}</span>
    <p>{message}</p>
    <button type="button" onClick={onDismiss} aria-label="알림 닫기"><X size={15}/></button>
  </div>;
}
