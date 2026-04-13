import React from "react";

type PaneStackProps = { children: React.ReactNode };

export function PaneStack({ children }: PaneStackProps) {
  const style: React.CSSProperties = {
      display: "flex",
          flexDirection: "column",
              gap: "16px",
                };

                  return <div style={style}>{children}</div>;
                  }