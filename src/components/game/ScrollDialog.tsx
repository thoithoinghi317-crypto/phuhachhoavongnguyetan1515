import * as Dialog from "@radix-ui/react-dialog";
import { Hourglass, X } from "lucide-react";
import type { ReactNode } from "react";

type Props = {
  open: boolean;
  onClose: () => void;
  title: string;
  tag?: string | undefined;
  subtitle?: string | undefined;
  wide?: boolean;
  /** Seconds left on the running question, shown so reading never hides the clock. */
  timer?: { sec: number; urgent: boolean } | null | undefined;
  children: ReactNode;
};

/** A modal styled as an unrolled silk sheet between two wooden rollers. */
export function ScrollDialog({ open, onClose, title, tag, subtitle, wide, timer, children }: Props) {
  return (
    <Dialog.Root open={open} onOpenChange={(next) => !next && onClose()}>
      <Dialog.Portal>
        <Dialog.Overlay className="motion-dialog fixed inset-0 z-40 bg-lacquer/75 backdrop-blur-sm" />
        <Dialog.Content
          aria-describedby={undefined}
          className={`motion-dialog fixed inset-x-0 bottom-0 z-50 w-full outline-hidden sm:inset-x-auto sm:bottom-auto sm:left-1/2 sm:top-1/2 sm:w-[calc(100%-2rem)] sm:-translate-x-1/2 sm:-translate-y-1/2 ${
            wide ? "max-w-2xl" : "max-w-xl"
          }`}
        >
          <div className="scroll-roller" />
          <div className="ruled-silk-paper flex max-h-[78dvh] pb-[env(safe-area-inset-bottom)] sm:max-h-[80dvh] sm:pb-0 flex-col overflow-hidden">
            <div className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-3 border-b border-wood/35 bg-silk-aged/60 px-4 py-3 sm:px-5 sm:py-3.5">
              <div className="min-w-0">
                {tag ? (
                  <span className="seal-plaque mb-1 inline-block px-3.5 py-1 text-[10px] font-bold font-subtitle uppercase tracking-wider">
                    {tag}
                  </span>
                ) : null}
                <Dialog.Title className="font-display text-xl font-bold leading-tight text-ink sm:text-2xl">
                  {title}
                </Dialog.Title>
                {subtitle ? <p className="font-subtitle text-xs text-sepia">{subtitle}</p> : null}
              </div>
              <div className="flex shrink-0 items-center gap-2">
                {timer ? (
                  <span
                    role="timer"
                    aria-label={`Còn ${timer.sec} giây`}
                    className={`flex h-10 items-center gap-1.5 px-2.5 font-mono text-sm font-bold tabular-nums text-silk ${
                      timer.urgent ? "bg-vermilion motion-safe:animate-pulse" : "bg-jade"
                    }`}
                  >
                    <Hourglass className="h-3.5 w-3.5" aria-hidden="true" />
                    {timer.sec}s
                  </span>
                ) : null}
                <Dialog.Close
                  aria-label="Đóng"
                  className="flex h-10 w-10 shrink-0 items-center justify-center border border-wood/60 bg-silk text-sepia hover:text-ink"
                >
                  <X className="h-4 w-4" />
                </Dialog.Close>
              </div>
            </div>
            <div className="custom-scroll space-y-3 overflow-y-auto overscroll-contain p-4 font-serif text-[15px] leading-relaxed text-ink sm:p-5">
              {children}
            </div>
          </div>
          <div className="scroll-roller" />
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
