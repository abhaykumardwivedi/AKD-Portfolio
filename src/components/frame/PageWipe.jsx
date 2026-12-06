// The paper-coloured layer that covers the screen between pages, with the next page's name in the middle.
// It is only a shell: usePageTransition animates it with the Web Animations API.
export default function PageWipe({ wipeRef, labelRef }) {
  return (
    <div id="wipe" ref={wipeRef} aria-hidden="true">
      <span className="serif" ref={labelRef} />
    </div>
  );
}
