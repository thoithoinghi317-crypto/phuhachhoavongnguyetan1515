import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { CardsScreen } from "@/components/game/CardsScreen";
import { ROLES, shuffleRoleCards } from "@/lib/game/content";

afterEach(() => {
  cleanup();
  vi.restoreAllMocks();
});

describe("sealed role cards", () => {
  it("hides every identity and memory before a card is selected", () => {
    render(<CardsScreen pending={false} error={null} retryAt={null} onEnter={vi.fn()} />);
    expect(screen.getAllByRole("button", { name: /^Rút lệnh bài \d$/ })).toHaveLength(6);
    for (const role of ROLES) {
      expect(screen.queryByText(role.shortTitle)).not.toBeInTheDocument();
      expect(screen.queryByText(role.title)).not.toBeInTheDocument();
      expect(screen.queryByText(role.memory)).not.toBeInTheDocument();
    }
  });

  it.each(ROLES)("can reveal $title from the same card position", (role) => {
    const random = vi.spyOn(Math, "random");
    for (let i = ROLES.length - 1; i > 0; i -= 1) {
      random.mockReturnValueOnce(i === role.roleId - 1 ? 0 : 0.999);
    }
    const onEnter = vi.fn();
    render(<CardsScreen pending={false} error={null} retryAt={null} onEnter={onEnter} />);
    fireEvent.click(screen.getByRole("button", { name: "Rút lệnh bài 1" }));
    expect(screen.getByRole("heading", { name: role.title })).toBeInTheDocument();
    expect(screen.getByText(role.memory)).toBeInTheDocument();
    expect(screen.queryByRole("button", { name: /^Rút lệnh bài \d$/ })).not.toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Trải Chiếu Phá Án" }));
    expect(onEnter).toHaveBeenCalledExactlyOnceWith(role.roleId);
  });

  it("shuffles all six cards without duplicates or changing the source deck", () => {
    vi.spyOn(Math, "random").mockReturnValue(0);
    const deck = shuffleRoleCards();
    expect(deck.map((role) => role.roleId)).toEqual([2, 3, 4, 5, 6, 1]);
    expect(new Set(deck.map((role) => role.roleId)).size).toBe(6);
    expect(ROLES.map((role) => role.roleId)).toEqual([1, 2, 3, 4, 5, 6]);
  });

  it("reshuffles on a new visit, but not on an ordinary rerender", () => {
    const random = vi.spyOn(Math, "random").mockReturnValue(0);
    const props = { pending: false, error: null, retryAt: null, onEnter: vi.fn() };
    const first = render(<CardsScreen {...props} />);
    expect(random).toHaveBeenCalledTimes(5);
    first.rerender(<CardsScreen {...props} error="Thử lại" />);
    expect(random).toHaveBeenCalledTimes(5);
    first.unmount();
    random.mockReturnValue(0.999);
    render(<CardsScreen {...props} />);
    expect(random).toHaveBeenCalledTimes(10);
    fireEvent.click(screen.getByRole("button", { name: "Rút lệnh bài 1" }));
    expect(screen.getByRole("heading", { level: 2 })).toHaveTextContent("Thục Quý Phi");
  });
});