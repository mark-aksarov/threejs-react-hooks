import { useEffect, useState } from "react";
import { useCanvas } from "../context/CanvasContext";

export default function useResolution() {
  const canvas = useCanvas();
  const [resolution, setResolution] = useState({ x: canvas.offsetWidth, y: canvas.offsetHeight });

  //the resolution changes whenever window is resized
  useEffect(() => {
    const handleResize = () => {
      setResolution({ x: canvas.offsetWidth, y: canvas.offsetHeight });
    }

    window.addEventListener("resize", handleResize);
    handleResize();

    return () => window.removeEventListener("resize", handleResize);
  }, [canvas]);

  return resolution;
}