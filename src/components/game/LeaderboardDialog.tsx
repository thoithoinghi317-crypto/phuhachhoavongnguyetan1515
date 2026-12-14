import { useQuery } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import { useState } from "react";
import { fetchLeaderboard } from "@/lib/game.functions";
import { formatDuration } from "@/lib/game/content";
import { ScrollDialog } from "./ScrollDialog";

type Filter = "all" | "win" | "mine";

const TABS: { id: Filter; label: string }[] = [
  { id: "all", label: "Top Điểm Cao" },
  { id: "win", label: "Chỉ Người Thắng" },
  { id: "mine", label: "Thành Tích Của Tôi" },
];

type Props = { open: boolean; onClose: () => void; guestToken: string | null };

export function LeaderboardDialog({ open, onClose, guestToken }: Props) {
  const [filter, setFilter] = useState<Filter>("all");
  const load = useServerFn(fetchLeaderboard);
  const board = useQuery({
    queryKey: ["leaderboard", guestToken],
    queryFn: () => load({ data: { guestToken } }),
    enabled: open,
  });

  const rows =
    filter === "mine"
      ? (board.data?.mine ?? [])
      : filter === "win"
        ? (board.data?.top ?? []).filter((r) => r.win)
        : (board.data?.top ?? []);

  return (
    <ScrollDialog
      open={open}
      onClose={onClose}
      wide
      title="Bảng Vàng Triều Đình (Top 50)"
      subtitle="Ưu tiên THẮNG > Điểm giải mã cao > Thời gian nhanh"
    >
      <div className="flex flex-wrap items-center gap-2 border-b border-wood/25 pb-3 font-sans">
        {TABS.map((tab) => (
          <button
            key={tab.id}
            type="button"
            aria-pressed={filter === tab.id}
            onClick={() => setFilter(tab.id)}
            className={`px-3 py-1.5 text-xs font-semibold ${
              filter === tab.id
                ? "bg-vermilion text-silk"
                : "border border-wood/40 bg-silk-aged text-ink"
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      <div className="overflow-x-auto font-sans">
        <table className="w-full text-left text-xs">
          <thead>
            <tr className="border-b border-wood/40 text-sepia">
              <th className="px-2 py-2">Hạng</th>
              <th className="px-2 py-2">Biệt danh Khách</th>
              <th className="px-2 py-2">Kết quả</th>
              <th className="px-2 py-2">Điểm giải mã</th>
              <th className="px-2 py-2">Xếp hạng</th>
              <th className="px-2 py-2 text-right">Thời gian</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-wood/20">
            {board.isPending ? (
              <tr>
                <td colSpan={6} className="py-8 text-center text-sepia">
                  Đang mở Bảng Vàng…
                </td>
              </tr>
            ) : board.isError ? (
              <tr>
                <td colSpan={6} className="py-8 text-center text-vermilion">
                  Không tải được Bảng Vàng. Vui lòng thử lại.
                </td>
              </tr>
            ) : rows.length === 0 ? (
              <tr>
                <td colSpan={6} className="py-8 text-center text-sepia">
                  Chưa có dữ liệu cho bộ lọc này.
                </td>
              </tr>
            ) : (
              rows.map((r, i) => (
                <tr key={r.id} className="hover:bg-silk-aged/60">
                  <td className="px-2 py-2.5 font-mono font-bold text-vermilion">#{i + 1}</td>
                  <td className="px-2 py-2.5 font-medium text-ink">
                    {r.name} <span className="text-[10px] text-sepia">#{r.tag}</span>
                  </td>
                  <td
                    className={`px-2 py-2.5 font-semibold ${r.win ? "text-celadon-deep" : "text-vermilion"}`}
                  >
                    {r.win ? "THẮNG" : "THUA"}
                  </td>
                  <td className="px-2 py-2.5 font-mono text-ink">{r.score} / 100</td>
                  <td className="px-2 py-2.5 font-display text-base font-bold text-vermilion">
                    {r.rank ?? "—"}
                  </td>
                  <td className="px-2 py-2.5 text-right font-mono text-sepia">
                    {formatDuration(r.durationSec)}
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </ScrollDialog>
  );
}
