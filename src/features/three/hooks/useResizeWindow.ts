import { useEffect } from "react";
import { useThree } from "../context/ThreeContext";

const useResizeWindow = () => {
  const { resize } = useThree();

  useEffect(() => {
    const handleResize = () => {
      resize();
    }

    window.addEventListener("resize", handleResize);
    handleResize();

    return () => window.removeEventListener("resize", handleResize);
  }, [resize]);
}

export default useResizeWindow;