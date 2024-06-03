import { useEffect, useRef } from "react";
import useResolution from "./useResolution";
import { useThree } from "../context/ThreeContext";
import { PlaneGeometry, Mesh, MathUtils } from "three";
import { disposeObject } from "../utils/disposeResources";
import useBackgroundMaterial from "./useBackgroundMaterial";

export default function useBackground() {
  const { getScene, getCamera } = useThree();

  const material = useBackgroundMaterial();

  //background
  const backgroundRef = useRef<Mesh | null>(null);

  //create background mesh
  useEffect(() => {
    const geometry = new PlaneGeometry(1, 1);
    backgroundRef.current = new Mesh(geometry, material);
    backgroundRef.current.layers.set(0);
    backgroundRef.current.position.setZ(-1);
    const scene = getScene();
    scene.add(backgroundRef.current);

    return () => {
      scene.remove(backgroundRef.current!);
      disposeObject(backgroundRef.current!);
    }
  }, [getScene, material])

  //scale background whenever resolution changes
  const resolution = useResolution();
  useEffect(() => {
    if (resolution) {
      const camera = getCamera();
      const distance = Math.abs(camera.position.z) + 1;
      const aspect = resolution.x / resolution.y;
      const fovRad = MathUtils.degToRad(camera.fov);
      const height = 2 * Math.tan(fovRad / 2) * distance;
      const width = height * aspect;
      backgroundRef.current!.scale.set(width, height, 1);
    }
  }, [getCamera, resolution])
}