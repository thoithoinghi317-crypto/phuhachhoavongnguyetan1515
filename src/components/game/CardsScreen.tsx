import { ArrowRight, LockKeyhole } from "lucide-react";
import { useEffect, useState } from "react";
import { ROLES, shuffleRoleCards, type PublicRole } from "@/lib/game/content";
import { RoleGlyph } from "./RoleArt";

type Props = {
  pending: boolean;
  error: string | null;
  /** When the 30-second cooldown between sessions ends (epoch ms), if one is running. */
  retryAt: number | null;
  onEnter: (roleId: number) => void;
};

const DROPS = ["lg:mt-0", "lg:mt-5", "lg:mt-2", "lg:mt-6", "lg:mt-1", "lg:mt-4"];

export function CardsScreen({ pending, error, retryAt, onEnter }: Props) {
  const [role, setRole] = useState<PublicRole | null>(null);
  const [deck, setDeck] = useState<PublicRole[] | null>(null);
  const [waitSec, setWaitSec] = useState(0);

  useEffect(() => {
    setDeck(shuffleRoleCards());
  }, []);

  useEffect(() => {
    if (retryAt === null) {
      setWaitSec(0);
      return;
    }
    const tick = () => setWaitSec(Math.max(0, Math.ceil((retryAt - Date.now()) / 1000)));
    tick();
    const id = window.setInterval(tick, 500);
    return () => window.clearInterval(id);
  }, [retryAt]);

  return (
    <main className="flex flex-1 flex-col items-center justify-center overflow-y-auto p-4 sm:p-6">
      <div className="motion-enter w-full max-w-6xl">
        <div className="mb-5 text-center">
          <span className="text-[11px] font-semibold font-subtitle uppercase tracking-[0.22em] text-gold">
            Giai Đoạn I · Rút Lệnh Bài Nhập Vai
          </span>
          <h1 className="mt-1 font-display text-3xl font-bold text-gold-bright sm:text-4xl">
            Chọn Một Lệnh Bài Trên Xà Ngang
          </h1>
          <p className="mt-1 font-subtitle text-xs text-mist sm:text-sm">
            Sáu lệnh bài được xáo ngẫu nhiên mỗi lượt và đều úp kín. Chọn một thẻ để biết thân phận
            của bạn; phe ẩn vẫn được niêm phong.
          </p>
        </div>

        {role === null ? (
          <>
            <div className="wood-beam mx-4 hidden h-3.5 rounded-full border border-gold/45 shadow-xl lg:block" />
            <div className="grid grid-cols-2 gap-4 px-2 sm:grid-cols-3 lg:grid-cols-6 lg:gap-3 lg:px-6">
              {ROLES.map((_, idx) => (
                <button
                  key={idx}
                  type="button"
                  aria-label={`Rút lệnh bài ${idx + 1}`}
                  disabled={deck === null}
                  onClick={() => {
                    const drawn = deck?.[idx];
                    if (drawn) setRole(drawn);
                  }}
                  className={`tally-hang group flex cursor-pointer flex-col items-center focus:outline-hidden ${DROPS[idx] ?? ""}`}
                >
                  <span className="hidden h-6 w-0.5 bg-vermilion lg:block" />
                  <span
                    style={{ animationDelay: `${idx * 25}ms` }}
                    className="tally-face motion-card relative block w-full rounded-b-lg rounded-t-2xl border-2 border-wood p-3 text-center shadow-xl"
                  >
                    <span className="mx-auto mb-1.5 block h-3 w-3 rounded-full border border-gold bg-jade" />
                    <span className="block font-mono text-[10px] font-bold text-vermilion">
                      LỆNH BÀI 0{idx + 1}
                    </span>
                    <span className="my-3 flex h-28 items-center justify-center rounded-lg border border-gold/55 bg-jade sm:h-36">
                      <span className="flex h-16 w-16 items-center justify-center rounded-full border-2 border-gold/70 text-gold">
                        <LockKeyhole className="h-7 w-7" aria-hidden="true" />
                      </span>
                    </span>
                    <span className="block border-t border-wood/35 pt-2">
                      <span className="block font-display text-base font-bold leading-tight text-ink">
                        Thân Phận Niêm Phong
                      </span>
                      <span className="mt-0.5 block text-[10px] text-sepia group-hover:text-vermilion">
                        Chạm để rút thẻ
                      </span>
                    </span>
                  </span>
                  <span className="h-5 w-1 rounded-b-full bg-vermilion opacity-85" />
                </button>
              ))}
            </div>
          </>
        ) : (
          <div className="motion-reveal mx-auto mt-4 max-w-2xl">
            <div className="scroll-roller" />
            <div className="ruled-silk-paper p-6 sm:p-7">
              <div className="flex flex-col justify-between gap-3 border-b border-wood/35 pb-4 sm:flex-row sm:items-center">
                <div className="flex min-w-0 items-center gap-3">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border-2 border-vermilion bg-silk">
                    <RoleGlyph role={role} className="h-6 w-6 text-vermilion" />
                  </div>
                  <div className="min-w-0">
                    <div className="text-[10px] font-bold font-subtitle uppercase tracking-[0.2em] text-vermilion">
                      Lệnh bài đã rút
                    </div>
                    <h2 className="font-display text-2xl font-bold text-ink sm:text-3xl">
                      {role.title}
                    </h2>
                  </div>
                </div>
                <span className="seal-plaque self-start px-3.5 py-1 text-[11px] font-bold font-subtitle uppercase tracking-wider sm:self-center">
                  Phe Ẩn: Niêm Phong
                </span>
              </div>

              <div className="mt-4">
                <div className="mb-1.5 text-[11px] font-bold font-subtitle uppercase tracking-wider text-sepia">
                  Ký ức riêng đêm Trung Thu
                </div>
                <p className="font-serif text-sm leading-relaxed text-ink sm:text-base">
                  {role.memory}
                </p>
              </div>

              {error ? (
                <p role="alert" className="mt-4 text-xs font-semibold text-vermilion">
                  {error}
                </p>
              ) : null}

              {waitSec > 0 ? (
                <p role="status" className="mt-4 text-xs font-semibold text-vermilion">
                  Mật thất chỉ mở một phiên mới mỗi 30 giây. Vui lòng chờ {waitSec} giây nữa.
                </p>
              ) : null}

              <div className="mt-5 flex flex-col items-center justify-between gap-3 border-t border-wood/30 pt-4 sm:flex-row">
                <span className="text-xs text-sepia">
                  Mọi vật chứng gắn với vai này sẽ tự đổi sang ngôi thứ hai.
                </span>
                <button
                  type="button"
                  disabled={pending || waitSec > 0}
                  onClick={() => onEnter(role.roleId)}
                  className="flex w-full shrink-0 items-center justify-center gap-2 bg-vermilion px-6 py-2.5 text-sm font-bold text-silk shadow transition hover:bg-vermilion-deep disabled:cursor-not-allowed disabled:opacity-50 sm:w-auto"
                >
                  {pending ? "Đang trải chiếu…" : waitSec > 0 ? `Chờ ${waitSec} giây` : "Trải Chiếu Phá Án"}
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>
            <div className="scroll-roller" />
          </div>
        )}
      </div>
    </main>
  );
}
