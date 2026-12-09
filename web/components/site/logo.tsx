import { Popcorn } from "lucide-react";
import Link from "next/link";

interface LogoProps {
  onlyLogo?: boolean;
  href?: string | null;
}

const Logo = ({ onlyLogo = false, href = "/" }: LogoProps) => {
  const content = (
    <>
      <Popcorn className="text-primary" />

      {!onlyLogo && <h5 className="font-bold">Cinematic</h5>}
    </>
  );

  if (href) {
    return (
      <Link href={href} className="flex items-center gap-1">
        {content}
      </Link>
    );
  }

  return <div className="flex items-center gap-1">{content}</div>;
};

export default Logo;
