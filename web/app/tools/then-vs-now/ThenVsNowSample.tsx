/* An example of what the tool returns, shown next to it: the Year in Frames
 * card layout and the AI read. The frames are left empty on purpose. The site
 * never shows staged progress photos, and the card says the inputs are made up. */

const MONTHS = ["Jan", "Mar", "May", "Jul", "Sep", "Dec"];

export default function ThenVsNowSample() {
  const year = new Date().getFullYear();
  return (
    <div className="g1-sample">
      <div className="g1-sample-head">
        <span className="g1-sample-tag">Example result</span>
        <span className="g1-sample-meta">6 photos · 11 months · goal: lose fat</span>
      </div>

      <div className="tv-sample-card" role="img"
        aria-label={`Example Year in Frames card: six frames from January to December ${year}, 12 pounds down`}>
        <p className="tv-sample-card-title">My {year} in frames</p>
        <p className="tv-sample-card-sub">6 photos · 11 months · −12 lb</p>
        <ol className="tv-sample-frames" aria-hidden>
          {MONTHS.map((m) => (
            <li key={m}>
              <span>{m}</span>
            </li>
          ))}
        </ol>
        <p className="tv-sample-card-foot">gainframe.app</p>
      </div>

      <dl className="g1-sample-rows">
        <div>
          <dt>Fat</dt>
          <dd>
            <strong>Clear fat loss</strong>
            <span>Waist visibly narrower from the front.</span>
          </dd>
        </div>
        <div>
          <dt>Muscle</dt>
          <dd>
            <strong>Likely kept</strong>
            <span>Shoulders and arms held their shape as the midsection leaned out.</span>
          </dd>
        </div>
        <div>
          <dt>Next steps</dt>
          <dd>
            <strong>Three steps for your goal</strong>
            <span>Training and nutrition steps for the next stretch.</span>
          </dd>
        </div>
      </dl>

      <p className="g1-sample-foot">Made-up example. Your card uses your photos, and the read comes from them.</p>
    </div>
  );
}
