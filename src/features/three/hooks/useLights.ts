import { useEffect } from "react";
import { SpotLight } from "three";
import { useThree } from "../context/ThreeContext";

export default function useLights() {
  const { render, getScene } = useThree();

  useEffect(() => {
    const scene = getScene();

    const light1 = new SpotLight(0x0000ff, 1500, 50, Math.PI / 4, 1, 0.5);
    light1.position.set(10, 10, -10);
    light1.target.position.set(5, 5, 5);
    light1.target.updateMatrixWorld();
    light1.layers.set(1);
    scene.add(light1);

    const light2 = new SpotLight(0xff0800, 1500, 50, Math.PI / 4, 1, 0.5);
    light2.position.set(-10, -10, 10);
    light2.target.position.set(5, 5, 5);
    light2.target.updateMatrixWorld();
    light2.layers.set(1);
    scene.add(light2);

    const light3 = new SpotLight(0xff8800, 1500, 50, Math.PI / 4, 1, 0.5);
    light3.position.set(-10, -10, 0);
    light3.target.position.set(-5, -5, 0);
    light3.target.updateMatrixWorld();
    light3.layers.set(1);
    scene.add(light3);

    render();
  }, [render, getScene])
}