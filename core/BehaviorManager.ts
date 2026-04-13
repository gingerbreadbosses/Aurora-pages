import { TemplateConfig } from "./AppShell";

export type BehaviorProfile = {
  parallaxStrength: number;
    hoverLift: number;
      motionDamping: number;
      };

      export function getBehaviorForTemplate(tpl: TemplateConfig): BehaviorProfile {
        switch (tpl.lightingProfile) {
            case "boldCopper":
                  return { parallaxStrength: 0.4, hoverLift: 2, motionDamping: 0.85 };
                      case "softRoseHolographic":
                            return { parallaxStrength: 1.0, hoverLift: 4, motionDamping: 0.75 };
                                case "dimmedRose":
                                      return { parallaxStrength: 0.7, hoverLift: 3, motionDamping: 0.80 };
                                          case "bioluminescentForest":
                                                return { parallaxStrength: 1.3, hoverLift: 5, motionDamping: 0.70 };
                                                    default:
                                                          return { parallaxStrength: 0.8, hoverLift: 3, motionDamping: 0.80 };
                                                            }
                                                            }