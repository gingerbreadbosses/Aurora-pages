import React, { useEffect, useState } from "react";

type ShimmerOverlayProps = { trigger: number };

export function ShimmerOverlay({ trigger }: ShimmerOverlayProps) {
  const [active, setActive] = useState(false);

    useEffect(() => {
        if (trigger === 0) return;
            setActive(true);
                const timeout = setTimeout(() => setActive(false), 600);
                    return () => clearTimeout(timeout);
                      }, [trigger]);

                        const style: React.CSSProperties = {
                            position: "absolute",
                                top: 0,
                                    left: 0,
                                        width: "100%",
                                            height: "100%",
                                                pointerEvents: "none",
                                                    opacity: active ? 1 : 0,
                                                        transition: "opacity 0.4s ease",
                                                            background: `linear-gradient(
                                                                  115deg,
                                                                        rgba(255,255,255,0) 0%,
                                                                              rgba(255,255,255,0.18) 45%,
                                                                                    rgba(255,255,255,0) 100%
                                                                                        )`,
                                                                                            mixBlendMode: "overlay",
                                                                                                transform: active ? "translateX(0%)" : "translateX(-40%)",
                                                                                                    animation: active ? "shimmerWave 0.6s ease forwards" : "none",
                                                                                                      };

                                                                                                        return <div style={style} />;
                                                                                                        }