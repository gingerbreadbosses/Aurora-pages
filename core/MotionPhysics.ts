import { BehaviorProfile } from "./BehaviorManager";

export function computePaneMotion(
  depth: number,
    hover: boolean,
      cursorX: number,
        cursorY: number,
          behavior: BehaviorProfile
          ) {
            const depthFactor = 1 / (depth + 1);
              const hoverLift = hover ? -behavior.hoverLift * depthFactor : 0;
                const parallaxX = (cursorX - 0.5) * behavior.parallaxStrength * 8 * depthFactor;
                  const parallaxY = (cursorY - 0.5) * behavior.parallaxStrength * 8 * depthFactor;
                    return { x: parallaxX, y: parallaxY + hoverLift, damping: behavior.motionDamping };
                    }