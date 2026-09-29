export default function NotFound() {
  return (
    <main className="shell not-found">
      <p className="identity">404</p>
      <h1>페이지를 찾지 못했어요.</h1>
      <p>주소를 확인하거나, 지금까지 만든 것들을 둘러보세요.</p>
      <a className="text-link" href="/">
        만든 것들 보러 가기 <span aria-hidden="true" className="arrow" />
      </a>
    </main>
  );
}
