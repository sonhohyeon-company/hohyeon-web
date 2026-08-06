"use client";

import { type CSSProperties, FormEvent, useMemo, useState } from "react";
import Link from "next/link";
import dynamic from "next/dynamic";
import { BookOpen, ChevronRight, Code2, FileCode2, FileText, FolderPlus, GraduationCap, ListChecks, LogOut, MessageSquareWarning, Newspaper, Plus, Search, Settings2, Save, Trash2 } from "lucide-react";
import type { AdminCategory, AdminLesson, AdminSection } from "@/lib/catalog";
import type { Article } from "@/lib/articles";
import { CATALOG_UPDATED_STORAGE_KEY } from "@/lib/catalog-events";
import { AdminArticleStudio } from "@/components/admin-article-studio";
import { AdminToast } from "@/components/admin-toast";
import { inferLessonRuntime, lessonRuntimeLabel } from "@/lib/lesson-runtime";
import { frameworkSourceMeta, isFrameworkTrack } from "@/lib/framework-tracks";
import type { LessonReport } from "@/lib/lesson-reports";
import { AdminReportInbox } from "@/components/admin-report-inbox";

const AdminCodeEditor = dynamic(() => import("@monaco-editor/react"), {
  ssr: false,
  loading: () => <div className="admin-code-loading">코드 편집기를 불러오는 중...</div>,
});

type Selection =
  | { type: "category"; id: number }
  | { type: "section"; id: number }
  | { type: "lesson"; id: number }
  | { type: "new-category" }
  | { type: "new-section"; categoryId: number }
  | { type: "new-lesson"; sectionId: number };

async function api(url: string, method: string, body?: unknown) {
  const response = await fetch(url, {
    method,
    headers: body ? { "content-type": "application/json" } : undefined,
    body: body ? JSON.stringify(body) : undefined,
  });
  const result = await response.json().catch(() => ({}));
  if (!response.ok) throw new Error(result.error ?? "요청을 처리하지 못했습니다.");
  return result;
}

function numberValue(form: FormData, name: string) { return Number(form.get(name) ?? 0); }
function checked(form: FormData, name: string) { return form.get(name) === "on"; }
function lines(value: FormDataEntryValue | null) { return String(value ?? "").split("\n").map((line) => line.trim()).filter(Boolean); }

export function AdminDashboard({ adminEmail, initialCategories, initialArticles, initialReports }: { adminEmail: string; initialCategories: AdminCategory[]; initialArticles: Article[]; initialReports:LessonReport[] }) {
  const [area, setArea] = useState<"learning" | "articles" | "reports">("learning");
  const [categories, setCategories] = useState(initialCategories);
  const [selection, setSelection] = useState<Selection>(initialCategories[0] ? { type: "category", id: initialCategories[0].id } : { type: "new-category" });
  const [activeCategoryId, setActiveCategoryId] = useState<number | null>(initialCategories[0]?.id ?? null);
  const [openSections, setOpenSections] = useState<Set<number>>(() => new Set(initialCategories[0]?.sections[0] ? [initialCategories[0].sections[0].id] : []));
  const [query, setQuery] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  const selectedCategory = useMemo(() => selection.type === "category" ? categories.find((item) => item.id === selection.id) : undefined, [categories, selection]);
  const selectedSection = useMemo(() => selection.type === "section" ? categories.flatMap((item) => item.sections).find((item) => item.id === selection.id) : undefined, [categories, selection]);
  const selectedLesson = useMemo(() => selection.type === "lesson" ? categories.flatMap((item) => item.sections).flatMap((item) => item.lessons).find((item) => item.databaseId === selection.id) : undefined, [categories, selection]);
  const activeCategory = useMemo(() => categories.find((item) => item.id === activeCategoryId) ?? categories[0], [activeCategoryId, categories]);
  const normalizedQuery = query.trim().toLocaleLowerCase("ko");
  const visibleSections = useMemo(() => {
    if (!activeCategory) return [];
    if (!normalizedQuery) return activeCategory.sections.map((section) => ({ ...section, visibleLessons: section.lessons }));
    return activeCategory.sections
      .map((section) => {
        const sectionMatches = section.name.toLocaleLowerCase("ko").includes(normalizedQuery);
        const visibleLessons = sectionMatches ? section.lessons : section.lessons.filter((lesson) =>
          [lesson.title, lesson.slug, lesson.description].some((value) => value.toLocaleLowerCase("ko").includes(normalizedQuery)),
        );
        return { ...section, visibleLessons };
      })
      .filter((section) => section.name.toLocaleLowerCase("ko").includes(normalizedQuery) || section.visibleLessons.length > 0);
  }, [activeCategory, normalizedQuery]);

  function findSelectionLocation(nextCategories: AdminCategory[], nextSelection: Selection) {
    if (nextSelection.type === "category") return { categoryId: nextSelection.id };
    if (nextSelection.type === "section" || nextSelection.type === "new-lesson") {
      const sectionId = nextSelection.type === "section" ? nextSelection.id : nextSelection.sectionId;
      const category = nextCategories.find((item) => item.sections.some((section) => section.id === sectionId));
      return { categoryId: category?.id, sectionId };
    }
    if (nextSelection.type === "lesson") {
      for (const category of nextCategories) {
        const section = category.sections.find((item) => item.lessons.some((lesson) => lesson.databaseId === nextSelection.id));
        if (section) return { categoryId: category.id, sectionId: section.id };
      }
    }
    if (nextSelection.type === "new-section") return { categoryId: nextSelection.categoryId };
    return {};
  }

  function selectCategory(categoryId: number) {
    const category = categories.find((item) => item.id === categoryId);
    setActiveCategoryId(categoryId);
    setOpenSections(new Set(category?.sections[0] ? [category.sections[0].id] : []));
    setQuery("");
    setSelection({ type: "category", id: categoryId });
  }

  function toggleSection(sectionId: number) {
    setOpenSections((current) => {
      const next = new Set(current);
      if (next.has(sectionId)) next.delete(sectionId);
      else next.add(sectionId);
      return next;
    });
  }

  function editSection(sectionId: number) {
    setOpenSections((current) => new Set(current).add(sectionId));
    setSelection({ type: "section", id: sectionId });
  }

  function editLesson(sectionId: number, lessonId: number) {
    setOpenSections((current) => new Set(current).add(sectionId));
    setSelection({ type: "lesson", id: lessonId });
  }

  async function refresh(nextSelection?: Selection) {
    const result = await api("/api/admin/catalog", "GET");
    const nextCategories = result.categories as AdminCategory[];
    setCategories(nextCategories);
    const targetSelection = nextSelection ?? selection;
    const location = findSelectionLocation(nextCategories, targetSelection);
    const nextCategoryId = location.categoryId && nextCategories.some((item) => item.id === location.categoryId)
      ? location.categoryId
      : nextCategories.find((item) => item.id === activeCategoryId)?.id ?? nextCategories[0]?.id ?? null;
    setActiveCategoryId(nextCategoryId);
    if (location.sectionId) setOpenSections((current) => new Set(current).add(location.sectionId!));
    if (nextSelection) setSelection(nextSelection);
  }

  async function run(work: () => Promise<void>, success: string) {
    setBusy(true); setError(""); setMessage("");
    try {
      await work();
      window.localStorage.setItem(CATALOG_UPDATED_STORAGE_KEY, String(Date.now()));
      setMessage(success);
    }
    catch (reason) { setError(reason instanceof Error ? reason.message : "요청을 처리하지 못했습니다."); }
    finally { setBusy(false); }
  }

  async function logout() {
    await api("/api/admin/logout", "POST");
    window.location.assign("/admin/login");
  }

  return <div className="admin-shell">
    <a className="skip-link" href="#admin-main">관리 본문으로 건너뛰기</a>
    <header className="admin-topbar">
      <Link href="/" className="admin-brand"><span>H</span><b>hohyeon.dev</b><small>ADMIN</small></Link>
      <nav className="admin-primary-nav" aria-label="관리 영역"><button className={area === "learning" ? "active" : ""} onClick={() => setArea("learning")}><GraduationCap size={16}/>배우기</button><button className={area === "articles" ? "active" : ""} onClick={() => setArea("articles")}><Newspaper size={16}/>콘텐츠 글</button><button className={area === "reports" ? "active" : ""} onClick={() => setArea("reports")}><MessageSquareWarning size={16}/>정정 제보{initialReports.some(item=>item.status==="open")&&<i>{initialReports.filter(item=>item.status==="open").length}</i>}</button></nav>
      <div><span>{adminEmail}</span><Link href={area === "articles" ? "/notes" : "/learn"} target="_blank" rel="noreferrer"><BookOpen size={16}/>공개 화면</Link><button onClick={logout} aria-label="로그아웃" title="로그아웃"><LogOut size={17}/></button></div>
    </header>
    {area === "articles" ? <AdminArticleStudio initialArticles={initialArticles}/> : area === "reports" ? <AdminReportInbox initialReports={initialReports}/> : <div className="admin-workspace">
      <aside className="admin-library">
        <div className="admin-library-heading"><div><small>CONTENT LIBRARY</small><h1>배우기 콘텐츠</h1></div><span>{categories.reduce((count, category) => count + category.sections.reduce((sum, section) => sum + section.lessons.length, 0), 0)}개 강좌</span></div>
        <div className="admin-library-body">
          <nav className="admin-category-rail" aria-label="강좌 카테고리">
            <div className="admin-rail-label">카테고리</div>
            <div className="admin-category-list">
              {categories.map((category) => {
                const lessonCount = category.sections.reduce((count, section) => count + section.lessons.length, 0);
                return <button className={activeCategory?.id === category.id ? "active" : ""} style={{ "--category-color": category.color } as CSSProperties} key={category.id} onClick={() => selectCategory(category.id)}>
                  <i/><span><b>{category.name}</b><small>{lessonCount}개 강좌 · {lessonRuntimeLabel(category.runtimeType)}</small></span>
                </button>;
              })}
            </div>
            <button className="admin-new-category" onClick={() => setSelection({ type:"new-category" })}><FolderPlus size={15}/><span>카테고리 추가</span></button>
          </nav>
          <div className="admin-tree">
            {activeCategory ? <>
              <div className="admin-tree-heading">
                <div><i style={{ background: activeCategory.color }}/><span><small>선택한 카테고리</small><h2>{activeCategory.name}</h2></span></div>
                <button className={selection.type === "category" && selection.id === activeCategory.id ? "active" : ""} onClick={() => setSelection({ type:"category", id:activeCategory.id })} title="카테고리 설정" aria-label={`${activeCategory.name} 카테고리 설정`}><Settings2 size={16}/></button>
              </div>
              <div className="admin-tree-controls">
                <div className="admin-tree-search"><Search size={15}/><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="섹션 또는 강좌 검색" aria-label="강좌 검색"/></div>
                <div className="admin-tree-summary"><span>{activeCategory.sections.length}개 섹션</span><span>{activeCategory.sections.reduce((count, section) => count + section.lessons.length, 0)}개 강좌</span></div>
              </div>
              <nav className="admin-course-tree" aria-label={`${activeCategory.name} 강좌 구조`}>
                {visibleSections.map((section) => {
                  const isOpen = normalizedQuery.length > 0 || openSections.has(section.id);
                  return <div className="admin-tree-section" data-open={isOpen} key={section.id}>
                    <div className={`admin-section-header ${selection.type === "section" && selection.id === section.id ? "active" : ""}`}>
                      <button className="admin-section-toggle" onClick={() => toggleSection(section.id)} aria-expanded={isOpen}><ChevronRight size={14}/><span>{section.name}</span><small>{section.lessons.length}</small></button>
                      <button className="admin-section-edit" onClick={() => editSection(section.id)} title="섹션 설정" aria-label={`${section.name} 섹션 설정`}><Settings2 size={14}/></button>
                    </div>
                    {isOpen && <div className="admin-section-lessons">
                      {section.visibleLessons.map((lesson) => <button className={`admin-tree-lesson ${selection.type === "lesson" && selection.id === lesson.databaseId ? "active" : ""}`} key={lesson.databaseId} onClick={() => editLesson(section.id, lesson.databaseId)}><FileCode2 size={13}/><span>{lesson.title}</span><i className={lesson.isPublished ? "published" : "draft"} title={lesson.isPublished ? "공개" : "비공개"}/></button>)}
                      {!normalizedQuery && <button className="admin-tree-add" onClick={() => setSelection({ type:"new-lesson", sectionId:section.id })}><Plus size={13}/>강좌 추가</button>}
                    </div>}
                  </div>;
                })}
                {visibleSections.length === 0 && <div className="admin-tree-empty">{normalizedQuery ? "검색 결과가 없습니다." : "아직 섹션이 없습니다."}</div>}
              </nav>
              <button className="admin-add-section" onClick={() => setSelection({ type:"new-section", categoryId:activeCategory.id })}><Plus size={14}/>새 섹션</button>
            </> : <div className="admin-tree-empty standalone"><p>첫 카테고리를 만들어 주세요.</p><button onClick={() => setSelection({ type:"new-category" })}><Plus size={14}/>카테고리 추가</button></div>}
          </div>
        </div>
      </aside>
      <main id="admin-main" className="admin-editor" tabIndex={-1}>
        {error && <AdminToast key={`error-${error}`} message={error} type="error" onDismiss={() => setError("")}/>} {message && <AdminToast key={`success-${message}`} message={message} type="success" onDismiss={() => setMessage("")}/>} 
        {selection.type === "new-category" && <CategoryForm busy={busy} onSubmit={(input) => run(async()=>{const result=await api("/api/admin/catalog","POST",input);await refresh({type:"category",id:result.id});},"카테고리를 추가했습니다.")}/>} 
        {selectedCategory && <CategoryForm category={selectedCategory} busy={busy} onSubmit={(input) => run(async()=>{await api(`/api/admin/categories/${selectedCategory.id}`,"PUT",input);await refresh(selection);},"카테고리를 저장했습니다.")} onDelete={() => {if(!confirm("카테고리와 하위 섹션·강좌를 모두 삭제할까요? 이 작업은 되돌릴 수 없습니다."))return;void run(async()=>{await api(`/api/admin/categories/${selectedCategory.id}`,"DELETE");await refresh({type:"new-category"});},"카테고리를 삭제했습니다.");}}/>} 
        {selection.type === "new-section" && <SectionForm categoryId={selection.categoryId} categories={categories} busy={busy} onSubmit={(input) => run(async()=>{const result=await api("/api/admin/sections","POST",input);await refresh({type:"section",id:result.id});},"섹션을 추가했습니다.")}/>} 
        {selectedSection && <SectionForm section={selectedSection} categories={categories} busy={busy} onSubmit={(input) => run(async()=>{await api(`/api/admin/sections/${selectedSection.id}`,"PUT",input);await refresh(selection);},"섹션을 저장했습니다.")} onDelete={() => {if(!confirm("섹션과 포함된 강좌를 모두 삭제할까요?"))return;void run(async()=>{await api(`/api/admin/sections/${selectedSection.id}`,"DELETE");await refresh({type:"new-category"});},"섹션을 삭제했습니다.");}}/>} 
        {selection.type === "new-lesson" && <LessonForm key={`new-${selection.sectionId}`} sectionId={selection.sectionId} categories={categories} busy={busy} onSubmit={(input) => run(async()=>{const result=await api("/api/admin/lessons","POST",input);await refresh({type:"lesson",id:result.id});},"강좌를 추가했습니다.")}/>} 
        {selectedLesson && <LessonForm key={selectedLesson.databaseId} lesson={selectedLesson} categories={categories} busy={busy} onSubmit={(input) => run(async()=>{await api(`/api/admin/lessons/${selectedLesson.databaseId}`,"PUT",{...input,version:selectedLesson.version});await refresh({type:"lesson",id:selectedLesson.databaseId});},"강좌를 저장했습니다.")} onDelete={() => {if(!confirm("이 강좌를 삭제할까요?"))return;void run(async()=>{await api(`/api/admin/lessons/${selectedLesson.databaseId}`,"DELETE");await refresh({type:"new-category"});},"강좌를 삭제했습니다.");}}/>} 
      </main>
    </div>}
  </div>;
}

type FormActions = { busy: boolean; onSubmit: (input: Record<string, unknown>) => void; onDelete?: () => void };
type AdminCodeFile = "html" | "css" | "javascript" | "python" | "java" | "sql";

function FormHeader({ eyebrow, title, busy, onDelete }: { eyebrow:string; title:string; busy:boolean; onDelete?:()=>void }) {
  return <div className="admin-form-header"><div><small>{eyebrow}</small><h2>{title}</h2></div><div>{onDelete && <button className="admin-delete" type="button" onClick={onDelete} disabled={busy}><Trash2 size={16}/>삭제</button>}<button className="admin-save" type="submit" form="admin-content-form" disabled={busy}><Save size={16}/>저장</button></div></div>;
}

function CategoryForm({ category, busy, onSubmit, onDelete }: FormActions & { category?:AdminCategory }) {
  function submit(event:FormEvent<HTMLFormElement>){event.preventDefault();const f=new FormData(event.currentTarget);onSubmit({name:f.get("name"),slug:f.get("slug"),color:f.get("color"),runtimeType:f.get("runtimeType"),sortOrder:numberValue(f,"sortOrder"),isPublished:checked(f,"isPublished")});}
  return <><FormHeader eyebrow="CATEGORY" title={category ? category.name : "새 카테고리"} busy={busy} onDelete={onDelete}/><form className="admin-content-form compact" id="admin-content-form" onSubmit={submit} key={category?.id ?? "new"}><label>카테고리 이름<input name="name" defaultValue={category?.name} required maxLength={100}/></label><label>주소 슬러그<input name="slug" defaultValue={category?.slug} pattern="[a-z0-9]+(-[a-z0-9]+)*" required/></label><label>실습 유형<select name="runtimeType" defaultValue={category?.runtimeType ?? "web"}><option value="web">웹 · HTML / CSS / JavaScript 편집</option><option value="static">프레임워크 · 코드와 정적 결과</option><option value="python">Python · 브라우저 실행</option><option value="java">Java · WebAssembly 실행</option><option value="sql">SQL · SQLite WebAssembly</option><option value="none">실습 코드 없음</option></select><small>프레임워크 강좌는 정적 결과 유형을 사용하면 방문자 브라우저에서 빌드하지 않습니다.</small></label><div className="admin-form-row"><label>표시 순서<input name="sortOrder" type="number" defaultValue={category?.sortOrder ?? 0}/></label><label>대표 색상<input name="color" type="color" defaultValue={category?.color ?? "#087a4b"}/></label></div><label className="admin-check"><input name="isPublished" type="checkbox" defaultChecked={category?.isPublished ?? true}/>공개 화면에 표시</label></form></>;
}

function SectionForm({ section, categoryId, categories, busy, onSubmit, onDelete }: FormActions & { section?:AdminSection; categoryId?:number; categories:AdminCategory[] }) {
  const parentId = categoryId ?? categories.find((c)=>c.sections.some((s)=>s.id===section?.id))?.id ?? categories[0]?.id;
  function submit(event:FormEvent<HTMLFormElement>){event.preventDefault();const f=new FormData(event.currentTarget);onSubmit({categoryId:numberValue(f,"categoryId"),name:f.get("name"),sortOrder:numberValue(f,"sortOrder")});}
  return <><FormHeader eyebrow="SECTION" title={section ? section.name : "새 섹션"} busy={busy} onDelete={onDelete}/><form className="admin-content-form compact" id="admin-content-form" onSubmit={submit} key={section?.id ?? `new-${parentId}`}><label>상위 카테고리<select name="categoryId" defaultValue={parentId}>{categories.map((category)=><option key={category.id} value={category.id}>{category.name}</option>)}</select></label><label>섹션 이름<input name="name" defaultValue={section?.name} required maxLength={120}/></label><label>표시 순서<input name="sortOrder" type="number" defaultValue={section?.sortOrder ?? 0}/></label></form></>;
}

function LessonForm({ lesson, sectionId, categories, busy, onSubmit, onDelete }: FormActions & { lesson?:AdminLesson; sectionId?:number; categories:AdminCategory[] }) {
  const [tab, setTab] = useState<"basic" | "content" | "code">("basic");
  const [validationError, setValidationError] = useState("");
  const currentSection = sectionId ?? lesson?.sectionId ?? categories[0]?.sections[0]?.id;
  const [formSectionId, setFormSectionId] = useState(currentSection);
  const formCategory = categories.find((category) => category.sections.some((section) => section.id === Number(formSectionId)));
  const runtimeType = formCategory?.runtimeType ?? inferLessonRuntime(formCategory?.name ?? "");
  const categoryName = formCategory?.name ?? "";
  const frameworkTrack = isFrameworkTrack(categoryName) ? categoryName : null;
  const frameworkRuntime = frameworkTrack !== null;
  const [codeFile, setCodeFile] = useState<AdminCodeFile>(
    frameworkRuntime ? "javascript" : runtimeType === "python" ? "python" : runtimeType === "java" ? "java" : runtimeType === "sql" ? "sql" : "html",
  );
  const [codeValues, setCodeValues] = useState({ html: lesson?.html ?? "", css: lesson?.css ?? "", javascript: lesson?.javascript ?? "" });
  const frameworkEditor = frameworkTrack ? frameworkSourceMeta(frameworkTrack, codeValues.javascript) : null;
  const availableCodeFiles: AdminCodeFile[] = frameworkRuntime
    ? ["javascript", "html"]
    : runtimeType === "web"
      ? ["html", "css", "javascript"]
      : runtimeType === "python" || runtimeType === "java" || runtimeType === "sql"
        ? [runtimeType]
        : [];
  const activeCodeFile = availableCodeFiles.includes(codeFile) ? codeFile : availableCodeFiles[0] ?? "html";
  function submit(event:FormEvent<HTMLFormElement>){
    event.preventDefault();
    const f=new FormData(event.currentTarget);
    const title=String(f.get("title") ?? "").trim();
    const slug=String(f.get("slug") ?? "").trim();
    const description=String(f.get("description") ?? "").trim();
    const explanation=String(f.get("explanation") ?? "").trim();
    if(!title || !description || !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug)){
      setTab("basic");setValidationError("강좌 제목, 올바른 주소 슬러그, 짧은 소개를 확인해 주세요.");return;
    }
    if(!explanation){setTab("content");setValidationError("개념 설명을 입력해 주세요.");return;}
    setValidationError("");
    onSubmit({sectionId:numberValue(f,"sectionId"),slug,title,description,explanation,details:lines(f.get("details")),mistake:f.get("mistake"),practice:f.get("practice"),points:lines(f.get("points")),html:f.get("html"),css:f.get("css"),javascript:f.get("javascript"),sortOrder:numberValue(f,"sortOrder"),isPublished:checked(f,"isPublished")});
  }
  return <><FormHeader eyebrow="LESSON" title={lesson ? lesson.title : "새 강좌"} busy={busy} onDelete={onDelete}/><form className="admin-content-form lesson-form" id="admin-content-form" onSubmit={submit} noValidate key={lesson?.databaseId ?? `new-${currentSection}`}>
    <div className="admin-editor-tabs" role="tablist" aria-label="강좌 편집 항목">
      <button type="button" className={tab === "basic" ? "active" : ""} onClick={() => setTab("basic")}><FileText size={15}/>기본 정보</button>
      <button type="button" className={tab === "content" ? "active" : ""} onClick={() => setTab("content")}><ListChecks size={15}/>학습 내용</button>
      <button type="button" className={tab === "code" ? "active" : ""} onClick={() => setTab("code")}><Code2 size={16}/>{frameworkRuntime ? "코드와 결과" : "실습 코드"}</button>
    </div>
    {validationError && <div className="admin-tab-error" role="alert">{validationError}</div>}
    <section className={tab === "basic" ? "active" : ""}><h3>기본 정보</h3><div className="admin-form-row"><label>섹션<select name="sectionId" value={formSectionId} onChange={(event) => setFormSectionId(Number(event.target.value))}>{categories.flatMap((category)=>category.sections.map((section)=><option key={section.id} value={section.id}>{category.name} / {section.name}</option>))}</select></label><label>표시 순서<input name="sortOrder" type="number" defaultValue={lesson?.sortOrder ?? 0}/></label></div><label>강좌 제목<input name="title" defaultValue={lesson?.title} required maxLength={180}/></label><label>주소 슬러그<input name="slug" defaultValue={lesson?.slug} pattern="[a-z0-9]+(-[a-z0-9]+)*" required/></label><label>짧은 소개<textarea name="description" defaultValue={lesson?.description} rows={4} required/></label><label className="admin-check"><input name="isPublished" type="checkbox" defaultChecked={lesson?.isPublished ?? false}/>공개 상태</label></section>
    <section className={tab === "content" ? "active" : ""}><h3>학습 내용</h3><label>개념 설명<textarea name="explanation" defaultValue={lesson?.explanation} rows={10} required/></label><label>상세 설명 <small>한 줄에 한 문단</small><textarea name="details" defaultValue={lesson?.details.join("\n")} rows={8}/></label><label>핵심 포인트 <small>한 줄에 한 항목</small><textarea name="points" defaultValue={lesson?.points.join("\n")} rows={6}/></label><label>자주 하는 실수<textarea name="mistake" defaultValue={lesson?.mistake} rows={5}/></label><label>직접 해볼 과제<textarea name="practice" defaultValue={lesson?.practice} rows={5}/></label></section>
    <section className={`admin-code-section ${tab === "code" ? "active" : ""}`}><h3>{frameworkRuntime ? "원본 코드와 정적 결과" : "실습 코드"}</h3>
      <input type="hidden" name="html" value={runtimeType === "web" || frameworkRuntime ? codeValues.html : ""}/>
      <input type="hidden" name="css" value={runtimeType === "web" && !frameworkRuntime ? codeValues.css : ""}/>
      <input type="hidden" name="javascript" value={runtimeType === "none" ? "" : codeValues.javascript}/>
      {runtimeType === "none" ? <div className="admin-code-empty"><Code2 size={22}/><b>이 카테고리는 실습 코드가 없습니다.</b><p>카테고리 설정에서 실습 유형을 변경하면 코드 편집기가 표시됩니다.</p></div> : <div className="admin-code-studio">
        <div className="admin-code-toolbar" role="tablist" aria-label="편집할 코드 파일">
          {availableCodeFiles.map((file) => <button type="button" role="tab" aria-selected={activeCodeFile === file} className={activeCodeFile === file ? "active" : ""} key={file} onClick={() => setCodeFile(file)}>{frameworkRuntime ? file === "html" ? "정적 결과 HTML" : frameworkEditor?.file : file === "javascript" ? "JavaScript" : file.toUpperCase()}</button>)}
          <span>{frameworkRuntime ? "저장된 결과 · 사용자 빌드 없음" : runtimeType === "web" ? "브라우저 미리보기" : runtimeType === "python" ? "Python Worker" : runtimeType === "java" ? "Java WebAssembly" : "SQLite WebAssembly"}</span>
        </div>
        <div className="admin-monaco-wrap"><AdminCodeEditor
          height="100%"
          path={`admin-lesson-${lesson?.databaseId ?? "new"}-${activeCodeFile}`}
          language={frameworkRuntime && activeCodeFile === "html" ? "html" : frameworkEditor?.language ?? activeCodeFile}
          value={activeCodeFile === "python" || activeCodeFile === "java" || activeCodeFile === "sql" ? codeValues.javascript : codeValues[activeCodeFile]}
          onChange={(value) => { const key = activeCodeFile === "python" || activeCodeFile === "java" || activeCodeFile === "sql" ? "javascript" : activeCodeFile; setCodeValues((current) => ({ ...current, [key]: value ?? "" })); }}
          theme="vs-dark"
          options={{ minimap:{enabled:false}, fontSize:14, lineHeight:23, padding:{top:16}, scrollBeyondLastLine:false, tabSize:activeCodeFile === "python" || activeCodeFile === "java" ? 4 : 2, insertSpaces:true, detectIndentation:false, automaticLayout:true, formatOnPaste:true, formatOnType:true }}/></div>
      </div>}
    </section>
  </form></>;
}
