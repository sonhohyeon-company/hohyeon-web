// Static markup stays hidden without JavaScript; image links still open normally.
export function GalleryViewer({ fallbackImage }: { fallbackImage: string }) {
  return (
    <dialog className="image-viewer" aria-labelledby="viewer-title" aria-describedby="viewer-help">
      <div className="viewer-header">
        <div>
          <h2 id="viewer-title">프로젝트 화면</h2>
          <p className="viewer-caption" aria-live="polite" aria-atomic="true" />
        </div>
        <button className="viewer-close" type="button" data-viewer-close>
          닫기 <span aria-hidden="true">Esc</span>
        </button>
      </div>
      <div className="viewer-stage" aria-busy="false">
        <p className="viewer-loading">화면을 불러오는 중입니다.</p>
        <p className="viewer-error" role="alert" hidden>
          화면을 불러오지 못했어요. <a href={fallbackImage} target="_blank" rel="noreferrer">원본 이미지 새 탭에서 보기</a>
        </p>
      </div>
      <div className="viewer-footer">
        <button type="button" data-viewer-previous><span className="control-arrow control-arrow--previous" aria-hidden="true" /> 이전</button>
        <p id="viewer-help">방향키로 넘기고 Esc로 닫기</p>
        <button type="button" data-viewer-next>다음 <span className="control-arrow" aria-hidden="true" /></button>
      </div>
    </dialog>
  );
}
