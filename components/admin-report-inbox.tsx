"use client";

import { FormEvent, useMemo, useState } from "react";
import { CheckCircle2, Clock3, Mail, MessageSquareWarning, Save } from "lucide-react";
import type { LessonReport, LessonReportStatus } from "@/lib/lesson-reports";
import { AdminToast } from "@/components/admin-toast";

const statusLabel:Record<LessonReportStatus,string>={open:"접수",reviewing:"검토 중",resolved:"반영 완료",rejected:"반려"};
const kindLabel:Record<LessonReport["kind"],string>={incorrect:"잘못된 설명",typo:"오타·문장",outdated:"오래된 정보",example:"실습 코드",other:"기타"};

export function AdminReportInbox({initialReports}:{initialReports:LessonReport[]}) {
  const [reports,setReports]=useState(initialReports);
  const [selectedId,setSelectedId]=useState(initialReports[0]?.id??0);
  const [filter,setFilter]=useState<LessonReportStatus|"all">("open");
  const [busy,setBusy]=useState(false);
  const [message,setMessage]=useState("");
  const [error,setError]=useState("");
  const visible=useMemo(()=>filter==="all"?reports:reports.filter(item=>item.status===filter),[filter,reports]);
  const selected=visible.find(item=>item.id===selectedId)??visible[0];

  async function submit(event:FormEvent<HTMLFormElement>) {
    event.preventDefault(); if(!selected)return;
    const form=new FormData(event.currentTarget); setBusy(true); setError(""); setMessage("");
    const response=await fetch(`/api/admin/lesson-reports/${selected.id}`,{method:"PUT",headers:{"content-type":"application/json"},body:JSON.stringify({status:form.get("status"),adminNote:form.get("adminNote")})});
    const result=await response.json().catch(()=>({})); setBusy(false);
    if(!response.ok){setError(result.error??"처리 상태를 저장하지 못했습니다.");return;}
    const status=form.get("status") as LessonReportStatus; const adminNote=String(form.get("adminNote")??"");
    setReports(current=>current.map(item=>item.id===selected.id?{...item,status,adminNote,updatedAt:new Date().toISOString()}:item));
    setMessage("제보 처리 상태를 저장했습니다.");
  }

  return <div className="report-admin-workspace">
    {error&&<AdminToast message={error} type="error" onDismiss={()=>setError("")}/>} {message&&<AdminToast message={message} type="success" onDismiss={()=>setMessage("")}/>} 
    <aside className="report-admin-list"><header><div><small>LESSON FEEDBACK</small><h1>정정 제보함</h1></div><b>{reports.filter(item=>item.status==="open").length}</b></header>
      <nav aria-label="제보 상태 필터">{(["open","reviewing","resolved","rejected","all"] as const).map(status=><button key={status} className={filter===status?"active":""} onClick={()=>setFilter(status)}>{status==="all"?"전체":statusLabel[status]}<span>{status==="all"?reports.length:reports.filter(item=>item.status===status).length}</span></button>)}</nav>
      <div className="report-admin-items">{visible.map(report=><button key={report.id} className={selected?.id===report.id?"active":""} onClick={()=>setSelectedId(report.id)}><div><span data-status={report.status}>{statusLabel[report.status]}</span><small>{kindLabel[report.kind]}</small></div><b>{report.lessonTitle}</b><p>{report.message}</p><time>{new Date(report.createdAt).toLocaleString("ko-KR")}</time></button>)}{visible.length===0&&<p className="report-admin-empty">해당 상태의 제보가 없습니다.</p>}</div>
    </aside>
    <main id="admin-main" className="report-admin-detail" tabIndex={-1}>{selected?<form key={`${selected.id}-${selected.updatedAt}`} onSubmit={submit}><header><div><small>{selected.categoryName} / {selected.sectionName}</small><h2>{selected.lessonTitle}</h2></div><span data-status={selected.status}>{statusLabel[selected.status]}</span></header>
      <section className="report-admin-message"><div><MessageSquareWarning size={17}/><b>{kindLabel[selected.kind]}</b></div><p>{selected.message}</p>{selected.email&&<a href={`mailto:${selected.email}`}><Mail size={14}/>{selected.email}</a>}<time><Clock3 size={13}/>{new Date(selected.createdAt).toLocaleString("ko-KR")}</time></section>
      <section className="report-admin-review"><h3><CheckCircle2 size={17}/>관리자 검토</h3><label>처리 상태<select name="status" defaultValue={selected.status}><option value="open">접수</option><option value="reviewing">검토 중</option><option value="resolved">반영 완료</option><option value="rejected">반려</option></select></label><label>처리 메모<textarea name="adminNote" defaultValue={selected.adminNote} rows={10} maxLength={10000} placeholder="확인한 근거, 수정한 내용 또는 반려 이유를 기록하세요."/></label><button type="submit" disabled={busy}><Save size={15}/>{busy?"저장 중":"처리 결과 저장"}</button></section>
    </form>:<div className="report-admin-empty-detail"><MessageSquareWarning size={26}/><p>검토할 제보를 선택해주세요.</p></div>}</main>
  </div>;
}
