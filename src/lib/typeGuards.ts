import { Texture } from "three";

export const isTexture = (object: unknown): object is Texture => {
  return object && typeof object === 'object' && 'minFilter' in object;
};