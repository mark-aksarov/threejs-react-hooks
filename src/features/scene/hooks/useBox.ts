import { useEffect } from "react";
import { BoxGeometry, Mesh, MeshPhongMaterial } from "three";
import { useScene } from "../context/SceneContext";

export default function useBox() {
  const scene = useScene();

  useEffect(() => {
    scene.removeObject("box");

    const geometry = new BoxGeometry(1, 1, 1);

    const material = new MeshPhongMaterial({ color: 0xff5500 });
    const cube = new Mesh(geometry, material);
    cube.position.set(0, 0, -3);

    scene.addObject("box", cube);

    scene.render();
  }, [])
}