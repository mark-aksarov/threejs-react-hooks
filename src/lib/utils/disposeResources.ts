import { Material, Mesh, Object3D, Texture } from "three";

/**
 * A function that helps clean up texture resources
 * 
 * @param texture - texture to be destroyed
 */
export async function disposeTexture(texture: Texture) {
  texture.dispose();
}

/**
 * A function that helps clean up texture resources
 * 
 * @param material - material to be destroyed
 */
export async function disposeMaterial(material: Material) {
  material.dispose();
}

/**
 * A function that helps clean up object resources
 * 
 * @param object - object to be destroyed
 */
export async function disposeObject(object: Object3D) {
  object.traverse(object => {
    if (!(object instanceof Mesh)) return;
    object.geometry.dispose();
  })
}