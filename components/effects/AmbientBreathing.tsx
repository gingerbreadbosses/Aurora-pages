import React, { useEffect, useState } from "react";

export function AmbientBreathing() {
  const [phase, setPhase] = useState(false);

    useEffect(() => {
        const interval = setInterval(() => setPhase((p) => !p), 6000);
            return () => clearInterval(interval);
              }, []);

                const style: React.CSSProperties = {
                    position: "absolute",
                        inset: 0,
                            pointerEvents: "none",
                                opacity: phase ? 0.04 : 0.02,
                                    transition: "opacity 3s ease-in-out",
                                        background: "radial-gradient(circle at 50% 50%, rgba(255,255,255,0.12), transparent 70%)",
                                            mixBlendMode: "soft-light",
                                              };

                                                return <div style={style} />;
                                                }