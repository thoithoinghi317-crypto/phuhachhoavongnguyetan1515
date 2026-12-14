import * as Dialog from "@radix-ui/react-dialog";
import { X } from "lucide-react";
import type { ReactNode } from "react";

type Props = {
  open: boolean;
  onClose: () => void;
  title: string;
  tag?: string | undefined;
  subtitle?: string | undefined;
  wide?: boolean;
  children: ReactNode;
};

/** A modal styled as an unrolled silk sheet between two wooden rollers. */
export function ScrollDialog({ open, onClose, title, tag, subtitle, wide, children }: Props) {
  return (
    <Dialog.Root open={open} onOpenChange={(next) => !next && onClose()}>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-40 bg-black/75 backdrop-blur-sm" />
        <Dialog.Content
          aria-describedby={undefined}
          className={`fixed left-1/2 top-1/2 z-50 w-[calc(100%-2rem)] -translate-x-1/2 -translate-y-1/2 outline-hidden ${
            wide ? "max-w-2xl" : "max-w-xl"
          }`}
        >
          <div className="scroll-roller" />
          <div className="ruled-silk-paper flex max-h-[80vh] flex-col overflow-hidden">
            <div className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-3 border-b border-wood/35 bg-silk-aged/60 px-5 py-3.5">
              <div className="min-w-0">
                {tag ? (
                  <span className="seal-stamp mb-1 inline-block px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider">
                    {tag}
                  </span>
                ) : null}
                <Dialog.Title className="font-display text-2xl font-bold text-ink">
                  {title}
                </Dialog.Title>
                {subtitle ? <p className="text-xs text-sepia">{subtitle}</p> : null}
              </div>
              <Dialog.Close
                aria-label="Đóng"
                className="flex h-8 w-8 shrink-0 items-center justify-center border border-wood/60 bg-silk text-sepia hover:text-ink"
              >
                <X className="h-4 w-4" />
              </Dialog.Close>
            </div>
            <div className="custom-scroll space-y-3 overflow-y-auto p-5 font-serif text-sm leading-relaxed text-ink">
              {children}
            </div>
          </div>
          <div className="scroll-roller" />
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
