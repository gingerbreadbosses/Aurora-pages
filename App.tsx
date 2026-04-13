import React from "react";
import { AppShell } from "./core/AppShell";
import { TemplateSelector } from "./components/TemplateSelector";
import { WorkspaceContainer } from "./components/WorkspaceContainer";

export default function App() {
  return (
      <AppShell>
            <div style={rootStyle}>
                    <TemplateSelector />
                            <WorkspaceContainer />
                                  </div>
                                      </AppShell>
                                        );
                                        }

                                        const rootStyle: React.CSSProperties = {
                                          display: "flex",
                                            flexDirection: "column",
                                              width: "100%",
                                                height: "100%",
                                                  overflow: "hidden",
                                                  };
