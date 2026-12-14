import { cleanup, fireEvent, render, screen, waitFor } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { BackgroundMusic } from "@/components/game/BackgroundMusic";

afterEach(() => {
  cleanup();
  vi.restoreAllMocks();
});

describe("background music", () => {
  it("waits for a click, loops at low volume, and can be paused", async () => {
    let paused = true;
    vi.spyOn(HTMLMediaElement.prototype, "paused", "get").mockImplementation(() => paused);
    const play = vi.spyOn(HTMLMediaElement.prototype, "play").mockImplementation(async () => {
      paused = false;
    });
    const pause = vi.spyOn(HTMLMediaElement.prototype, "pause").mockImplementation(() => {
      paused = true;
    });
    const { container, rerender } = render(<BackgroundMusic />);
    expect(play).not.toHaveBeenCalled();
    const audio = container.querySelector("audio");
    expect(audio).toHaveAttribute("preload", "none");
    expect(audio).toHaveAttribute("loop");
    fireEvent.click(screen.getByRole("button", { name: "Bật nhạc nền" }));
    await waitFor(() => expect(screen.getByRole("button", { name: "Tắt nhạc nền" })).toBeEnabled());
    expect(audio?.volume).toBe(0.2);
    rerender(<BackgroundMusic />);
    expect(container.querySelector("audio")).toBe(audio);
    expect(play).toHaveBeenCalledTimes(1);
    fireEvent.click(screen.getByRole("button", { name: "Tắt nhạc nền" }));
    expect(pause).toHaveBeenCalledTimes(1);
    expect(screen.getByRole("button", { name: "Bật nhạc nền" })).toHaveAttribute("aria-pressed", "false");
  });

  it("reports playback failure and lets the player try again", async () => {
    vi.spyOn(HTMLMediaElement.prototype, "pause").mockImplementation(() => {});
    const play = vi.spyOn(HTMLMediaElement.prototype, "play").mockRejectedValue(new Error("blocked"));
    render(<BackgroundMusic />);
    fireEvent.click(screen.getByRole("button", { name: "Bật nhạc nền" }));
    await waitFor(() => expect(screen.getByRole("status")).toHaveTextContent("Chưa phát được nhạc"));
    expect(screen.getByRole("button", { name: "Bật nhạc nền" })).toBeEnabled();
    fireEvent.click(screen.getByRole("button", { name: "Bật nhạc nền" }));
    await waitFor(() => expect(play).toHaveBeenCalledTimes(2));
  });
});