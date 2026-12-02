import type { ReactNode } from "react";

export type Variant = "mobile" | "tablet";

interface Props {
  variant: Variant;
  children: ReactNode;
  /** El ancho lo dicta el contenedor (cards) en vez de un ancho fijo. */
  compact?: boolean;
}

const sizes: Record<Variant, { fixed: string; fluid: string; screen: string }> =
  {
    mobile: { fixed: "w-[220px]", fluid: "w-[32%]", screen: "aspect-[9/19]" },
    tablet: { fixed: "w-[460px]", fluid: "w-[62%]", screen: "aspect-[4/3]" },
  };

export default function DeviceFrame({ variant, children, compact }: Props) {
  const { fixed, fluid, screen } = sizes[variant];
  return (
    <div
      className={`max-w-full flex-none border-4 border-line bg-ink p-1.5 shadow-hard-sm ${
        compact ? fluid : fixed
      }`}
    >
      <div
        className={`overflow-hidden bg-surface [&_img]:size-full [&_img]:object-cover [&_img]:object-top ${screen}`}
      >
        {children}
      </div>
    </div>
  );
}
