import { Popcorn } from "lucide-react";
import Link from "next/link";
import { cn } from "@/lib/utils";

interface LogoProps {
  onlyLogo?: boolean;
  href?: string | null;
  className?: string;
  iconClassName?: string;
}

const Logo = ({
  onlyLogo = false,
  href = "/",
  className,
  iconClassName,
}: LogoProps) => {
  const content = (
    <>
      <Popcorn className={cn("text-primary", iconClassName)} />

      {!onlyLogo && <h5 className="font-bold">Cinematic</h5>}
    </>
  );

  if (href) {
    return (
      <Link href={href} className={cn("flex items-center gap-1", className)}>
        {content}
      </Link>
    );
  }

  return (
    <div className={cn("flex items-center gap-1", className)}>{content}</div>
  );
};

export default Logo;
