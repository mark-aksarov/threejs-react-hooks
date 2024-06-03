import { useEffect, useState } from "react";

export default function useResolution() {
  const [resolution, setResolution] = useState({ x: window.innerWidth, y: window.innerHeight });

  //the resolution changes whenever window is resized
  useEffect(() => {
    const handleResize = () => {
      setResolution({ x: window.innerWidth, y: window.innerHeight });
    }

    window.addEventListener("resize", handleResize);
    handleResize();

    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return resolution;
}