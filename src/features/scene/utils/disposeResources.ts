import { isTexture } from "../../../typeGuards";
import { Material, Mesh, Object3D } from "three";

const disposeMaterial = (material: Material) => {
  material.dispose();

  // dispose textures
  Object.values(material)
    .filter(isTexture)
    .forEach(texture => texture.dispose());
}

export default async function disposeResources(object: Object3D) {
  object.traverse(object => {
    if (!(object instanceof Mesh)) return

    object.geometry.dispose();

    if (object.material.isMaterial) {
      disposeMaterial(object.material);
    } else {
      // an array of materials
      for (const material of object.material) disposeMaterial(material)
    }
  })
}