const urlInput = document.getElementById("yt-url");
const processBtn = document.getElementById("process-btn");

const shortsOut = document.getElementById("shorts-output");
const captionsOut = document.getElementById("captions-output");
const metaOut = document.getElementById("meta-output");
const thumbOut = document.getElementById("thumb-output");
const gradeOut = document.getElementById("grade-output");

function extractVideoId(url) {
  const regExp = /(?:youtube\.com\/(?:watch\?v=|shorts\/|embed\/)|youtu\.be\/)([a-zA-Z0-9_-]{11})/;
  const match = url.match(regExp);
  return match ? match[1] : null;
}

function formatSeconds(sec) {
  const mins = String(Math.floor(sec / 60)).padStart(2, "0");
  const remSec = String(sec % 60).padStart(2, "0");
  return `${mins}:${remSec}`;
}

function copyText(textToCopy, buttonEl) {
  navigator.clipboard.writeText(textToCopy).then(() => {
    const oldText = buttonEl.textContent;
    buttonEl.textContent = "Copied!";
    setTimeout(() => {
      buttonEl.textContent = oldText;
    }, 1400);
  });
}

processBtn.addEventListener("click", () => {
  const url = urlInput.value.trim();
  const videoId = extractVideoId(url);

  if (!videoId) {
    alert("Kripya ek sahi YouTube video link paste karein!");
    return;
  }

  // 1. 30-second Shorts clips with adjustable start second
  shortsOut.innerHTML = `
    <div style="margin-bottom:8px;"><strong>Video ID:</strong> ${videoId}</div>
    <label style="display:block; margin-bottom:8px; font-size:0.8rem;">
      Start Second: <input type="number" id="start-sec" value="0" min="0" step="10" style="width:70px; padding:3px 6px; border-radius:4px; border:1px solid #334155; background:#0f172a; color:#f8fafc;" />
    </label>
    <div id="clips-list" style="font-size:0.82rem; line-height:1.6;"></div>
  `;

  const startSecInput = document.getElementById("start-sec");
  const clipsList = document.getElementById("clips-list");

  function renderClips() {
    const start = Math.max(0, parseInt(startSecInput.value || "0", 10));
    clipsList.innerHTML = `
      • Clip #1: ${formatSeconds(start)} – ${formatSeconds(start + 30)} (30s)<br>
      • Clip #2: ${formatSeconds(start + 30)} – ${formatSeconds(start + 60)} (30s)<br>
      • Clip #3: ${formatSeconds(start + 60)} – ${formatSeconds(start + 90)} (30s)
    `;
  }
  renderClips();
  startSecInput.addEventListener("input", renderClips);

  // 2. Auto Captions + Copy button
  const sampleCaptions = `[00:00] Aaj hum dekhenge sabse aasan tarika!
[00:10] Is step ko dhyan se follow karein.
[00:20] 30 second mein poora result tayyar.`;

  captionsOut.innerHTML = `
    <pre style="white-space:pre-wrap; font-family:inherit; margin-bottom:8px; font-size:0.8rem;">${sampleCaptions}</pre>
    <button type="button" id="copy-cap-btn" style="padding:5px 10px; border-radius:6px; border:1px solid #38bdf8; background:transparent; color:#38bdf8; cursor:pointer; font-size:0.78rem;">Copy Captions</button>
  `;
  document.getElementById("copy-cap-btn").addEventListener("click", (e) => {
    copyText(sampleCaptions, e.target);
  });

  // 3. Title & Description + Copy button
  const sampleTitle = "Ye Trick Aapka Time Bachayegi! 🔥 #shorts";
  const sampleDesc = `Video ID: ${videoId}\n30-second Shorts highlight with auto captions and color grading.\n#shorts #ytshorts #ai #videoediting`;

  metaOut.innerHTML = `
    <div style="margin-bottom:6px; font-size:0.82rem;"><strong>Title:</strong> ${sampleTitle}</div>
    <div style="margin-bottom:8px; font-size:0.78rem; color:#cbd5e1;"><strong>Description:</strong><br>${sampleDesc.replace(/\n/g, "<br>")}</div>
    <button type="button" id="copy-meta-btn" style="padding:5px 10px; border-radius:6px; border:1px solid #38bdf8; background:transparent; color:#38bdf8; cursor:pointer; font-size:0.78rem;">Copy Title & Desc</button>
  `;
  document.getElementById("copy-meta-btn").addEventListener("click", (e) => {
    copyText(`${sampleTitle}\n\n${sampleDesc}`, e.target);
  });

  // 4. Thumbnail preview with Shorts badge
  const thumbUrl = `https://img.youtube.com/vi/${videoId}/hqdefault.jpg`;
  thumbOut.innerHTML = `
    <div style="position:relative; border-radius:6px; overflow:hidden; margin-bottom:6px;">
      <img id="thumb-img" src="${thumbUrl}" alt="Thumbnail" style="width:100%; display:block;" />
      <span style="position:absolute; bottom:6px; left:6px; background:rgba(15,23,42,0.85); color:#38bdf8; padding:2px 7px; border-radius:4px; font-size:0.72rem; font-weight:600;">9:16 SHORTS PREVIEW</span>
    </div>
    <div style="font-size:0.78rem;">YouTube Thumbnail loaded</div>
  `;

  // 5. Color Grading controls (Brightness, Contrast, Saturation)
  gradeOut.innerHTML = `
    <label style="display:block; margin-bottom:5px; font-size:0.8rem;">
      Brightness: <span id="b-val">108%</span>
      <input type="range" id="bright-range" min="70" max="140" value="108" style="width:100%;" />
    </label>
    <label style="display:block; margin-bottom:5px; font-size:0.8rem;">
      Contrast: <span id="c-val">115%</span>
      <input type="range" id="contrast-range" min="70" max="150" value="115" style="width:100%;" />
    </label>
    <label style="display:block; margin-bottom:5px; font-size:0.8rem;">
      Saturation: <span id="s-val">115%</span>
      <input type="range" id="sat-range" min="50" max="160" value="115" style="width:100%;" />
    </label>
  `;

  const img = document.getElementById("thumb-img");
  const bRange = document.getElementById("bright-range");
  const cRange = document.getElementById("contrast-range");
  const sRange = document.getElementById("sat-range");

  function applyGrading() {
    document.getElementById("b-val").textContent = `${bRange.value}%`;
    document.getElementById("c-val").textContent = `${cRange.value}%`;
    document.getElementById("s-val").textContent = `${sRange.value}%`;
    img.style.filter = `brightness(${bRange.value}%) contrast(${cRange.value}%) saturate(${sRange.value}%)`;
  }

  applyGrading();
  bRange.addEventListener("input", applyGrading);
  cRange.addEventListener("input", applyGrading);
  sRange.addEventListener("input", applyGrading);
});