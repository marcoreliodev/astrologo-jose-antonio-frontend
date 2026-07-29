import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { MoreVertical, Pencil, KeyRound, ShieldCheck, Shield, Trash2 } from "lucide-react";

const MENU_WIDTH = 208; // w-52

export function UserRowActions({
  isAdmin,
  onEdit,
  onResetPassword,
  onToggleRole,
  onDelete,
}: {
  isAdmin: boolean;
  onEdit: () => void;
  onResetPassword: () => void;
  onToggleRole: () => void;
  onDelete: () => void;
}) {
  const [open, setOpen] = useState(false);
  const [position, setPosition] = useState<{ top: number; left: number } | null>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);

  const updatePosition = () => {
    const rect = buttonRef.current?.getBoundingClientRect();
    if (!rect) return;
    setPosition({
      top: rect.bottom + 4,
      left: Math.max(8, rect.right - MENU_WIDTH),
    });
  };

  const toggleOpen = () => {
    if (!open) updatePosition();
    setOpen((prev) => !prev);
  };

  useEffect(() => {
    if (!open) return;

    const handleClick = (event: MouseEvent) => {
      const target = event.target as Node;
      if (
        buttonRef.current?.contains(target) ||
        menuRef.current?.contains(target)
      ) {
        return;
      }
      setOpen(false);
    };
    const handleClose = () => setOpen(false);

    document.addEventListener("mousedown", handleClick);
    window.addEventListener("scroll", handleClose, true);
    window.addEventListener("resize", handleClose);
    return () => {
      document.removeEventListener("mousedown", handleClick);
      window.removeEventListener("scroll", handleClose, true);
      window.removeEventListener("resize", handleClose);
    };
  }, [open]);

  const runAndClose = (action: () => void) => () => {
    setOpen(false);
    action();
  };

  return (
    <div className="relative inline-block text-left">
      <button
        ref={buttonRef}
        type="button"
        onClick={toggleOpen}
        aria-label="Ações do usuário"
        aria-expanded={open}
        className="rounded-lg p-2 text-ink-soft transition-colors hover:bg-noturno/5 hover:text-noturno"
      >
        <MoreVertical size={18} />
      </button>

      {open &&
        position &&
        createPortal(
          <div
            ref={menuRef}
            role="menu"
            className="fixed z-50 w-52 overflow-hidden rounded-xl border border-line bg-white py-1.5 shadow-lg"
            style={{ top: position.top, left: position.left, animation: "rise-fade 0.12s ease-out" }}
          >
            <MenuItem icon={<Pencil size={15} />} label="Editar dados" onClick={runAndClose(onEdit)} />
            <MenuItem
              icon={<KeyRound size={15} />}
              label="Redefinir senha"
              onClick={runAndClose(onResetPassword)}
            />
            <MenuItem
              icon={isAdmin ? <Shield size={15} /> : <ShieldCheck size={15} />}
              label={isAdmin ? "Remover admin" : "Tornar admin"}
              onClick={runAndClose(onToggleRole)}
            />
            <div className="my-1 h-px bg-line" />
            <MenuItem
              icon={<Trash2 size={15} />}
              label="Excluir usuário"
              tone="danger"
              onClick={runAndClose(onDelete)}
            />
          </div>,
          document.body
        )}
    </div>
  );
}

function MenuItem({
  icon,
  label,
  onClick,
  tone = "default",
}: {
  icon: React.ReactNode;
  label: string;
  onClick: () => void;
  tone?: "default" | "danger";
}) {
  return (
    <button
      type="button"
      role="menuitem"
      onClick={onClick}
      className={[
        "flex w-full items-center gap-2.5 px-4 py-2.5 text-left text-sm transition-colors",
        tone === "danger"
          ? "text-marte hover:bg-marte/[0.06]"
          : "text-ink hover:bg-noturno/5",
      ].join(" ")}
    >
      {icon}
      {label}
    </button>
  );
}
