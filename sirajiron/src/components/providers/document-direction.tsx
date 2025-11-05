"use client";

import { ReactNode, useEffect } from "react";
import { cn } from "@/lib/utils";

type Props = {
  locale: string;
  direction: "ltr" | "rtl";
  className?: string;
  children: ReactNode;
};

export function DocumentDirection({
  locale,
  direction,
  className,
  children,
}: Props) {
  useEffect(() => {
    if (typeof document !== "undefined") {
      document.documentElement.lang = locale;
      document.documentElement.dir = direction;
    }
  }, [locale, direction]);

  return (
    <div
      data-locale={locale}
      dir={direction}
      className={cn("min-h-screen w-full", className)}
    >
      {children}
    </div>
  );
}

export default DocumentDirection;
