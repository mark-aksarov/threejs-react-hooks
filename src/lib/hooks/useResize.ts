import { useEffect } from "react";
import { useThree } from "../context/ThreeContext";
import { useGetCanvas } from "../context/CanvasContext";
import { usePostprocessing } from "../context/PostprocessingContext";

export default function useResize() {
  const getCanvas = useGetCanvas();
  const { getRenderer, getCamera, getCameraFov } = useThree();
  const { getBloomComposer, getFinalComposer } = usePostprocessing();

  useEffect(() => {
    const handleResize = () => {
      const canvas = getCanvas();

      if (!canvas) {
        throw new Error("useGetCanvas must be used within a Provider");
      }

      const renderer = getRenderer();
      const camera = getCamera();
      const bloomComposer = getBloomComposer();
      const finalComposer = getFinalComposer();

      const width = canvas.clientWidth;
      const height = canvas.clientHeight;

      const needResize = canvas.width !== width || canvas.height !== height;

      if (needResize) {
        renderer.setSize(width, height, false);
        bloomComposer.setSize(width, height);
        finalComposer.setSize(width, height);

        camera.aspect = width / height;
        camera.fov = getCameraFov();
        camera.updateProjectionMatrix();
      }
    }

    window.addEventListener("resize", handleResize);
    handleResize();

    return () => window.removeEventListener("resize", handleResize);
  }, [getCanvas, getRenderer, getCamera, getBloomComposer, getFinalComposer, getCameraFov]);
}