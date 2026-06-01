"use client";

import { ReactNode } from "react";
import dynamic from "next/dynamic";

const LenisProvider = dynamic(() => import("@/providers/LenisProvider"), {
  ssr: false,
});

interface RootLayoutProps {
  children: ReactNode;
}

export default function RootLayout({ children }: RootLayoutProps) {
  return <LenisProvider>{children}</LenisProvider>;
}
