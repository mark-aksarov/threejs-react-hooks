import useAnimation from "./useAnimation";
import useBoxMaterial from "./useBoxMaterial";
import { useThree } from "../context/ThreeContext";
import { useCallback, useEffect, useRef } from "react";
import useCreateBoxGeometry from "./useCreateBoxGeometry";
import useCreateBoxSideFlatGeometry from "./useCreateBoxSideFlatGeometry";
import { disposeMaterial, disposeObject } from "../utils/disposeResources";
import useCreateBoxSideConvexGeometry from "./useCreateBoxSideConvexGeometry";
import { BoxGeometry, Matrix4, Mesh, MeshBasicMaterial, Object3D } from "three";

export default function useBox() {
  const { getScene } = useThree();

  const material = useBoxMaterial();
  const createBoxSideFlatGeometry = useCreateBoxSideFlatGeometry();
  const createBoxSideConvexGeometry = useCreateBoxSideConvexGeometry();
  const createBoxGeometry = useCreateBoxGeometry();

  //box
  const boxRef = useRef<Object3D | null>(null);
  const boxMatrixRef = useRef<Matrix4 | null>(null);

  //initialize the boxMatrixRef
  if (boxMatrixRef.current === null) {
    boxMatrixRef.current = new Matrix4();
    boxMatrixRef.current.makeTranslation(0, 0, -25);
  }

  //create box
  useEffect(() => {
    //box
    boxRef.current = new Object3D();
    boxRef.current.applyMatrix4(boxMatrixRef.current!);

    const scene = getScene();

    //box outer
    const boxOuterGeometry = createBoxGeometry(createBoxSideFlatGeometry);

    //calculate actual outer box size
    boxOuterGeometry.computeBoundingBox();
    const { min, max } = boxOuterGeometry.boundingBox!;
    const actualBoxSize = max.x - min.x - 0.1;

    //morph target
    const convexBoxGeometry = createBoxGeometry(createBoxSideConvexGeometry);
    const fn = () => {
      const attribute = convexBoxGeometry.getAttribute('position');
      attribute.name = 'target';
      return attribute;
    }
    boxOuterGeometry.morphAttributes.position = [];
    boxOuterGeometry.morphAttributes.position[0] = fn();
    scene.add(boxRef.current);

    const boxOuter = new Mesh(boxOuterGeometry, material);
    boxOuter.layers.set(1);
    boxOuter.morphTargetInfluences![0] = 0;
    boxOuter.renderOrder = 999;
    boxRef.current.add(boxOuter);

    //box inner
    const boxInnerGeometry = new BoxGeometry(actualBoxSize, actualBoxSize, actualBoxSize);
    const boxInnerMaterial = new MeshBasicMaterial({ color: 0xff61e7 });
    const boxInner = new Mesh(boxInnerGeometry, boxInnerMaterial);
    boxInner.layers.set(1);
    boxInner.renderOrder = 1000;
    boxInner.onBeforeRender = function (renderer) { renderer.clearDepth(); };
    boxRef.current.add(boxInner);

    return () => {
      boxMatrixRef.current = boxRef.current!.matrix.clone();
      scene.remove(boxRef.current!);
      disposeObject(boxRef.current!);
      disposeMaterial(material);
      disposeMaterial(boxInnerMaterial);
    }
  }, [getScene, createBoxSideFlatGeometry, createBoxSideConvexGeometry, createBoxGeometry, material])

  //animate box
  const rotateBox = useCallback(() => {
    boxRef.current!.rotateZ(0.012);
    boxRef.current!.rotateX(0.007);
  }, [])
  useAnimation(rotateBox);

  const factorRef = useRef(1);
  const updateMorphTargetInfluences = useCallback(() => {
    if (boxRef.current) {
      const boxOuter = boxRef.current.children[0] as Mesh;
      if (boxOuter.morphTargetInfluences) {
        if (boxOuter.morphTargetInfluences[0] < 0 || boxOuter.morphTargetInfluences[0] > 1) {
          factorRef.current *= -1;
        }
        boxOuter.morphTargetInfluences[0] += 0.01 * factorRef.current;
      }
    }
  }, [])
  useAnimation(updateMorphTargetInfluences);
}