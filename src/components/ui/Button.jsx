import Link from "next/link";

export default function Button({
  children,
  href,
  variant = "yellow",
  className = "",
  target,
  rel,
  onClick,
  disabled,
  type = "button",
  ...props
}) {
  const baseStyles =
    "inline-flex items-center justify-center font-extrabold text-xs sm:text-sm uppercase tracking-wider transition-all duration-300 rounded-full cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-blue focus-visible:ring-offset-2 disabled:opacity-60 disabled:cursor-not-allowed select-none";

  const variants = {
    yellow:
      "bg-yellow text-navy px-8 py-3.5 hover:bg-yellow-hover hover:shadow-glow-yellow hover:-translate-y-0.5 active:scale-95 border border-yellow/60 shadow-md",
    blue:
      "bg-primary-blue text-white px-8 py-3.5 hover:bg-primary-hover hover:shadow-glow-blue hover:-translate-y-0.5 active:scale-95 border border-primary-blue/80 shadow-md",
    primary:
      "bg-yellow text-navy px-8 py-3.5 hover:bg-yellow-hover hover:shadow-glow-yellow hover:-translate-y-0.5 active:scale-95 border border-yellow/60 shadow-md",
    secondary:
      "bg-white text-navy border-2 border-primary-blue/30 px-7 py-3 hover:border-primary-blue hover:bg-ice hover:-translate-y-0.5 active:scale-95 shadow-sm",
    navy:
      "bg-navy text-white px-7 py-3 hover:bg-navy-dark hover:shadow-card hover:-translate-y-0.5 active:scale-95 border border-navy/80",
    outline:
      "bg-ice text-primary-blue border border-sky/40 px-5 py-2 hover:bg-sky-subtle hover:text-navy text-xs",
  };

  const combinedClass = `${baseStyles} ${variants[variant] || variants.yellow} ${className}`;

  if (href) {
    const isExternal =
      href.startsWith("http") ||
      href.startsWith("tel:") ||
      href.startsWith("mailto:");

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
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={combinedClass}
      {...props}
    >
      {children}
    </button>
  );
}
