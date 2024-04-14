import { Camera, Renderer, Scene } from "three";

export interface ThreeManager {
  resize(): void,
  render(): void,
  getCamera(): Camera,
  getScene(): Scene,
  getRenderer(): Renderer,
  addAnimation(fn: () => void): void
}