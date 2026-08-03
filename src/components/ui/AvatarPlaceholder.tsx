interface AvatarPlaceholderProps {
  name: string;
  size?: "md" | "lg";
  className?: string;
}

function initials(name: string): string {
  return name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? "")
    .join("");
}

export function AvatarPlaceholder({ name, size = "md", className = "" }: AvatarPlaceholderProps) {
  const sizeClasses = size === "lg" ? "h-24 w-24 text-2xl" : "h-14 w-14 text-lg";
  return (
    <div
      aria-hidden="true"
      className={`flex shrink-0 items-center justify-center rounded-full font-semibold text-background [background:var(--gradient-portal)] ${sizeClasses} ${className}`}
    >
      {initials(name)}
    </div>
  );
}
