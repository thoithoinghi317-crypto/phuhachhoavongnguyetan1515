import { createFileRoute, Link } from "@tanstack/react-router";
import { ExternalLink, Pause, Play, RotateCcw } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import {
  PREVIEW_CHANNEL,
  PREVIEW_CLOCKS,
  PREVIEW_SCREENS,
  type PreviewState,
} from "@/lib/preview-sample";

const TITLE = "Xem thử bố cục — Phủ Hách Hòa Chi Án";
const DESCRIPTION =
  "Trang soát phông chữ, bố cục và đồng hồ đếm ngược của game trên nhiều kích thước màn hình.";

export const Route = createFileRoute("/xem-thu/")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
      { name: "robots", content: "noindex, nofollow" },
    ],
  }),
  component: PreviewPanel,
});

const DEVICES = [
  { id: "phone-s", label: "Điện thoại nhỏ", w: 360, h: 640 },
  { id: "phone", label: "Điện thoại", w: 390, h: 844 },
  { id: "phone-l", label: "Điện thoại lớn", w: 430, h: 932 },
  { id: "tablet-p", label: "Máy tính bảng dọc", w: 820, h: 1180 },
  { id: "tablet-l", label: "Máy tính bảng ngang", w: 1180, h: 820 },
  { id: "laptop", label: "Máy tính xách tay", w: 1366, h: 768 },
  { id: "desktop", label: "Máy tính bàn", w: 1920, h: 1080 },
] as const;

const ZOOMS = [
  { value: 0.35, label: "35%" },
  { value: 0.5, label: "50%" },
  { value: 0.75, label: "75%" },
  { value: 1, label: "100%" },
] as const;

const chip = (on: boolean) =>
  `min-h-10 rounded border px-3 text-sm font-medium transition ${
    on
      ? "border-gold-bright bg-gold-bright text-lacquer"
      : "border-gold/35 bg-jade text-silk hover:bg-jade-light"
  }`;

const eyebrow = "font-subtitle text-[11px] font-bold uppercase tracking-[0.16em] text-gold";

function PreviewPanel() {
  const [state, setState] = useState<PreviewState>({ screen: "desk", sec: 90, max: 90 });
  const [running, setRunning] = useState(false);
  const [zoom, setZoom] = useState(0.5);
  const [picked, setPicked] = useState<string[]>(["phone", "tablet-p", "laptop"]);

  // Frames keep the address they were first given; later changes travel over the channel,
  // so a moving clock never reloads them.
  const initial = useRef(state);
  const latest = useRef(state);
  const channel = useRef<BroadcastChannel | null>(null);

  useEffect(() => {
    const ch = new BroadcastChannel(PREVIEW_CHANNEL);
    channel.current = ch;
    ch.onmessage = (event: MessageEvent<unknown>) => {
      if (event.data === "hello") ch.postMessage(latest.current);
    };
    return () => {
      ch.close();
      channel.current = null;
    };
  }, []);

  useEffect(() => {
    latest.current = state;
    channel.current?.postMessage(state);
  }, [state]);

  useEffect(() => {
    if (!running) return;
    const id = window.setInterval(() => {
      // At zero the clock starts over, so it can be watched hands-free.
      setState((s) => ({ ...s, sec: s.sec <= 0 ? s.max : s.sec - 1 }));
    }, 1000);
    return () => window.clearInterval(id);
  }, [running]);

  const hasClock = state.screen === "desk" || state.screen === "clue";
  const shown = DEVICES.filter((d) => picked.includes(d.id));
  const frameSrc = `/xem-thu/khung?man=${initial.current.screen}&giay=${initial.current.sec}&tong=${initial.current.max}`;

  return (
    <main className="min-h-dvh bg-lacquer px-4 py-5 text-silk sm:px-6">
      <div className="mx-auto max-w-7xl space-y-5">
        <header className="flex flex-wrap items-end justify-between gap-3">
          <div className="min-w-0">
            <p className={eyebrow}>Công cụ soát giao diện · dùng nội dung mẫu</p>
            <h1 className="font-display text-3xl font-bold tracking-wide text-gold-bright">
              Xem thử bố cục
            </h1>
          </div>
          <Link
            to="/"
            className="flex min-h-10 items-center rounded border border-gold/35 bg-jade px-3 text-sm font-medium text-silk hover:bg-jade-light"
          >
            Về trang game
          </Link>
        </header>

        <section
          aria-label="Tùy chọn xem thử"
          className="grid gap-5 rounded-lg border border-gold/25 bg-jade/40 p-4 lg:grid-cols-2"
        >
          <fieldset className="space-y-2">
            <legend className={eyebrow}>Màn hình thiết bị</legend>
            <div className="flex flex-wrap gap-2">
              {DEVICES.map((d) => {
                const on = picked.includes(d.id);
                return (
                  <button
                    key={d.id}
                    type="button"
                    aria-pressed={on}
                    onClick={() =>
                      setPicked((p) => (on ? p.filter((id) => id !== d.id) : [...p, d.id]))
                    }
                    className={chip(on)}
                  >
                    {d.label}{" "}
                    <span className="font-mono text-xs opacity-75">
                      {d.w}×{d.h}
                    </span>
                  </button>
                );
              })}
            </div>
          </fieldset>

          <fieldset className="space-y-2">
            <legend className={eyebrow}>Màn đang xem</legend>
            <div className="flex flex-wrap gap-2">
              {PREVIEW_SCREENS.map((s) => (
                <button
                  key={s.id}
                  type="button"
                  aria-pressed={state.screen === s.id}
                  onClick={() => setState((prev) => ({ ...prev, screen: s.id }))}
                  className={chip(state.screen === s.id)}
                >
                  {s.label}
                </button>
              ))}
            </div>
          </fieldset>

          <fieldset className="space-y-2" disabled={!hasClock}>
            <legend className={eyebrow}>Đồng hồ đếm ngược</legend>
            {hasClock ? null : (
              <p className="text-sm text-mist">Màn này không có đồng hồ. Chọn “Màn chơi” để soát.</p>
            )}
            <div className={`space-y-3 ${hasClock ? "" : "opacity-40"}`}>
              <div className="flex flex-wrap gap-2">
                {PREVIEW_CLOCKS.map((c) => (
                  <button
                    key={c.max}
                    type="button"
                    aria-pressed={state.max === c.max}
                    onClick={() => setState((prev) => ({ ...prev, max: c.max, sec: c.max }))}
                    className={chip(state.max === c.max)}
                  >
                    {c.label}
                  </button>
                ))}
              </div>
              <div className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-3">
                <input
                  type="range"
                  aria-label="Số giây còn lại"
                  min={0}
                  max={state.max}
                  value={state.sec}
                  onChange={(e) => setState((prev) => ({ ...prev, sec: Number(e.target.value) }))}
                  className="w-full accent-gold-bright"
                />
                <output className="w-16 text-right font-mono text-lg font-bold text-gold-bright">
                  {state.sec}s
                </output>
              </div>
              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={() => setRunning((r) => !r)}
                  className={`${chip(running)} flex items-center gap-1.5`}
                >
                  {running ? (
                    <Pause className="h-4 w-4" aria-hidden="true" />
                  ) : (
                    <Play className="h-4 w-4" aria-hidden="true" />
                  )}
                  {running ? "Dừng đồng hồ" : "Chạy đồng hồ"}
                </button>
                <button
                  type="button"
                  onClick={() => setState((prev) => ({ ...prev, sec: prev.max }))}
                  className={`${chip(false)} flex items-center gap-1.5`}
                >
                  <RotateCcw className="h-4 w-4" aria-hidden="true" />
                  Đầy giờ
                </button>
                <button
                  type="button"
                  onClick={() => setState((prev) => ({ ...prev, sec: Math.min(prev.max, 5) }))}
                  className={chip(false)}
                >
                  5 giây cuối
                </button>
                <button
                  type="button"
                  onClick={() => setState((prev) => ({ ...prev, sec: 0 }))}
                  className={chip(false)}
                >
                  Hết giờ
                </button>
              </div>
            </div>
          </fieldset>

          <fieldset className="space-y-2">
            <legend className={eyebrow}>Thu phóng khung</legend>
            <div className="flex flex-wrap gap-2">
              {ZOOMS.map((z) => (
                <button
                  key={z.value}
                  type="button"
                  aria-pressed={zoom === z.value}
                  onClick={() => setZoom(z.value)}
                  className={chip(zoom === z.value)}
                >
                  {z.label}
                </button>
              ))}
            </div>
            <p className="text-sm text-mist">
              Chọn 100% để thấy chữ đúng cỡ thật. Các khung bấm, cuộn được như đang chơi.
            </p>
          </fieldset>
        </section>

        <section aria-labelledby="font-heading" className="space-y-3">
          <h2 id="font-heading" className={eyebrow}>
            Mẫu phông chữ
          </h2>
          <dl className="grid gap-3 md:grid-cols-2 xl:grid-cols-4">
            <div className="rounded-lg border border-gold/25 bg-jade/40 p-4">
              <dt className="text-xs text-mist">Tiêu đề · iCiel BC Downtown</dt>
              <dd className="mt-1 font-display text-3xl font-bold leading-tight text-gold-bright">
                Phủ Hách Hòa Chi Án
              </dd>
            </div>
            <div className="rounded-lg border border-gold/25 bg-jade/40 p-4">
              <dt className="text-xs text-mist">Phụ đề · Zalando Sans SemiExpanded</dt>
              <dd className="mt-1 font-subtitle text-sm font-bold uppercase tracking-[0.16em] text-silk">
                Giai đoạn I · Rút lệnh bài nhập vai
              </dd>
            </div>
            <div className="rounded-lg border border-gold/25 bg-jade/40 p-4">
              <dt className="text-xs text-mist">Nội dung · Niramit</dt>
              <dd className="mt-1 font-sans text-[15px] leading-relaxed text-silk">
                Đêm rằm, trăng ngả về tây; người gác cổng vẫn đứng lặng trước điện. “Ẩn, ượng, ễ, ỹ,
                đ” — đủ dấu.
              </dd>
            </div>
            <div className="rounded-lg border border-gold/25 bg-jade/40 p-4">
              <dt className="text-xs text-mist">Chữ số · đều chiều rộng</dt>
              <dd className="mt-1 font-mono text-2xl font-bold leading-snug text-gold-bright">
                0123456789
                <br />
                90 · 15 · 05 · 11
              </dd>
            </div>
          </dl>
        </section>

        <section aria-label="Các khung thiết bị" className="flex flex-wrap items-start gap-6 pb-10">
          {shown.length === 0 ? (
            <p className="text-sm text-mist">Chọn ít nhất một thiết bị ở trên để xem.</p>
          ) : null}
          {shown.map((d) => (
            <figure key={d.id} className="max-w-full">
              <figcaption className="mb-2 flex items-center justify-between gap-3 text-sm">
                <span className="min-w-0 truncate font-semibold text-silk">
                  {d.label}{" "}
                  <span className="font-mono text-xs text-gold">
                    {d.w}×{d.h}
                  </span>
                </span>
                <a
                  href={`/xem-thu/khung?man=${state.screen}&giay=${state.sec}&tong=${state.max}`}
                  target="_blank"
                  rel="noreferrer"
                  className="flex shrink-0 items-center gap-1 text-xs text-gold-bright underline-offset-2 hover:underline"
                >
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  Mở riêng
                </a>
              </figcaption>
              <div className="max-w-full overflow-x-auto">
                <div
                  className="overflow-hidden rounded-md border border-gold/40 bg-lacquer shadow-lg"
                  style={{ width: d.w * zoom, height: d.h * zoom }}
                >
                  <iframe
                    title={`${d.label} ${d.w}×${d.h}`}
                    src={frameSrc}
                    width={d.w}
                    height={d.h}
                    className="block origin-top-left border-0"
                    style={{ transform: `scale(${zoom})` }}
                  />
                </div>
              </div>
            </figure>
          ))}
        </section>
      </div>
    </main>
  );
}
