import { PerspectiveCamera, Renderer, Scene } from "three";
import { UnrealBloomPass } from "three/examples/jsm/postprocessing/UnrealBloomPass";

export interface ThreeManager {
  resize(): void,
  render(): void,
  getCamera(): PerspectiveCamera,
  getScene(): Scene,
  getRenderer(): Renderer,
  getBloomPass(): UnrealBloomPass,
  addAnimation(fn: () => void): void,
  removeAnimation(fn: () => void): void
}