import { Color, Object3D, PCFSoftShadowMap, PerspectiveCamera, ReinhardToneMapping, Scene, WebGLRenderer } from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls';

const createScene = (canvas) => {
  let isRendering = false;
  const objects = {};

  const scene = new Scene();
  scene.background = new Color("#ffffff");

  const renderer = new WebGLRenderer({ canvas, antialias: true, alpha: true });
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = PCFSoftShadowMap;
  renderer.physicallyCorrectLights = true;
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

  const getObjectByKey = (key) => objects[key];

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

    setTimeout(() => {
      renderer.render(scene, camera);
      isRendering = false;
    }, 15);
  };

  const addObject = (key, object, parentKey) => {
    if (!key) {
      throw new Error("key property must be defined");
    }

    if (!(object instanceof Object3D)) {
      throw new Error("object must be instance of Object3D");
    }

    if (objects[key]) {
      throw new Error(`object with ${key} key already exists`);
    }

    object.userData.key = key;
    objects[key] = object;

    if (parentKey) {
      object.userData.parentKey = parentKey;
      const parent = objects[parentKey];
      parent.add(object);
    }
    else {
      scene.add(object);
    }
  }

  const removeObject = (key) => {
    const object = objects[key];

    if (!object) {
      return;
    }

    delete objects[key];
    if (object.userData.parentKey) {
      const parent = objects[object.userData.parentKey];

      if (parent) {
        parent.remove(object);
      }
    }
    else {
      scene.remove(object);
    }

    object.traverse(child => {
      if (child.isMesh) {
        child.geometry.dispose();
        if (child.material instanceof Array) {
          child.material.forEach(m => m.dispose());
        }
        else {
          child.material.dispose();
        }
      }
    });
    renderer.renderLists.dispose();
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

export default createScene;