import { Popcorn } from "lucide-react";
import Link from "next/link";

const Logo = ({ onlyLogo = false }: { onlyLogo?: boolean }) => {
  return (
    <Link href="/" className="flex items-center gap-1">
      <Popcorn className="text-primary" />

      {!onlyLogo && <h5 className="font-bold">Cinematic</h5>}
    </Link>
  );
};

export default Logo;
