import { useEffect, useRef, type ReactNode } from 'react';
import { X } from 'lucide-react';
import { cn } from '@/utils/cn';
import { Button } from '@/components/common';

export interface SidebarProps {
  id?: string;
  isOpen: boolean;
  onClose: () => void;
  title: string;
  side?: 'left' | 'right';
  children: ReactNode;
  className?: string;
}

function isPointOutsideRect(clientX: number, clientY: number, rect: DOMRect): boolean {
  return clientX < rect.left || clientX > rect.right || clientY < rect.top || clientY > rect.bottom;
}

export function Sidebar({
  id,
  isOpen,
  onClose,
  title,
  side = 'left',
  children,
  className,
}: SidebarProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (isOpen && !dialog.open) {
      dialog.showModal();
    } else if (!isOpen && dialog.open) {
      dialog.close();
    }
  }, [isOpen]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    const handleClose = () => {
      dialog.returnValue = '';
      onClose();
    };

    dialog.addEventListener('close', handleClose);
    return () => {
      dialog.removeEventListener('close', handleClose);
    };
  }, [onClose]);

  // Fallback for browsers without native <dialog closedby="any"> support (e.g., Safari)
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if ('closedBy' in HTMLDialogElement.prototype) return;

    let pressedOutside = false;

    const handlePointerDown = (event: PointerEvent) => {
      pressedOutside = isPointOutsideRect(
        event.clientX,
        event.clientY,
        dialog.getBoundingClientRect(),
      );
    };

    const handlePointerUp = (event: PointerEvent) => {
      if (
        pressedOutside &&
        isPointOutsideRect(event.clientX, event.clientY, dialog.getBoundingClientRect())
      ) {
        dialog.close();
      }
      pressedOutside = false;
    };

    dialog.addEventListener('pointerdown', handlePointerDown);
    dialog.addEventListener('pointerup', handlePointerUp);
    return () => {
      dialog.removeEventListener('pointerdown', handlePointerDown);
      dialog.removeEventListener('pointerup', handlePointerUp);
    };
  }, []);

  return (
    <dialog
      ref={dialogRef}
      id={id}
      closedby="any"
      aria-label={title}
      className={cn(
        'bg-surface text-text-primary m-0 h-dvh max-h-dvh w-[min(20rem,85dvw)] border-0 p-0 shadow-lg open:flex open:flex-col',
        side === 'left' ? 'border-border mr-auto border-r' : 'border-border ml-auto border-l',
        className,
      )}
    >
      <div className="border-border flex h-16 shrink-0 items-center justify-between border-b px-5">
        <span className="text-text-primary text-base font-semibold">{title}</span>
        <Button
          variant="ghost"
          size="icon"
          onClick={() => dialogRef.current?.close()}
          aria-label={`Close ${title.toLowerCase()}`}
          autoFocus
          className="-mr-2 h-9 w-9"
        >
          <X className="h-5 w-5" aria-hidden="true" />
        </Button>
      </div>
      <div className="flex-1 overflow-y-auto p-5">{children}</div>
    </dialog>
  );
}
