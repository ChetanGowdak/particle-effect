import "./style.css"

import * as THREE from 'three';

import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';

const scene = new THREE.Scene()

const textureLoader = new THREE.TextureLoader()
const particle =textureLoader.load("large-white-snowflakes-black-background-abstract-background-winter-christmas-holidays-minimalism_483632-361.jpg")

const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
camera.position.set(0, 0, 5);

const renderer = new THREE.WebGLRenderer({canvas,alpha:true});
renderer.setSize(window.innerWidth, window.innerHeight);
document.body.appendChild(renderer.domElement);

const controls = new OrbitControls(camera, renderer.domElement);
controls.enableDamping = true;
controls.dampingFactor = 0.05;
controls.enablepan=true;
controls.panSpeed=0.5;
controls.enableZoom=true;
controls.zoomSpeed=0.5;
controls.enableRotate=false;
controls.rotateSpeed=0.5;
controls.autoRotate=true

const geometry = new THREE.BufferGeometry();
const vertices=10000
const positionArray = new Float32Array(vertices*3)
for(let i=0;i<vertices;i++){
  positionArray[i]=(Math.random() -0.5)*15
}
geometry.setAttribute("position",new THREE.BufferAttribute(positionArray,3))
const material = new THREE.PointsMaterial({ map: particle });
const points = new THREE.Points(geometry, material);
geometry.scale(2,2,2)
material.alphaMap = particle
material.transparent=true
material.depthTest=false
scene.add(points);


const light = new THREE.SpotLight(0xffffff, 100);
light.position.set(5, 5, 5);
scene.add(light);

function animate() {
    requestAnimationFrame(animate);
    
    
    controls.update();

    renderer.render(scene, camera);
}

animate();

window.addEventListener('resize', () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
});