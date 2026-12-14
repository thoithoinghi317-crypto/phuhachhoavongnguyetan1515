import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { CardsScreen } from "@/components/game/CardsScreen";
import { ROLES } from "@/lib/game/content";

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
    vi.spyOn(Math, "random").mockReturnValue((role.roleId - 0.5) / ROLES.length);
    const onEnter = vi.fn();
    render(<CardsScreen pending={false} error={null} retryAt={null} onEnter={onEnter} />);
    fireEvent.click(screen.getByRole("button", { name: "Rút lệnh bài 1" }));
    expect(screen.getByRole("heading", { name: role.title })).toBeInTheDocument();
    expect(screen.getByText(role.memory)).toBeInTheDocument();
    expect(screen.queryByRole("button", { name: /^Rút lệnh bài \d$/ })).not.toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Trải Chiếu Phá Án" }));
    expect(onEnter).toHaveBeenCalledExactlyOnceWith(role.roleId);
  });
});