import React, { useState } from "react";
import { useAppState } from "../../core/AppShell";
import { getLightingForTemplate } from "../../core/LightingManager";
import { MotionCurves } from "../../core/UnifiedMotionCurves";

type PaneProps = {
  title?: string;
    children?: React.ReactNode;
    };

    export function Pane({ title, children }: PaneProps) {
      const { activeTemplate } = useAppState();
        const lighting = getLightingForTemplate(activeTemplate);
          const [hover, setHover] = useState(false);

            const titleStyle: React.CSSProperties = {
                fontSize: "1rem",
                    fontWeight: 600,
                        marginBottom: "10px",
                            opacity: 0.95,
                              };

                                const style: React.CSSProperties = {
                                    background: "rgba(255, 255, 255, 0.08)",
                                        backdropFilter: "blur(14px)",
                                            WebkitBackdropFilter: "blur(14px)",
                                                borderRadius: "14px",
                                                    padding: "18px",
                                                        marginBottom: "16px",
                                                            border: `1px solid ${activeTemplate.palette.accent}33`,
                                                                boxShadow: `0 2px 6px rgba(0,0,0,0.25), 0 0 14px ${lighting.edgeGlow}`,
                                                                    color: activeTemplate.palette.text,
                                                                        transition: `
                                                                              background 0.3s ${MotionCurves.medium},
                                                                                    border 0.3s ${MotionCurves.medium},
                                                                                          box-shadow 0.4s ${MotionCurves.slow}
                                                                                              `,
                                                                                                };

                                                                                                  const hoverStyle: React.CSSProperties = {
                                                                                                      background: "rgba(255,255,255,0.11)",
                                                                                                          boxShadow: `0 3px 8px rgba(0,0,0,0.28), 0 0 18px ${lighting.edgeGlow}`,
                                                                                                            };

                                                                                                              return (
                                                                                                                  <div
                                                                                                                        style={hover ? { ...style, ...hoverStyle } : style}
                                                                                                                              onMouseEnter={() => setHover(true)}
                                                                                                                                    onMouseLeave={() => setHover(false)}
                                                                                                                                        >
                                                                                                                                              {title && <div style={titleStyle}>{title}</div>}
                                                                                                                                                    {children}
                                                                                                                                                        </div>
                                                                                                                                                          );
                                                                                                                                                          }