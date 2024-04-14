import { useEffect } from "react";
import { useThree } from "../context/ThreeContext";
import * as BufferGeometryUtils from "three/examples/jsm/utils/BufferGeometryUtils";
import { BoxGeometry, BufferGeometry, MathUtils, Matrix4, Mesh, MeshPhysicalMaterial, NormalBufferAttributes } from "three";

export default function useBox() {
  const { render, getScene, addAnimation } = useThree();

  useEffect(() => {
    const xs = -5;
    const xn = 5;
    const boxSize = 0.1;

    const createGeometries1 = () => {
      const geometries = [];
      for (let x = xs; Math.round(x * 100) / 100 < xn; x += boxSize * 2) {
        for (let z = xs; Math.round(z * 100) / 100 < xn; z += boxSize * 2) {
          const boxHeight = 0.1;

          const boxGeometry = new BoxGeometry(boxSize, boxHeight, boxSize);
          boxGeometry.applyMatrix4(new Matrix4().makeTranslation(x + boxSize / 2, boxHeight / 2, z + boxSize / 2));
          geometries.push(boxGeometry);
        }
      }
      const mergedGeometry = BufferGeometryUtils.mergeGeometries(geometries, false);
      return mergedGeometry;
    }

    const createGeometries2 = () => {
      const geometries = [];

      for (let x = xs; Math.round(x * 100) / 100 < xn; x += boxSize * 2) {
        for (let z = xs; Math.round(z * 100) / 100 < xn; z += boxSize * 2) {
          let boxHeight = 0.1;

          for (let i1 = -5, i2 = -3; i1 <= 3 && i2 <= 5; i1 += 2, i2 += 2) {
            for (let j1 = -5, j2 = -3; j1 <= 3 && j2 <= 5; j1 += 2, j2 += 2) {
              if (x >= i1 && x <= i2 && z >= j1 && z <= j2) {
                const _x = MathUtils.inverseLerp(i1, i2, x) - 0.5;
                const _z = MathUtils.inverseLerp(j1, j2, z) - 0.5;

                boxHeight += Math.exp(-(_x ** 2 + _z ** 2) / (2 * (0.2 ** 2))) * 1.5;
              }
            }
          }

          const boxGeometry = new BoxGeometry(boxSize, boxHeight, boxSize);
          boxGeometry.applyMatrix4(new Matrix4().makeTranslation(x + boxSize / 2, boxHeight / 2, z + boxSize / 2));
          geometries.push(boxGeometry);
        }
      }

      const mergedGeometry = BufferGeometryUtils.mergeGeometries(geometries, false);
      return mergedGeometry;
    }

    const createBoxGeometry = (fn: () => BufferGeometry<NormalBufferAttributes>) => {
      const leftGeometry = fn();
      const rightGeometry = fn();
      const frontGeometry = fn();
      const backGeometry = fn();
      const topGeometry = fn();
      const bottomGeometry = fn();

      leftGeometry.applyMatrix4(new Matrix4().makeRotationZ(Math.PI / 2));
      leftGeometry.applyMatrix4(new Matrix4().makeTranslation(-(5 - boxSize), 5, 0));
      rightGeometry.applyMatrix4(new Matrix4().makeRotationZ(-Math.PI / 2));
      rightGeometry.applyMatrix4(new Matrix4().makeTranslation(5 - boxSize, 5, 0));
      frontGeometry.applyMatrix4(new Matrix4().makeRotationX(Math.PI / 2));
      frontGeometry.applyMatrix4(new Matrix4().makeTranslation(0, 5, 5 - boxSize));
      backGeometry.applyMatrix4(new Matrix4().makeRotationX(-Math.PI / 2));
      backGeometry.applyMatrix4(new Matrix4().makeTranslation(0, 5, -(5 - boxSize)));
      topGeometry.applyMatrix4(new Matrix4().makeTranslation(0, 5 * 2, 0));
      bottomGeometry.applyMatrix4(new Matrix4().makeRotationX(Math.PI));

      const geometries = [leftGeometry, rightGeometry, frontGeometry, backGeometry, topGeometry, bottomGeometry];

      const mergedGeometry = BufferGeometryUtils.mergeGeometries(geometries, false);
      mergedGeometry.applyMatrix4(new Matrix4().makeTranslation(0, -5, 0));
      return mergedGeometry;
    }

    const geometry1 = createBoxGeometry(createGeometries1);
    const geometry2 = createBoxGeometry(createGeometries2);

    const fn = () => {
      const attribute = geometry2.getAttribute('position');
      attribute.name = 'target';
      return attribute;
    }

    geometry1.morphAttributes.position = [];
    geometry1.morphAttributes.position[0] = fn();

    const material = new MeshPhysicalMaterial({
      color: 0xa54fff,
      emissive: 0xc69bf2,
      roughness: 0.4,
      metalness: 1,
    });

    const box = new Mesh(geometry1, material);
    box.layers.set(1);

    box.morphTargetInfluences[0] = 0;

    let dest = 1;

    addAnimation(() => {
      if (box.morphTargetInfluences[0] < 0 || box.morphTargetInfluences[0] > 1) {
        dest *= -1;
      }

      box.morphTargetInfluences[0] += 0.01 * dest;
      box.rotateX(0.01);
      box.rotateY(0.01);
    })

    const scene = getScene();
    scene.add(box);

    render();
  }, [render, getScene, addAnimation])
}