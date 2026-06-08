"use client";

import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";
import { useLocale } from "@/lib/locale-context";
import { cn } from "@/lib/utils";

export function FranchiseStickyCta() {
  const { t } = useLocale();

  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 border-t border-border bg-background/95 p-4 pb-[max(1rem,env(safe-area-inset-bottom))] shadow-[0_-8px_30px_-12px_rgba(0,0,0,0.12)] backdrop-blur-md md:hidden">
      <Link
        href="#franchise-application"
        className={cn(
          buttonVariants({ size: "lg" }),
          "flex h-12 w-full items-center justify-center rounded-full text-base font-semibold",
        )}
      >
        {t.franchise.heroPrimary}
      </Link>
    </div>
  );
}
