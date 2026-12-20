import { Button } from "@/components/ui/button";
import Link from "next/link";

type PageHeaderProps = {
  title: string;
  desc: string;
  addButton?: {
    label: string;
    href: string;
  };
};

const PageHeader = (headerProps: PageHeaderProps) => {
  return (
    <div className="flex items-center justify-between">
      <div>
        <h1 className="text-2xl font-bold tracking-tight capitalize">
          {headerProps.title}
        </h1>
        <p className="text-sm text-muted-foreground">{headerProps.desc}</p>
      </div>

      {headerProps.addButton && (
        <Link href={headerProps.addButton.href}>
            <Button>
                {headerProps.addButton.label}
            </Button>
        </Link>
      )}
    </div>
  );
};

export default PageHeader;
