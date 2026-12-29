export default function LoadingScreen() {
  return (
    <div className="loading-screen" role="status" aria-live="polite">
      <div className="loading-mark" aria-hidden="true">
        <span />
        <span />
        <span />
      </div>
      <p>SETTING THE SCENE</p>
      <span className="loading-caption">Preparing Rahul’s workspace</span>
    </div>
  );
}
