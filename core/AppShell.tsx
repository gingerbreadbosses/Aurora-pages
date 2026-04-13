import React, { createContext, useContext, useState, useEffect, ReactNode } from "react";

export type TemplateId =
  | "situationRoom"
    | "projectPortal"
      | "auroraCockpit"
        | "projectAurora";

        export type TemplateConfig = {
          id: TemplateId;
            name: string;
              tagline: string;
                palette: {
                    base: string;
                        accent: string;
                            text: string;
                              };
                                lightingProfile: "boldCopper" | "softRoseHolographic" | "dimmedRose" | "bioluminescentForest";
                                };

                                export const TEMPLATES: Record<TemplateId, TemplateConfig> = {
                                  situationRoom: {
                                      id: "situationRoom",
                                          name: "Situation‑Room Secure Mode",
                                              tagline: "Tactical focus, copper depth.",
                                                  palette: { base: "#2B1A14", accent: "#C47A4A", text: "#F5F0EB" },
                                                      lightingProfile: "boldCopper",
                                                        },
                                                          projectPortal: {
                                                              id: "projectPortal",
                                                                  name: "Project Portal",
                                                                      tagline: "Modular glass, structured flow.",
                                                                          palette: { base: "#120C10", accent: "#F0C9BC", text: "#F7F2EE" },
                                                                              lightingProfile: "softRoseHolographic",
                                                                                },
                                                                                  auroraCockpit: {
                                                                                      id: "auroraCockpit",
                                                                                          name: "Aurora Pages Cockpit",
                                                                                              tagline: "Calm, dimmed, everyday flight deck.",
                                                                                                  palette: { base: "#151015", accent: "#E2B8A8", text: "#F9F6F4" },
                                                                                                      lightingProfile: "dimmedRose",
                                                                                                        },
                                                                                                          projectAurora: {
                                                                                                              id: "projectAurora",
                                                                                                                  name: "Project Aurora",
                                                                                                                      tagline: "Bioluminescent forest, dreamwork mode.",
                                                                                                                          palette: { base: "#0A0712", accent: "#A67ACF", text: "#F4ECFF" },
                                                                                                                              lightingProfile: "bioluminescentForest",
                                                                                                                                },
                                                                                                                                };

                                                                                                                                type AppState = {
                                                                                                                                  activeTemplate: TemplateConfig;
                                                                                                                                    setActiveTemplate: (id: TemplateId) => void;
                                                                                                                                    };

                                                                                                                                    const AppContext = createContext<AppState | undefined>(undefined);

                                                                                                                                    export function useAppState(): AppState {
                                                                                                                                      const ctx = useContext(AppContext);
                                                                                                                                        if (!ctx) throw new Error("useAppState must be used within <AppShell>");
                                                                                                                                          return ctx;
                                                                                                                                          }

                                                                                                                                          type AppShellProps = { children: ReactNode };

                                                                                                                                          const STORAGE_KEY = "auroraPages.activeTemplate";

                                                                                                                                          export function AppShell({ children }: AppShellProps) {
                                                                                                                                            const [activeTemplate, setActiveTemplateState] = useState<TemplateConfig>(
                                                                                                                                                TEMPLATES.auroraCockpit
                                                                                                                                                  );

                                                                                                                                                    useEffect(() => {
                                                                                                                                                        const saved = window.localStorage.getItem(STORAGE_KEY) as TemplateId | null;
                                                                                                                                                            if (saved && TEMPLATES[saved]) setActiveTemplateState(TEMPLATES[saved]);
                                                                                                                                                              }, []);

                                                                                                                                                                const setActiveTemplate = (id: TemplateId) => {
                                                                                                                                                                    const next = TEMPLATES[id];
                                                                                                                                                                        setActiveTemplateState(next);
                                                                                                                                                                            window.localStorage.setItem(STORAGE_KEY, id);
                                                                                                                                                                              };

                                                                                                                                                                                const style: React.CSSProperties = {
                                                                                                                                                                                    backgroundColor: activeTemplate.palette.base,
                                                                                                                                                                                        color: activeTemplate.palette.text,
                                                                                                                                                                                            minHeight: "100vh",
                                                                                                                                                                                                margin: 0,
                                                                                                                                                                                                    padding: 0,
                                                                                                                                                                                                        fontFamily: "system-ui, -apple-system, BlinkMacSystemFont, sans-serif",
                                                                                                                                                                                                          };

                                                                                                                                                                                                            return (
                                                                                                                                                                                                                <AppContext.Provider value={{ activeTemplate, setActiveTemplate }}>
                                                                                                                                                                                                                      <div style={style}>{children}</div>
                                                                                                                                                                                                                          </AppContext.Provider>
                                                                                                                                                                                                                            );
                                                                                                                                                                                                                            }