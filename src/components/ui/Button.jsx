import Link from "next/link";

export default function Button({
  children,
  href,
  variant = "primary",
  className = "",
  target,
  rel,
  onClick,
  ...props
}) {
  const baseStyles =
    "inline-flex items-center justify-center font-bold text-sm tracking-wide transition-all duration-300 rounded-full cursor-pointer";

  const variants = {
    primary:
      "bg-white text-black px-8 py-3.5 hover:shadow-[0_0_20px_#66fcf1,0_0_40px_#66fcf1] hover:-translate-y-0.5 active:scale-95",
    secondary:
      "bg-transparent text-white border border-white/20 px-7 py-3 hover:border-accent hover:text-accent hover:bg-accent/5 hover:-translate-y-0.5 active:scale-95",
    accent:
      "bg-accent text-black px-8 py-3.5 hover:bg-accent-hover hover:shadow-[0_0_25px_rgba(102,252,241,0.4)] hover:-translate-y-0.5 active:scale-95",
    outline:
      "bg-white/5 text-muted border border-white/10 px-6 py-2.5 hover:border-accent hover:text-white text-xs uppercase tracking-wider",
  };

  const combinedClass = `${baseStyles} ${variants[variant] || variants.primary} ${className}`;

  if (href) {
    const isExternal = href.startsWith("http") || href.startsWith("tel:") || href.startsWith("mailto:");
    if (isExternal) {
      return (
        <a
          href={href}
          target={target || "_blank"}
          rel={rel || "noopener noreferrer"}
          className={combinedClass}
          {...props}
        >
          {children}
        </a>
      );
    }
    return (
      <Link href={href} className={combinedClass} {...props}>
        {children}
      </Link>
    );
  }

  return (
    <button onClick={onClick} className={combinedClass} {...props}>
      {children}
    </button>
  );
}
