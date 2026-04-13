import { TemplateConfig } from "./AppShell";

export function getLightingForTemplate(tpl: TemplateConfig) {
  switch (tpl.lightingProfile) {
      case "boldCopper":
            return { ambient: "rgba(196, 122, 74, 0.22)", edgeGlow: "rgba(255, 180, 120, 0.35)" };
                case "softRoseHolographic":
                      return { ambient: "rgba(255, 200, 210, 0.18)", edgeGlow: "rgba(255, 160, 180, 0.32)" };
                          case "dimmedRose":
                                return { ambient: "rgba(230, 180, 170, 0.12)", edgeGlow: "rgba(255, 200, 190, 0.28)" };
                                    case "bioluminescentForest":
                                          return { ambient: "rgba(120, 80, 200, 0.20)", edgeGlow: "rgba(160, 120, 255, 0.32)" };
                                              default:
                                                    return { ambient: "rgba(255,255,255,0.1)", edgeGlow: "rgba(255,255,255,0.2)" };
                                                      }
                                                      }