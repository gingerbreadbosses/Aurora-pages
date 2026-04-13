import React from "react";
import { useAppState } from "../core/AppShell";
import { getLightingForTemplate } from "../core/LightingManager";
import { CockpitLayout } from "./CockpitLayout";
import { ShimmerOverlay } from "./effects/ShimmerOverlay";
import { AmbientBreathing } from "./effects/AmbientBreathing";
import { useShimmerOnTemplateChange } from "../core/ShimmerController";

export function WorkspaceContainer() {
  const { activeTemplate } = useAppState();
    const lighting = getLightingForTemplate(activeTemplate);
      const shimmerTrigger = useShimmerOnTemplateChange(activeTemplate);

        const containerStyle: React.CSSProperties = {
            position: "relative",
                flex: 1,
                    width: "100%",
                        height: "100%",
                            padding: "24px",
                                boxSizing: "border-box",
                                    background: `
                                          radial-gradient(circle at 50% 30%, ${lighting.ambient}, transparent 70%),
                                                linear-gradient(180deg, ${activeTemplate.palette.accent}08, transparent)
                                                    `,
                                                        transition: "background 0.6s ease",
                                                            color: activeTemplate.palette.text,
                                                                overflow: "hidden",
                                                                  };

                                                                    return (
                                                                        <div style={containerStyle}>
                                                                              <AmbientBreathing />
                                                                                    <ShimmerOverlay trigger={shimmerTrigger} />
                                                                                          <CockpitLayout />
                                                                                              </div>
                                                                                                );
                                                                                                }