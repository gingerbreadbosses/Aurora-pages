import React from "react";
import { TEMPLATES, useAppState, TemplateId } from "../core/AppShell";

export function TemplateSelector() {
  const { activeTemplate, setActiveTemplate } = useAppState();

    const containerStyle: React.CSSProperties = {
        display: "flex",
            gap: "16px",
                padding: "20px",
                    overflowX: "auto",
                        borderBottom: "1px solid rgba(255,255,255,0.1)",
                          };

                            const cardStyle = (isActive: boolean, accent: string): React.CSSProperties => ({
                                minWidth: "200px",
                                    padding: "16px",
                                        borderRadius: "12px",
                                            cursor: "pointer",
                                                border: isActive ? `2px solid ${accent}` : "2px solid rgba(255,255,255,0.15)",
                                                    background: isActive ? "rgba(255,255,255,0.06)" : "rgba(255,255,255,0.03)",
                                                        transition: "all 0.25s ease",
                                                          });

                                                            const titleStyle: React.CSSProperties = { fontSize: "1rem", fontWeight: 600, marginBottom: "6px" };
                                                              const taglineStyle: React.CSSProperties = { fontSize: "0.85rem", opacity: 0.8 };

                                                                return (
                                                                    <div style={containerStyle}>
                                                                          {Object.values(TEMPLATES).map((tpl) => {
                                                                                  const isActive = tpl.id === activeTemplate.id;
                                                                                          return (
                                                                                                    <div
                                                                                                                key={tpl.id}
                                                                                                                            style={cardStyle(isActive, tpl.palette.accent)}
                                                                                                                                        onClick={() => setActiveTemplate(tpl.id as TemplateId)}
                                                                                                                                                  >
                                                                                                                                                              <div style={titleStyle}>{tpl.name}</div>
                                                                                                                                                                          <div style={taglineStyle}>{tpl.tagline}</div>
                                                                                                                                                                                    </div>
                                                                                                                                                                                            );
                                                                                                                                                                                                  })}
                                                                                                                                                                                                      </div>
                                                                                                                                                                                                        );
                                                                                                                                                                                                        }