import React, { useState } from "react";
import { computePaneMotion } from "../../core/MotionPhysics";
import { useAppState } from "../../core/AppShell";
import { getBehaviorForTemplate } from "../../core/BehaviorManager";

type PaneLayerProps = {
  depth: number;
    offsetX?: number;
      offsetY?: number;
        children: React.ReactNode;
        };

        export function PaneLayer({ depth, offsetX = 0, offsetY = 0, children }: PaneLayerProps) {
          const { activeTemplate } = useAppState();
            const behavior = getBehaviorForTemplate(activeTemplate);
              const [hover, setHover] = useState(false);
                const [cursor, setCursor] = useState({ x: 0.5, y: 0.5 });

                  const motion = computePaneMotion(depth, hover, cursor.x, cursor.y, behavior);

                    const style: React.CSSProperties = {
                        position: "relative",
                            transform: `translate(${offsetX + motion.x}px, ${offsetY + motion.y}px)`,
                                zIndex: 100 - depth,
                                    transition: hover
                                          ? `transform ${0.1 * motion.damping}s ease-out`
                                                : `transform ${0.25 * motion.damping}s ease-out`,
                                                  };

                                                    return (
                                                        <div
                                                              style={style}
                                                                    onMouseEnter={() => setHover(true)}
                                                                          onMouseLeave={() => setHover(false)}
                                                                                onMouseMove={(e) => {
                                                                                        const rect = (e.target as HTMLElement).getBoundingClientRect();
                                                                                                setCursor({
                                                                                                          x: (e.clientX - rect.left) / rect.width,
                                                                                                                    y: (e.clientY - rect.top) / rect.height,
                                                                                                                            });
                                                                                                                                  }}
                                                                                                                                      >
                                                                                                                                            {children}
                                                                                                                                                </div>
                                                                                                                                                  );
                                                                                                                                                  }