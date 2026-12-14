import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, expect, it, vi } from "vitest";
import { DeskScreen } from "@/components/game/DeskScreen";
import { ROLES } from "@/lib/game/content";
import { previewView } from "@/lib/preview-sample";

afterEach(cleanup);

it("only lets a player select and confirm the public mandate", () => {
  const view = previewView(90);
  const question = { ...view.question!, forcedOptionIndex: 1 };
  const onAnswer = vi.fn();
  render(<DeskScreen view={view} question={question} role={ROLES[0]!}
    paused={false} pending={false} error={null} onAnswer={onAnswer}
    onTrap={vi.fn()} onOpenClue={vi.fn()} onOpenNpc={vi.fn()} onOpenTimeline={vi.fn()} />);
  const inactive = screen.getByRole("button", { name: /Phương án mẫu thứ nhất/ });
  const mandated = screen.getByRole("button", { name: /Phương án mẫu thứ hai/ });
  const confirm = screen.getByRole("button", { name: "Đóng Triện Xác Nhận" });
  expect(inactive).toBeDisabled();
  fireEvent.click(inactive);
  expect(confirm).toBeDisabled();
  fireEvent.click(mandated);
  expect(confirm).toBeEnabled();
  fireEvent.click(confirm);
  expect(onAnswer).toHaveBeenCalledExactlyOnceWith(1);
});