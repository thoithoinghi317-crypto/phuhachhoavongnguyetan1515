// Made-up content for the /xem-thu layout preview. It mirrors the shape and length of real
// game text but none of its wording, so it can ship in the browser bundle.
import type { GameResult, GameView, PublicQuestion } from "@/lib/game/content";

export const PREVIEW_CHANNEL = "xem-thu";

export const PREVIEW_SCREENS = [
  { id: "desk", label: "Màn chơi" },
  { id: "clue", label: "Đang soi vật chứng" },
  { id: "gate", label: "Mở đầu" },
  { id: "cards", label: "Chọn lệnh bài" },
  { id: "end", label: "Kết quả" },
] as const;

export type PreviewScreen = (typeof PREVIEW_SCREENS)[number]["id"];
export type PreviewState = { screen: PreviewScreen; sec: number; max: number };

/** The three clock lengths the game uses. */
export const PREVIEW_CLOCKS = [
  { max: 90, label: "Câu lớn · 90 giây" },
  { max: 15, label: "Câu nhỏ · 15 giây" },
  { max: 5, label: "Câu nhỏ gấp · 5 giây" },
] as const;

export function isPreviewScreen(value: unknown): value is PreviewScreen {
  return PREVIEW_SCREENS.some((s) => s.id === value);
}

export function isPreviewState(value: unknown): value is PreviewState {
  if (typeof value !== "object" || value === null) return false;
  const v = value as Record<string, unknown>;
  return isPreviewScreen(v["screen"]) && typeof v["sec"] === "number" && typeof v["max"] === "number";
}

const BIG_QUESTION: PublicQuestion = {
  id: "preview-big",
  type: "BIG",
  stepLabel: "Câu Lớn 2 / 5",
  locked: true,
  timer: 90,
  title: "Câu hỏi mẫu: Dấu vết còn lại trên bàn ngọc",
  prompt:
    "Đây là đoạn văn mẫu để soát phông chữ và bố cục, không phải nội dung thật của vụ án. Đêm rằm, đèn lồng trước điện vẫn sáng, gió lùa qua rèm trúc mang theo mùi hương trầm. Người gác cổng thuật lại rằng có tiếng bước chân vội vã ngoài hành lang trước khi chuông điểm canh. Bạn sẽ ghi vào tấu chương điều gì?",
  options: [
    "Phương án mẫu thứ nhất, dài vừa phải để xem chữ xuống dòng trên màn hình hẹp có gọn không.",
    "Phương án mẫu thứ hai, ngắn hơn.",
    "Phương án mẫu thứ ba có đủ dấu tiếng Việt: ằ, ễ, ở, ự, đ, ỹ, ẩn, ượng.",
    "Phương án mẫu thứ tư để kiểm tra khi danh sách dài phải cuộn trong khung.",
  ],
};

const SUB_QUESTION: PublicQuestion = {
  id: "preview-sub",
  type: "SUB",
  stepLabel: "Câu Nhỏ 2.1 · Sinh Tồn",
  locked: false,
  timer: 15,
  title: "Tình huống mẫu: Tiếng động sau bức bình phong",
  prompt:
    "Đây là tình huống mẫu để soát bố cục khi đồng hồ ngắn. Ngọn nến chợt tắt, bạn chỉ có vài giây để quyết định.",
  options: [
    "Lựa chọn mẫu thứ nhất.",
    "Lựa chọn mẫu thứ hai, dài hơn một chút để xem xuống dòng.",
    "Lựa chọn mẫu thứ ba.",
  ],
};

export function previewQuestion(max: number): PublicQuestion {
  return max >= 60 ? BIG_QUESTION : { ...SUB_QUESTION, timer: max };
}

const CLUE_TITLES = [
  "Chén trà mẫu",
  "Mảnh lụa mẫu",
  "Sổ canh mẫu",
  "Trâm ngọc mẫu",
  "Lọ hương mẫu",
  "Thẻ bài mẫu",
  "Phong thư mẫu",
  "Dấu giày mẫu",
];

export const PREVIEW_CLUE_TEXT =
  "Đây là lời mô tả vật chứng mẫu, dùng để soát phông chữ nội dung và vị trí đồng hồ khi đang đọc. Mặt ngoài còn vương bụi phấn, mép giấy đã ngả vàng, nét mực nghiêng về bên phải như viết vội dưới ánh đèn dầu.";

export function previewView(max: number): GameView {
  return {
    sessionId: "preview",
    guestName: "Khách Mẫu",
    roleId: 3,
    bigIndex: 2,
    question: previewQuestion(max),
    remainingMs: 0,
    startsInMs: 0,
    injured: false,
    clues: CLUE_TITLES.map((title, idx) => ({
      id: String.fromCharCode(65 + idx),
      title,
      unlockStep: Math.floor(idx / 2) + 1,
      unlocked: idx < 3,
      isMine: idx === 1,
      text: idx < 3 ? PREVIEW_CLUE_TEXT : null,
    })),
    trapsOpened: [],
    trapNotes: [],
    result: null,
  };
}

export const PREVIEW_RESULT: GameResult = { win: true, score: 85, rank: "A", deathReason: null };
