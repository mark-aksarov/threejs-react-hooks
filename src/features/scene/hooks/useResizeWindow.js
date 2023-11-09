import { useEffect } from "react";
import { useScene } from "../context/SceneContext";

const useResizeWindow = () => {
  const scene = useScene();

  useEffect(() => {
    const handleResize = () => {
      scene.resize();
    }

    window.addEventListener("resize", handleResize);
    handleResize();

    return () => window.removeEventListener("resize", handleResize);
  }, [scene]);
}

export default useResizeWindow;