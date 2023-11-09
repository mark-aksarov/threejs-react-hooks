import { useEffect } from "react";
import { AmbientLight } from "three";
import { useScene } from "../context/SceneContext";

export default function useAmbientLight() {
  const scene = useScene();

  useEffect(() => {
    const light = new AmbientLight(0xffffff, 1);

    scene.addObject("ambientLight", light);
    scene.render();
  }, [])
}