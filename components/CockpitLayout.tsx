import React from "react";
import { useAppState } from "../core/AppShell";
import { Pane } from "./panes/Pane";
import { PaneStack } from "./panes/PaneStack";
import { PaneLayer } from "./panes/PaneLayer";

export function CockpitLayout() {
  const { activeTemplate } = useAppState();

    const layoutStyle: React.CSSProperties = {
        display: "grid",
            gridTemplateColumns: "1fr 1.2fr 1fr",
                gap: "24px",
                    width: "100%",
                        height: "100%",
                            padding: "8px",
                                boxSizing: "border-box",
                                    color: activeTemplate.palette.text,
                                      };

                                        return (
                                            <div style={layoutStyle}>
                                                  <RawFlux />
                                                        <ConceptField />
                                                              <SignalCore />
                                                                  </div>
                                                                    );
                                                                    }

                                                                    function RawFlux() {
                                                                      return (
                                                                          <PaneStack>
                                                                                <PaneLayer depth={1} offsetX={-4} offsetY={-2}>
                                                                                        <Pane title="RAW FLUX">
                                                                                                  <ul>
                                                                                                              <li>Quick Note</li>
                                                                                                                          <li>Audio Clip</li>
                                                                                                                                      <li>Idea Fragment</li>
                                                                                                                                                  <li>Reference Snap</li>
                                                                                                                                                              <li>+ Add Idea</li>
                                                                                                                                                                        </ul>
                                                                                                                                                                                </Pane>
                                                                                                                                                                                      </PaneLayer>
                                                                                                                                                                                          </PaneStack>
                                                                                                                                                                                            );
                                                                                                                                                                                            }

                                                                                                                                                                                            function ConceptField() {
                                                                                                                                                                                              return (
                                                                                                                                                                                                  <PaneStack>
                                                                                                                                                                                                        <PaneLayer depth={0} offsetX={0} offsetY={0}>
                                                                                                                                                                                                                <Pane title="Concept Development">
                                                                                                                                                                                                                          <ul>
                                                                                                                                                                                                                                      <li>Refine the core concept</li>
                                                                                                                                                                                                                                                  <li>Explore new angles</li>
                                                                                                                                                                                                                                                              <li>Merge key elements</li>
                                                                                                                                                                                                                                                                        </ul>
                                                                                                                                                                                                                                                                                </Pane>
                                                                                                                                                                                                                                                                                      </PaneLayer>
                                                                                                                                                                                                                                                                                          </PaneStack>
                                                                                                                                                                                                                                                                                            );
                                                                                                                                                                                                                                                                                            }

                                                                                                                                                                                                                                                                                            function SignalCore() {
                                                                                                                                                                                                                                                                                              return (
                                                                                                                                                                                                                                                                                                  <PaneStack>
                                                                                                                                                                                                                                                                                                        <PaneLayer depth={2} offsetX={6} offsetY={3}>
                                                                                                                                                                                                                                                                                                                <Pane title="SIGNAL CORE">
                                                                                                                                                                                                                                                                                                                          <ul>
                                                                                                                                                                                                                                                                                                                                      <li>Strategic Plan</li>
                                                                                                                                                                                                                                                                                                                                                  <li>Task Queue</li>
                                                                                                                                                                                                                                                                                                                                                              <li>Storyboard</li>
                                                                                                                                                                                                                                                                                                                                                                          <li>Final Model</li>
                                                                                                                                                                                                                                                                                                                                                                                      <li>+ New Signal</li>
                                                                                                                                                                                                                                                                                                                                                                                                </ul>
                                                                                                                                                                                                                                                                                                                                                                                                        </Pane>
                                                                                                                                                                                                                                                                                                                                                                                                              </PaneLayer>
                                                                                                                                                                                                                                                                                                                                                                                                                  </PaneStack>
                                                                                                                                                                                                                                                                                                                                                                                                                    );
                                                                                                                                                                                                                                                                                                                                                                                                                    }