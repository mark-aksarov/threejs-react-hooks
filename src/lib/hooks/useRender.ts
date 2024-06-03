import { useCallback, useRef } from "react";
import { useThree } from "../context/ThreeContext";
import { Material, Mesh, MeshBasicMaterial } from "three";
import { usePostprocessing } from "../context/PostprocessingContext";

export default function useRender() {
  const { getScene, setIsFirstRenderComplete } = useThree();
  const { getBloomComposer, getFinalComposer, bloomLayer } = usePostprocessing();
  const materialsRef = useRef<{ [key: string]: Material }>({});

  const render = useCallback(() => {
    const scene = getScene();
    const materials = materialsRef.current;
    const bloomComposer = getBloomComposer();

    scene.traverse(object => {
      if (
        object instanceof Mesh &&
        bloomLayer.test(object.layers) === false
      ) {
        materials[object.uuid] = object.material;
        object.material = new MeshBasicMaterial({ color: 0x000000 });;
      }
    });

    bloomComposer.render();

    scene.traverse(object => {
      if (
        object instanceof Mesh &&
        materials[object.uuid]
      ) {
        object.material = materials[object.uuid];
        object.material.needsUpdate = true;
        delete materials[object.uuid];
      }
    });

    // render the entire scene, then render bloom scene on top
    getFinalComposer().render();
    setIsFirstRenderComplete(true);
  }, [getScene, getBloomComposer, getFinalComposer, bloomLayer, setIsFirstRenderComplete])

  return render;
}