import { useMemo } from "react";
import { useBoxParams } from "../context/BoxParamsContext";

export default function useHillSizes() {
  const { boxSize } = useBoxParams();

  return useMemo(() => {
    switch (boxSize) {
      case 5:
        return [2.5, 5];
      case 6:
        return [2, 3, 6];
      case 7:
        return [2.33, 3.5, 7];
      case 8:
        return [2, 4, 8];
      case 9:
        return [2.25, 3, 4.5, 9];
      case 10:
        return [2, 2.5, 5, 10];
      case 11:
        return [2.2, 5.5, 11];
      case 12:
        return [2, 3, 4, 6, 12];
      default:
        throw new Error("unknown boxSize value")
    }
  }, [boxSize])
} 