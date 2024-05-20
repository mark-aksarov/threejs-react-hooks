import { useEffect, useState } from "react";
import { useGetCanvas } from "../context/CanvasContext";

export default function useResolution() {
  const getCanvas = useGetCanvas();
  const [resolution, setResolution] = useState({ x: 1, y: 1 });

  //the resolution changes whenever window is resized
  useEffect(() => {
    const canvas = getCanvas();
    const handleResize = () => {
      setResolution({ x: canvas.offsetWidth, y: canvas.offsetHeight });
    }

    window.addEventListener("resize", handleResize);
    handleResize();

    return () => window.removeEventListener("resize", handleResize);
  }, [useGetCanvas]);

  return resolution;
}