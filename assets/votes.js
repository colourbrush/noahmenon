// Community counter: new AI-made content is only written when people ask for it or use what's there.
// Counts live in a free Cloudflare Worker ("noah-votes"). No names, accounts or cookies are stored.
// ROUND = the drop being voted for. After publishing one, move its number up by 1 (that restarts the count at 0).
export const TARGET = 100;
export const ROUND = { problem: "04", quiz: "04" };
const API = "https://noah-votes.gbqbxzjj6p.workers.dev/";
const key = (k) => `${k}-${ROUND[k]}`;
const mem = { get(k) { try { return localStorage.getItem("noah.v." + k); } catch { return null; } }, set(k, v) { try { localStorage.setItem("noah.v." + k, v); } catch {} } };
async function call(k, method) { const r = await fetch(`${API}?k=${key(k)}`, { method }); if (!r.ok) throw new Error("HTTP " + r.status); return (await r.json())[key(k)] || 0; }

// One finished quiz or cleared grid per browser per day counts as one play.
export function countPlay() {
  const day = new Date(Date.now() + 9 * 3600e3).toISOString().slice(0, 10), id = key("quiz") + "." + day;
  if (mem.get("play") === id) return; mem.set("play", id); call("quiz", "POST").catch(() => {});
}

const TEXT = {
  problem: { kicker: "Community vote", h: "Want another problem?", p: `At ${TARGET} votes, the AI researches the news and writes the next one.`, btn: "Vote for the next problem", unit: "votes" },
  quiz: { kicker: "Next drop", h: "Play to unlock new questions", p: `At ${TARGET} plays, the AI writes 12 new questions and a new Link-4 grid. Finishing a quiz or clearing a grid counts, once a day.`, unit: "plays" }
};
export function mountVotes(root = document) {
  root.querySelectorAll("[data-vote]").forEach(async (el) => {
    const k = el.dataset.vote, t = TEXT[k]; if (!t || el.dataset.on) return; el.dataset.on = "1";
    el.innerHTML = `<div class="kicker">${t.kicker}</div><h3 class="vh">${t.h}</h3><p class="vp">${t.p}</p>
      <div class="vbar" role="progressbar" aria-valuemin="0" aria-valuemax="${TARGET}" aria-label="${t.unit}"><i></i></div>
      <div class="vrow"><span class="vn" aria-live="polite">Counting…</span>${t.btn ? `<button class="btn solid" type="button">${t.btn}</button>` : ""}</div>`;
    const n = el.querySelector(".vn"), bar = el.querySelector(".vbar"), b = el.querySelector("button");
    const show = (v) => { n.textContent = v >= TARGET ? `${v} ${t.unit}. Unlocked! The next one lands on Saturday.` : `${v} of ${TARGET} ${t.unit}`; bar.setAttribute("aria-valuenow", Math.min(v, TARGET)); bar.firstElementChild.style.width = Math.max(v ? 2 : 0, Math.min(100, v / TARGET * 100)) + "%"; };
    const voted = () => { b.disabled = true; b.textContent = "Vote counted. Thanks!"; };
    if (b) { if (mem.get(key(k))) voted(); b.onclick = async () => { b.disabled = true; try { show(await call(k, "POST")); mem.set(key(k), "1"); voted(); } catch { b.disabled = false; n.textContent = "Couldn't reach the counter. Try again in a minute."; } }; }
    try { show(await call(k, "GET")); } catch { n.textContent = "The counter is offline right now."; }
  });
}
