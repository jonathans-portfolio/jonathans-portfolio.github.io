"use client";

import { useMemo, useState } from "react";
import { bricolage } from "@/fonts/bricolage";

const GREEN = "#1f6f4a";
const ORANGE = "#ff7a3d";
const CREAM = "#fff8ec";

type Screen = "vendors" | "stall" | "basket" | "done";
const FLOW: { id: Screen; name: string }[] = [
  { id: "vendors", name: "Choose your vendor" },
  { id: "stall", name: "Their stall today" },
  { id: "basket", name: "Basket" },
  { id: "done", name: "Order sent" },
];

const VENDORS = [
  { id: "nakato", name: "Mama Nakato", stall: "Row C, stall 14", since: "Your vendor since 2021", colour: "#ff7a3d", stars: "Knows you like them ripe" },
  { id: "okello", name: "Okello", stall: "Row A, stall 3", since: "Nearest stall today", colour: "#1f6f4a", stars: "Fastest packer" },
  { id: "aisha", name: "Aisha", stall: "Row F, stall 22", since: "New this month", colour: "#7a4cff", stars: "Organic greens" },
];

type Item = { id: string; name: string; unit: string; price: number; art: React.ReactNode };
const ITEMS: Item[] = [
  { id: "tomato", name: "Tomatoes", unit: "heap of 6", price: 2000, art: <><circle cx="20" cy="22" r="10" fill="#e5412d" /><circle cx="30" cy="24" r="9" fill="#f05a3f" /><path d="M18 12 l2 -4 l2 4" stroke="#1f6f4a" strokeWidth="2" fill="none" /></> },
  { id: "matooke", name: "Matooke", unit: "bunch", price: 25000, art: <>{[0, 1, 2, 3].map((i) => <path key={i} d={`M${10 + i * 6} 30 Q${14 + i * 6} 10 ${24 + i * 5} 8`} stroke="#3f8f3a" strokeWidth="5" strokeLinecap="round" fill="none" />)}</> },
  { id: "avocado", name: "Avocados", unit: "3 pieces", price: 3000, art: <><ellipse cx="24" cy="22" rx="10" ry="13" fill="#3d6b2a" /><ellipse cx="24" cy="25" rx="6" ry="8" fill="#d7e59a" /><circle cx="24" cy="27" r="4" fill="#7a4a2a" /></> },
  { id: "onion", name: "Red onions", unit: "1 kg", price: 4000, art: <><path d="M24 8 Q36 20 32 30 Q28 38 24 38 Q20 38 16 30 Q12 20 24 8 Z" fill="#9b3a6a" /><path d="M24 8 V3" stroke="#3f8f3a" strokeWidth="2" /></> },
  { id: "greens", name: "Dodo greens", unit: "bundle", price: 1000, art: <>{[0, 1, 2].map((i) => <ellipse key={i} cx={16 + i * 8} cy={20} rx="5" ry="12" fill={["#2e7d32", "#43a047", "#2e7d32"][i]} transform={`rotate(${(i - 1) * 18} ${16 + i * 8} 30)`} />)}</> },
  { id: "pineapple", name: "Pineapple", unit: "1 large", price: 5000, art: <><ellipse cx="24" cy="26" rx="9" ry="12" fill="#f2b632" /><path d="M18 14 L24 2 L30 14" fill="#3f8f3a" /><path d="M17 22 L31 32 M31 22 L17 32" stroke="#c98a1a" strokeWidth="1.2" /></> },
];

const ugx = (n: number) => `UGX ${n.toLocaleString("en")}`;

export default function Soko() {
  const [screen, setScreen] = useState<Screen>("vendors");
  const [vendor, setVendor] = useState(VENDORS[0]);
  const [basket, setBasket] = useState<Record<string, number>>({});
  const [bump, setBump] = useState(0);
  const count = Object.values(basket).reduce((a, b) => a + b, 0);
  const total = useMemo(() => ITEMS.reduce((a, it) => a + (basket[it.id] ?? 0) * it.price, 0), [basket]);

  const add = (id: string, d: number) => {
    setBasket((b) => ({ ...b, [id]: Math.max(0, (b[id] ?? 0) + d) }));
    if (d > 0) setBump((x) => x + 1);
  };

  return (
    <div className={`${bricolage.className} bg-[#f5ecd9] text-[#17251d]`}>
      <div className="shell grid-12 gap-y-10 pb-[var(--s-10)] pt-12">
        <header className="col-span-12 lg:col-span-4">
          <p className="mt-5 max-w-[42ch] text-[1.08rem] leading-relaxed text-[#17251d]/80">
            Online grocery usually erases the market vendor. Soko (&ldquo;market&rdquo; in Swahili) does the opposite: you choose the <strong>person</strong> first, then the produce they have today. Use the phone; it works.
          </p>
          <p className="label mt-4 text-[#17251d]/60">Payments are simulated. Vendors and prices are fictional.</p>

          {/* flow map */}
          <nav aria-label="Prototype flow" className="mt-8">
            <p className="label mb-3 text-[#17251d]/60">Flow map · you are on the highlighted screen</p>
            <ol className="relative space-y-2 border-l-2 border-dashed border-[#1f6f4a]/40 pl-5">
              {FLOW.map((f, i) => (
                <li key={f.id}>
                  <button
                    type="button"
                    onClick={() => setScreen(f.id)}
                    aria-current={screen === f.id ? "step" : undefined}
                    className={`relative w-full rounded-lg border px-3 py-2 text-left transition-colors ${screen === f.id ? "border-[#1f6f4a] bg-[#1f6f4a] text-white" : "border-[#1f6f4a]/30 bg-white/60 hover:border-[#1f6f4a]"}`}
                  >
                    <span aria-hidden className={`absolute -left-[29px] top-1/2 h-3 w-3 -translate-y-1/2 rounded-full border-2 border-[#1f6f4a] ${screen === f.id ? "bg-[#ff7a3d]" : "bg-[#f5ecd9]"}`} />
                    <span className="label mr-2 opacity-70">0{i + 1}</span>
                    {f.name}
                  </button>
                </li>
              ))}
            </ol>
          </nav>
        </header>

        {/* the device */}
        <div className="col-span-12 flex justify-center lg:col-span-4">
          <div className="relative h-[680px] w-[340px] max-w-full rounded-[44px] border-[10px] border-[#17251d] bg-[#fff8ec] shadow-[0_40px_80px_-30px_rgba(23,37,29,0.6)]">
            <div className="absolute left-1/2 top-2 h-5 w-24 -translate-x-1/2 rounded-full bg-[#17251d]" aria-hidden />
            <div key={screen} className="absolute inset-0 overflow-y-auto overflow-x-hidden rounded-[34px] pt-10 [animation:shutter_520ms_cubic-bezier(0.2,0.8,0.2,1)]">
              {screen === "vendors" && (
                <div className="px-5 pb-6">
                  <p className="label text-[#17251d]/60">Good morning · Central Market</p>
                  <h2 className="mt-1 text-[1.7rem] font-bold leading-tight">Who&rsquo;s shopping for you today?</h2>
                  <ul className="mt-4 space-y-3">
                    {VENDORS.map((v) => (
                      <li key={v.id}>
                        <button type="button" onClick={() => { setVendor(v); setScreen("stall"); }} className="flex w-full items-center gap-3 rounded-2xl bg-white p-3 text-left shadow-sm ring-1 ring-black/5 transition hover:ring-[#1f6f4a]">
                          <span className="grid h-14 w-14 shrink-0 place-items-center rounded-full text-[1.3rem] font-bold text-white" style={{ background: v.colour }}>
                            {v.name.split(" ").map((w) => w[0]).join("")}
                          </span>
                          <span className="flex-1">
                            <span className="block text-[1.1rem] font-semibold">{v.name}</span>
                            <span className="block text-[0.85rem] text-[#17251d]/65">{v.stall}</span>
                            <span className="mt-1 inline-block rounded-full bg-[#f5ecd9] px-2 py-0.5 text-[0.72rem]">{v.since}</span>
                          </span>
                          <span aria-hidden className="text-[1.4rem] text-[#1f6f4a]">›</span>
                        </button>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
              {screen === "stall" && (
                <div className="px-5 pb-24">
                  <button type="button" onClick={() => setScreen("vendors")} className="label text-[#1f6f4a]">‹ Vendors</button>
                  <div className="mt-2 flex items-center gap-3">
                    <span className="grid h-12 w-12 place-items-center rounded-full font-bold text-white" style={{ background: vendor.colour }}>{vendor.name.split(" ").map((w) => w[0]).join("")}</span>
                    <div>
                      <h2 className="text-[1.4rem] font-bold leading-tight">{vendor.name}&rsquo;s stall</h2>
                      <p className="text-[0.82rem] text-[#17251d]/65">{vendor.stars}</p>
                    </div>
                  </div>
                  <ul className="mt-4 grid grid-cols-2 gap-3">
                    {ITEMS.map((it, k) => (
                      <li key={it.id} className="pop-in rounded-2xl bg-white p-3 ring-1 ring-black/5" style={{ animationDelay: `${120 + k * 60}ms` }}>
                        <svg viewBox="0 0 48 40" className="h-16 w-full" aria-hidden>{it.art}</svg>
                        <p className="mt-1 font-semibold leading-tight">{it.name}</p>
                        <p className="text-[0.75rem] text-[#17251d]/60">{it.unit}</p>
                        {/* hand-written price tag */}
                        <p className="mt-1 inline-block -rotate-3 rounded bg-[#ff7a3d] px-1.5 text-[0.8rem] font-bold tabular-nums text-white">{ugx(it.price)}</p>
                        <div className="mt-2 flex items-center justify-between">
                          <button type="button" aria-label={`Remove one ${it.name}`} onClick={() => add(it.id, -1)} className="h-9 w-9 rounded-full border border-[#1f6f4a] text-[1.2rem] text-[#1f6f4a]">−</button>
                          <span className="tabular-nums" aria-live="polite">{basket[it.id] ?? 0}</span>
                          <button type="button" aria-label={`Add one ${it.name}`} onClick={() => add(it.id, 1)} className="h-9 w-9 rounded-full bg-[#1f6f4a] text-[1.2rem] text-white">+</button>
                        </div>
                      </li>
                    ))}
                  </ul>
                  <button type="button" disabled={!count} onClick={() => setScreen("basket")} className="sticky bottom-3 mt-4 flex w-full items-center justify-between rounded-full bg-[#17251d] px-5 py-3.5 text-white disabled:opacity-40">
                    <span>Basket <span key={bump} className="ml-1 inline-block rounded-full bg-[#ff7a3d] px-2 tabular-nums [animation:pop_360ms_ease-out]">{count}</span></span>
                    <span className="tabular-nums">{ugx(total)}</span>
                  </button>
                </div>
              )}
              {screen === "basket" && (
                <div className="px-5 pb-6">
                  <button type="button" onClick={() => setScreen("stall")} className="label text-[#1f6f4a]">‹ Back to the stall</button>
                  <h2 className="mt-2 text-[1.6rem] font-bold">Your basket</h2>
                  <p className="text-[0.85rem] text-[#17251d]/65">Packed by {vendor.name}, {vendor.stall}</p>
                  <ul className="mt-4 divide-y divide-black/10 rounded-2xl bg-white px-4 ring-1 ring-black/5">
                    {ITEMS.filter((it) => basket[it.id]).map((it) => (
                      <li key={it.id} className="flex items-center justify-between py-3">
                        <span>{basket[it.id]} × {it.name}</span>
                        <span className="tabular-nums">{ugx(basket[it.id] * it.price)}</span>
                      </li>
                    ))}
                    {!count ? <li className="py-4 text-[#17251d]/60">Nothing yet. Pop back to the stall.</li> : null}
                  </ul>
                  <label className="mt-4 block text-[0.9rem]">
                    Note for {vendor.name.split(" ").pop()}
                    <textarea rows={2} defaultValue="Ripe ones for today please, and greens for Sunday." className="mt-1 w-full rounded-xl border border-black/15 bg-white p-2 text-[0.9rem]" />
                  </label>
                  <div className="mt-4 rounded-2xl bg-[#f5ecd9] p-4">
                    <div className="flex justify-between"><span>Produce</span><span className="tabular-nums">{ugx(total)}</span></div>
                    <div className="flex justify-between text-[#17251d]/70"><span>Boda delivery</span><span className="tabular-nums">{ugx(count ? 3000 : 0)}</span></div>
                    <div className="mt-2 flex justify-between border-t border-black/10 pt-2 font-bold"><span>Total</span><span className="tabular-nums">{ugx(total + (count ? 3000 : 0))}</span></div>
                  </div>
                  <button type="button" disabled={!count} onClick={() => setScreen("done")} className="mt-4 w-full rounded-full bg-[#1f6f4a] py-3.5 font-semibold text-white disabled:opacity-40">
                    Pay with mobile money (simulated)
                  </button>
                </div>
              )}
              {screen === "done" && (
                <div className="flex h-full flex-col items-center justify-center px-6 pb-10 text-center">
                  <svg viewBox="0 0 80 80" className="h-24 w-24" aria-hidden>
                    <circle cx="40" cy="40" r="36" fill={GREEN} />
                    <path d="M24 41 L35 52 L57 29" stroke={CREAM} strokeWidth="6" fill="none" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                  <h2 className="mt-4 text-[1.6rem] font-bold leading-tight">{vendor.name} is packing your basket</h2>
                  <p className="mt-2 text-[#17251d]/70">A boda will collect it from {vendor.stall} in about 25 minutes. This is a prototype: nothing was charged.</p>
                  <button type="button" onClick={() => { setBasket({}); setScreen("vendors"); }} className="mt-6 rounded-full border border-[#1f6f4a] px-5 py-2.5 text-[#1f6f4a]">Start again</button>
                </div>
              )}
            </div>
          </div>
        </div>

        <aside className="col-span-12 space-y-6 lg:col-span-4">
          {[
            ["Person before produce", "The first screen is people, not products. Your usual vendor is pinned with how long you've bought from them."],
            ["Prices like price tags", "Prices sit on tilted orange tags, as they do on the stall, set in tabular numerals so totals line up."],
            ["A note, not a filter", "Instead of ripeness filters, you write to your vendor. They already know what you mean."],
            ["Delivery by boda", "The last step names the stall and the rider, so the chain of people stays visible."],
          ].map(([k, v], i) => (
            <div key={k} className="border-t-2 border-[#17251d] pt-3">
              <p className="label" style={{ color: i % 2 ? ORANGE : GREEN }}>Principle {i + 1}</p>
              <p className="mt-1 text-[1.3rem] font-bold leading-tight">{k}</p>
              <p className="mt-1 text-[#17251d]/75">{v}</p>
            </div>
          ))}
        </aside>
      </div>
      <style>{`@keyframes shutter{from{clip-path:inset(0 0 100% 0)}to{clip-path:inset(0 0 0 0)}}@keyframes pop{0%{transform:scale(1)}40%{transform:scale(1.35)}100%{transform:scale(1)}}`}</style>
    </div>
  );
}
