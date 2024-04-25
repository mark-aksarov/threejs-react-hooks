import { PerspectiveCamera, Renderer, Scene } from "three";

export interface ThreeManager {
  resize(): void,
  render(): void,
  getCamera(): PerspectiveCamera,
  getScene(): Scene,
  getRenderer(): Renderer,
  addAnimation(fn: () => void): void,
  removeAnimation(fn: () => void): void
}