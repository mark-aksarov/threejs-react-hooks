import { Camera, Object3D } from "three"

export interface SceneManager {
  resize(): void,
  render(): void,
  getCamera(): Camera,
  getObjectByKey(key: string): Object3D,
  getObjects(): Object3D[],
  addObject(key: string, object: Object3D): void,
  removeObject(key: string): void
}