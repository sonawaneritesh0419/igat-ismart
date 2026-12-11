import { useRef, useState, type MouseEvent } from "react";
import { cva } from "class-variance-authority";
import {
  ArrowLeft,
  ArrowRight,
  Check,
  Eye,
  Loader2,
  Pencil,
  Save,
  Trash2,
  Upload,
  X,
  type LucideIcon,
} from "lucide-react";
import { Button as UiButton } from "@/shared/components/ui/button";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/shared/components/ui/tooltip";
import { cn } from "@/shared/lib/utils";
import { ConfirmDialog } from "./ConfirmDialog";

// =====================================================================
// Button: The single shared button component used throughout the app.
// Pages should never choose button colors directly.
// The variant automatically defines the button color and default icon.
//
// Examples:
// <Button variant="submit" label="Submit" type="submit" form={formId} loading={saving} />
// <Button variant="delete" label="Delete" confirm={{ title, message }} onClick={remove} />
// <Button variant="icon" icon={Pencil} tooltip="Edit row" onClick={edit} />
// =====================================================================

export type ButtonVariant =
  | "primary"
  | "secondary"
  | "next"
  | "previous"
  | "preview"
  | "submit"
  | "cancel"
  | "save"
  | "edit"
  | "delete"
  | "upload"
  | "icon"
  | "text";

type Look = "filled" | "outlined" | "danger" | "text" | "icon";

// Variant map: Defines the button style and default icon.
const VARIANTS: Record<ButtonVariant, { look: Look; icon?: LucideIcon; iconPosition?: "start" | "end" }> = {
  primary: { look: "filled" },
  submit: { look: "filled", icon: Check },
  save: { look: "filled", icon: Save },
  next: { look: "filled", icon: ArrowRight, iconPosition: "end" },
  secondary: { look: "outlined" },
  cancel: { look: "outlined", icon: X },
  previous: { look: "outlined", icon: ArrowLeft },
  preview: { look: "outlined", icon: Eye },
  edit: { look: "outlined", icon: Pencil },
  upload: { look: "outlined", icon: Upload },
  delete: { look: "danger", icon: Trash2 },
  icon: { look: "icon" },
  text: { look: "text" },
};

// Class-variance map (Option A colors from variables.css).
const buttonLook = cva("font-medium", {
  variants: {
    look: {
      filled: "",
      outlined: "border-primary bg-card text-primary hover:bg-primary/5 hover:text-primary",
      danger: "bg-destructive text-primary-foreground hover:bg-destructive/90",
      text: "text-primary hover:bg-primary/5 hover:text-primary",
      icon: "text-foreground",
    },
    size: {
      small: "",
      medium: "h-9 px-3.5 text-sm",
      large: "h-10 px-5 text-sm",
    },
    fullWidth: { true: "w-full", false: "" },
  },
  compoundVariants: [
    { look: "icon", size: "medium", className: "h-9 w-9 px-0" },
    { look: "icon", size: "large", className: "h-10 w-10 px-0" },
  ],
});

const UI_VARIANT: Record<Look, "default" | "outline" | "destructive" | "ghost"> = {
  filled: "default",
  outlined: "outline",
  danger: "destructive",
  text: "ghost",
  icon: "ghost",
};

export type ButtonProps = {
  label?: string;
  variant?: ButtonVariant;
  size?: "small" | "medium" | "large";
  icon?: LucideIcon;
  iconPosition?: "start" | "end";
  loading?: boolean;
  disabled?: boolean;
  tooltip?: string;
  type?: "button" | "submit" | "reset";
  // <form id>: Allows the button to submit a form even when it is outside the form (e.g. in the action bar).
  form?: string;
  fullWidth?: boolean;
  confirm?: { title?: string; message: string; confirmLabel?: string };
  // Upload variant
  accept?: string;
  multiple?: boolean;
  onFilesSelected?: (files: File[]) => void;
  onClick?: () => void;
  className?: string;
};

export function Button({
  label,
  variant = "primary",
  size = "medium",
  icon,
  iconPosition,
  loading = false,
  disabled = false,
  tooltip,
  type,
  form,
  fullWidth = false,
  confirm,
  accept,
  multiple,
  onFilesSelected,
  onClick,
  className,
}: ButtonProps) {
  const [confirmOpen, setConfirmOpen] = useState(false);
  const fileInput = useRef<HTMLInputElement>(null);
  const config = VARIANTS[variant];
  const Icon = icon ?? config.icon;
  const position = iconPosition ?? config.iconPosition ?? "start";
  const isIconOnly = config.look === "icon";
  const buttonType = type ?? (variant === "submit" ? "submit" : "button");

  if (import.meta.env.DEV && isIconOnly && !tooltip) {
    console.warn("Button: the icon variant needs a tooltip (accessibility).");
  }

  const handleClick = (event: MouseEvent) => {
    if (loading) {
      event.preventDefault();
      return;
    }
    if (variant === "upload") {
      fileInput.current?.click();
      return;
    }
    if (confirm) {
      event.preventDefault();
      setConfirmOpen(true);
      return;
    }
    onClick?.();
  };

  const iconNode = loading ? (
    <Loader2 className="animate-spin" aria-hidden="true" />
  ) : Icon ? (
    <Icon aria-hidden="true" data-icon={position === "end" ? "inline-end" : "inline-start"} />
  ) : null;

  const uiSize = isIconOnly
    ? size === "small"
      ? "icon-sm"
      : "icon"
    : size === "small"
      ? "sm"
      : "default";

  const button = (
    <UiButton
      type={buttonType}
      form={form}
      variant={UI_VARIANT[config.look]}
      size={uiSize}
      disabled={disabled || loading}
      aria-busy={loading || undefined}
      aria-label={isIconOnly ? tooltip : undefined}
      className={cn(buttonLook({ look: config.look, size, fullWidth }), className)}
      onClick={handleClick}
    >
      {position === "start" && iconNode}
      {!isIconOnly && label}
      {position === "end" && iconNode}
    </UiButton>
  );

  return (
    <>
      {tooltip ? (
        <Tooltip>
          <TooltipTrigger render={button} />
          <TooltipContent>{tooltip}</TooltipContent>
        </Tooltip>
      ) : (
        button
      )}

      {variant === "upload" && (
        <input
          ref={fileInput}
          type="file"
          hidden
          accept={accept}
          multiple={multiple}
          onChange={(event) => {
            const files = Array.from(event.target.files ?? []);
            if (files.length > 0) onFilesSelected?.(files);
            event.target.value = "";   // Allows the same file to be selected again.
          }}
        />
      )}

      {confirm && (
        <ConfirmDialog
          open={confirmOpen}
          title={confirm.title}
          message={confirm.message}
          confirmLabel={confirm.confirmLabel ?? label}
          destructive={variant === "delete"}
          onCancel={() => setConfirmOpen(false)}
          onConfirm={() => {
            setConfirmOpen(false);
            onClick?.();
          }}
        />
      )}
    </>
  );
}
