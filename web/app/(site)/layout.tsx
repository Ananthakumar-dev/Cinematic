import Header from "@/components/site/header";
import React from "react";

const layout = ({ children }: { children: React.ReactNode }) => {
  return (
    <>
      <Header />

      <main className="flex-1 w-full bg-[#f5f5f5]">
        <div>
          {children}
        </div>
      </main>
    </>
  );
};

export default layout;
