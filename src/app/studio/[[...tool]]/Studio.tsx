"use client";

import dynamic from "next/dynamic";

/** The Studio only runs in the browser, so it never loads with the shop's pages. */
const Studio = dynamic(
  async () => {
    const [{ Studio: SanityStudio }, { default: config }] = await Promise.all([
      import("sanity"),
      import("@/studio/config"),
    ]);
    return function DosTazasStudio() {
      return <SanityStudio config={config} />;
    };
  },
  { ssr: false },
);

export default Studio;
