"use client";

import { FormEvent, useState } from "react";
import { KeyRound, LoaderCircle, LockKeyhole } from "lucide-react";

export function AdminLoginForm() {
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setLoading(true);
    setError("");
    const form = new FormData(event.currentTarget);
    try {
      const response = await fetch("/api/admin/login", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ email: form.get("email"), password: form.get("password") }),
      });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error ?? "로그인하지 못했습니다.");
      window.location.assign("/admin");
    } catch (reason) {
      setError(reason instanceof Error ? reason.message : "로그인하지 못했습니다.");
      setLoading(false);
    }
  }

  return <section className="admin-login-panel" aria-labelledby="admin-login-title">
    <div className="admin-login-mark"><LockKeyhole size={22}/></div>
    <p>HOHYEON.DEV</p>
    <h1 id="admin-login-title">관리자 로그인</h1>
    <span>강좌와 카테고리를 관리합니다.</span>
    <form onSubmit={submit}>
      <label>이메일<input name="email" type="email" autoComplete="username" required maxLength={190}/></label>
      <label>비밀번호<input name="password" type="password" autoComplete="current-password" required minLength={12} maxLength={128}/></label>
      {error && <div className="admin-form-error" role="alert">{error}</div>}
      <button type="submit" disabled={loading}>{loading ? <LoaderCircle className="spin" size={17}/> : <KeyRound size={17}/>}로그인</button>
    </form>
  </section>;
}
