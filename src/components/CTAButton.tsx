import Link from "next/link";

interface CTAButtonProps {
  href: string;
  children: React.ReactNode;
  variant?: "primary" | "secondary";
  external?: boolean;
  className?: string;
}

export function CTAButton({
  href,
  children,
  variant = "primary",
  external = false,
  className = "",
}: CTAButtonProps) {
  const baseStyles = `
    inline-flex items-center justify-center gap-2 px-6 py-3 
    text-sm font-medium rounded-full transition-all duration-300
    focus:outline-none focus:ring-2 focus:ring-cyan-400/50 focus:ring-offset-2 focus:ring-offset-black
  `;

  const variants = {
    primary: `
      bg-white text-black
      hover:bg-cyan-400 hover:text-black hover:shadow-lg hover:shadow-cyan-400/20
      active:scale-[0.98]
    `,
    secondary: `
      border border-white/20 text-white bg-transparent
      hover:border-white/40 hover:bg-white/5
      active:scale-[0.98]
    `,
  };

  const combinedStyles = `${baseStyles} ${variants[variant]} ${className}`;

  if (external) {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className={combinedStyles}
      >
        {children}
      </a>
    );
  }

  return (
    <Link href={href} className={combinedStyles}>
      {children}
    </Link>
  );
}
