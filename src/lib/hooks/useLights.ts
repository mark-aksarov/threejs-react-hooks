import { useEffect } from "react";
import { MathUtils, SpotLight } from "three";
import { useThree } from "../context/ThreeContext";
import { disposeObject } from "../utils/disposeResources";

export default function useLights() {
  const { render, getScene } = useThree();

  useEffect(() => {
    const scene = getScene();

    const light1 = new SpotLight(0x0000ff, 1500, 50, MathUtils.degToRad(45), 1, 0.5);
    light1.position.set(10, 10, -35);
    light1.target.position.set(5, 5, -20);
    light1.target.updateMatrixWorld();
    light1.layers.set(1);
    scene.add(light1);

    const light2 = new SpotLight(0xff0800, 1500, 50, MathUtils.degToRad(45), 1, 0.5);
    light2.position.set(-10, -10, -15);
    light2.target.position.set(-5, -5, -20);
    light2.target.updateMatrixWorld();
    light2.layers.set(1);
    scene.add(light2);

    const light3 = new SpotLight(0xff8800, 1500, 50, MathUtils.degToRad(45), 1, 0.5);
    light3.position.set(-15, -15, -35);
    light3.target.position.set(-10, -10, -20);
    light3.target.updateMatrixWorld();
    light3.layers.set(1);
    scene.add(light3);
    render();

    return () => {
      scene.remove(light1);
      scene.remove(light2);
      scene.remove(light3);
      disposeObject(light1);
      disposeObject(light2);
      disposeObject(light3);
      render();
    }
  }, [render, getScene])
}