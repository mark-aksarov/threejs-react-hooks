import { Color, Object3D, PCFSoftShadowMap, PerspectiveCamera, ReinhardToneMapping, Scene, WebGLRenderer } from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls';
import disposeResources from './disposeResources';
import { SceneManager } from 'src/types';

const createSceneManager = (canvas: HTMLCanvasElement): SceneManager => {
  let isRendering = false;
  const objects: { [key: string]: Object3D; } = {};

  const scene = new Scene();
  scene.background = new Color("#ffffff");

  const renderer = new WebGLRenderer({ canvas, antialias: true, alpha: true });
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = PCFSoftShadowMap;
  renderer.toneMapping = ReinhardToneMapping;
  renderer.toneMappingExposure = 1.5;

  let fieldOfView = 60;

  if (window.innerHeight > window.innerWidth) {
    fieldOfView = 80;
  }

  const camera = new PerspectiveCamera(fieldOfView, canvas.clientWidth / canvas.clientHeight, 0.1, 10);
  camera.position.x = 1;
  camera.position.y = 1;
  camera.position.z = 0;

  const controls = new OrbitControls(camera, renderer.domElement);
  controls.target.set(0, 0, -3);
  controls.update();
  controls.addEventListener('change', () => renderer.render(scene, camera));

  const getObjectByKey = (key: string) => objects[key];

  const getObjects = () => Object.values(objects);

  const getCamera = () => camera;

  const resize = () => {
    const width = canvas.clientWidth;
    const height = canvas.clientHeight;
    const needResize = canvas.width !== width || canvas.height !== height;

    if (needResize) {
      renderer.setSize(width, height, false);
      camera.aspect = canvas.clientWidth / canvas.clientHeight;
      camera.updateProjectionMatrix();
    }

    renderer.render(scene, camera);
  };

  const render = () => {
    if (isRendering) return;

    isRendering = true;

    requestAnimationFrame(() => {
      renderer.render(scene, camera);
      isRendering = false;
    });
  };

  const addObject = (key: string, object: Object3D) => {
    if (!key) {
      throw new Error("key property must be defined");
    }

    if (objects[key]) {
      throw new Error(`object with ${key} key already exists`);
    }

    objects[key] = object;
    scene.add(object);
  }

  const removeObject = (key: string) => {
    const object = objects[key];

    if (!object) {
      return;
    }

    delete objects[key];
    scene.remove(object);
    disposeResources(object);
  }

  return {
    resize,
    render,
    getCamera,
    getObjectByKey,
    getObjects,
    addObject,
    removeObject
  }
}

export default createSceneManager;