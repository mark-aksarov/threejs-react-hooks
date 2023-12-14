import { useEffect } from "react";
import { PointLight } from "three";
import { useScene } from "../context/SceneContext";

export default function usePointLight() {
  const scene = useScene();

  useEffect(() => {
    const light = new PointLight(0xffffff, 5, 10, 1);
    light.position.set(0, 3, -1);

    scene.addObject("pointLight", light);
    scene.render();
  }, [])
}