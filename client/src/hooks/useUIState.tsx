import { useState } from "react";

export const useUIState = () => {
  const [isCollapsed, setIsCollapsed] = useState(false);

  const expandConfig = () => {
    setIsCollapsed(false);
  };

  const collapseConfig = () => {
    setIsCollapsed(true);
  };

  const toggleConfig = () => {
    setIsCollapsed((prev) => !prev);
  };

  return {
    isCollapsed,
    setIsCollapsed,
    expandConfig,
    collapseConfig,
    toggleConfig,
  };
};
