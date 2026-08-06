"use client";

import { FormEvent, KeyboardEvent, useEffect, useRef, useState } from "react";
import { CheckCircle2, MessageSquareWarning, X } from "lucide-react";

const focusableSelector = "button:not([disabled]), [href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex='-1'])";

export function LessonReportDialog({ lessonId, lessonTitle, onClose }:{ lessonId:number; lessonTitle:string; onClose:()=>void }) {
  const [busy,setBusy]=useState(false);
  const [error,setError]=useState("");
  const [done,setDone]=useState(false);
  const dialogRef=useRef<HTMLElement>(null);
  const closeRef=useRef<HTMLButtonElement>(null);
  const successRef=useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    const previousFocus=document.activeElement instanceof HTMLElement ? document.activeElement : null;
    const previousOverflow=document.body.style.overflow;
    document.body.style.overflow="hidden";
    closeRef.current?.focus();
    return () => {
      document.body.style.overflow=previousOverflow;
      previousFocus?.focus();
    };
  }, []);

  useEffect(() => {
    if(done) successRef.current?.focus();
  }, [done]);

  function handleKeyDown(event:KeyboardEvent<HTMLElement>) {
    if(event.key==="Escape") { event.preventDefault(); onClose(); return; }
    if(event.key!=="Tab" || !dialogRef.current) return;
    const focusable=[...dialogRef.current.querySelectorAll<HTMLElement>(focusableSelector)];
    const first=focusable[0];
    const last=focusable.at(-1);
    if(!first || !last) return;
    if(event.shiftKey && document.activeElement===first) { event.preventDefault(); last.focus(); }
    else if(!event.shiftKey && document.activeElement===last) { event.preventDefault(); first.focus(); }
  }

  async function submit(event:FormEvent<HTMLFormElement>) {
    event.preventDefault(); setBusy(true); setError("");
    try {
      const form=new FormData(event.currentTarget);
      const response=await fetch("/api/lesson-reports",{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify({
        lessonId,kind:form.get("kind"),message:form.get("message"),email:form.get("email"),
      })});
      const result=await response.json().catch(()=>({}));
      if(!response.ok){setError(result.error??"제보를 보내지 못했습니다.");return;}
      setDone(true);
    } catch {
      setError("네트워크 연결을 확인한 뒤 다시 시도해 주세요.");
    } finally {
      setBusy(false);
    }
  }

  return <div className="report-dialog-backdrop" role="presentation" onMouseDown={(event)=>{if(event.target===event.currentTarget)onClose();}}>
    <section ref={dialogRef} className="report-dialog" role="dialog" aria-modal="true" aria-labelledby="report-title" aria-describedby="report-description" onKeyDown={handleKeyDown}>
      <header><div><MessageSquareWarning aria-hidden="true" size={18}/><span><small>LESSON FEEDBACK</small><h2 id="report-title">내용 정정 제보</h2></span></div><button ref={closeRef} type="button" onClick={onClose} aria-label="정정 제보 창 닫기"><X aria-hidden="true" size={19}/></button></header>
      <p id="report-description" className="sr-only">현재 강의에서 잘못되었거나 보완이 필요한 내용을 관리자에게 알려주세요.</p>
      {done ? <div className="report-success" role="status"><CheckCircle2 aria-hidden="true" size={34}/><h3 ref={successRef} tabIndex={-1}>제보를 접수했습니다</h3><p>관리자가 내용을 확인한 뒤 필요한 정정을 반영합니다.</p><button type="button" onClick={onClose}>확인</button></div> : <form onSubmit={submit} aria-busy={busy}>
        <p className="report-lesson-title">{lessonTitle}</p>
        <label>제보 유형<select name="kind" defaultValue="incorrect"><option value="incorrect">잘못된 설명</option><option value="typo">오타·문장 오류</option><option value="outdated">오래된 정보</option><option value="example">실습 코드 문제</option><option value="other">기타 의견</option></select></label>
        <label>확인이 필요한 내용<textarea name="message" minLength={10} maxLength={5000} rows={7} required placeholder="어느 부분이 왜 잘못됐는지, 가능하면 올바른 내용이나 재현 방법을 적어주세요."/></label>
        <label>답변 받을 이메일 <small>선택</small><input name="email" type="email" autoComplete="email" maxLength={254} placeholder="name@example.com"/></label>
        {error&&<p className="report-error" role="alert">{error}</p>}
        <div className="report-actions"><button type="button" onClick={onClose}>취소</button><button type="submit" disabled={busy}>{busy?"보내는 중":"제보 보내기"}</button></div>
      </form>}
    </section>
  </div>;
}
