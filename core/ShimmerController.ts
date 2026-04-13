import { useEffect, useRef, useState } from "react";
import { TemplateConfig } from "./AppShell";

export function useShimmerOnTemplateChange(activeTemplate: TemplateConfig) {
  const prev = useRef<TemplateConfig | null>(null);
    const [trigger, setTrigger] = useState(0);

      useEffect(() => {
          if (prev.current && prev.current.id !== activeTemplate.id) {
                setTrigger((t) => t + 1);
                    }
                        prev.current = activeTemplate;
                          }, [activeTemplate]);

                            return trigger;
                            }