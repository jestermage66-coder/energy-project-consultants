"use client";

import dynamic from "next/dynamic";

const OilBackground = dynamic(() => import("./OilBackground"), { ssr: false });

export default function OilBackgroundLoader() {
  return <OilBackground />;
}
