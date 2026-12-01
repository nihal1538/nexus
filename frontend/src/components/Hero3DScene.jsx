import { useEffect, useRef } from "react";
import * as THREE from "three";

const EARTH_TEX = "https://unpkg.com/three-globe/example/img/earth-day.jpg";

function latLngToVec3(lat, lng, radius) {
  const phi = (90 - lat) * (Math.PI / 180);
  const theta = (lng + 180) * (Math.PI / 180);
  return new THREE.Vector3(
    -radius * Math.sin(phi) * Math.cos(theta),
    radius * Math.cos(phi),
    radius * Math.sin(phi) * Math.sin(theta)
  );
}

/**
 * Ultra-lightweight vintage parchment 3D globe (inspired by the Velvet Muse globe).
 * Capped at 1.5 DPR, 32-segment geometry, high-sensitivity drag & hover tilt, zero lag.
 */
export default function Hero3DScene() {
  const mountRef = useRef(null);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const width = container.clientWidth || 240;
    const height = container.clientHeight || 220;

    const scene = new THREE.Scene();

    const camera = new THREE.PerspectiveCamera(38, width / height, 0.1, 50);
    camera.position.set(0, 0.25, 4.35);
    camera.lookAt(0, 0, 0);

    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
      powerPreference: "high-performance",
    });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
    renderer.setSize(width, height);
    container.appendChild(renderer.domElement);

    const ambientLight = new THREE.AmbientLight(0xfff5e6, 1.35);
    scene.add(ambientLight);

    const sunLight = new THREE.DirectionalLight(0xfff0d6, 1.65);
    sunLight.position.set(4, 3.5, 4.5);
    scene.add(sunLight);

    const rimLight = new THREE.DirectionalLight(0xc8d8e6, 0.75);
    rimLight.position.set(-4, -2, -3);
    scene.add(rimLight);

    const rootGroup = new THREE.Group();
    scene.add(rootGroup);

    const R = 1.18;

    const loader = new THREE.TextureLoader();
    loader.setCrossOrigin("anonymous");
    const earthMap = loader.load(EARTH_TEX);
    earthMap.colorSpace = THREE.SRGBColorSpace;

    // Lightweight 32x32 sphere tinted in warm vintage parchment/sepia
    const earthGeo = new THREE.SphereGeometry(R, 32, 32);
    const earthMat = new THREE.MeshStandardMaterial({
      map: earthMap,
      color: 0xf4e8d6,
      roughness: 0.72,
      metalness: 0.06,
    });
    const earth = new THREE.Mesh(earthGeo, earthMat);
    rootGroup.add(earth);

    // Vintage brass meridian ring
    const ringGeo = new THREE.TorusGeometry(R * 1.17, 0.018, 12, 64);
    const ringMat = new THREE.MeshStandardMaterial({
      color: 0x8c735b,
      roughness: 0.35,
      metalness: 0.65,
    });
    const meridianRing = new THREE.Mesh(ringGeo, ringMat);
    meridianRing.rotation.set(Math.PI * 0.15, 0.35, 0.15);
    rootGroup.add(meridianRing);

    // Subtle destination pins & curved flight arcs
    const hubs = [
      { lat: 28.6139, lng: 77.209, color: 0x382b1e },
      { lat: -8.4095, lng: 115.1889, color: 0x8c735b },
      { lat: 40.6333, lng: 14.6029, color: 0x4a6b82 },
      { lat: 35.0116, lng: 135.7681, color: 0x8c735b },
    ];

    const pinGeo = new THREE.SphereGeometry(0.036, 10, 10);
    const extraGeos = [];
    const extraMats = [];
    const flyers = [];

    const originVec = latLngToVec3(hubs[0].lat, hubs[0].lng, R * 1.01);

    hubs.forEach((hub, idx) => {
      const pos = latLngToVec3(hub.lat, hub.lng, R * 1.015);
      const pMat = new THREE.MeshBasicMaterial({ color: hub.color });
      extraMats.push(pMat);
      const pin = new THREE.Mesh(pinGeo, pMat);
      pin.position.copy(pos);
      earth.add(pin);

      if (idx > 0) {
        const mid = originVec.clone().add(pos).multiplyScalar(0.5);
        const dist = originVec.distanceTo(pos);
        mid.normalize().multiplyScalar(R + 0.18 + dist * 0.22);

        const curve = new THREE.QuadraticBezierCurve3(originVec, mid, pos);
        const arcGeo = new THREE.BufferGeometry().setFromPoints(curve.getPoints(30));
        const arcMat = new THREE.LineBasicMaterial({
          color: 0x594838,
          transparent: true,
          opacity: 0.72,
        });
        extraGeos.push(arcGeo);
        extraMats.push(arcMat);
        earth.add(new THREE.Line(arcGeo, arcMat));

        const fMat = new THREE.MeshBasicMaterial({ color: 0xfaf6f0 });
        extraMats.push(fMat);
        const flyer = new THREE.Mesh(pinGeo, fMat);
        flyer.scale.setScalar(0.7);
        flyer.userData = { curve, offset: idx * 0.28 };
        earth.add(flyer);
        flyers.push(flyer);
      }
    });

    earth.rotation.y = -2.6;
    earth.rotation.x = 0.25;

    // High-sensitivity drag + hover interaction
    let isDragging = false;
    let lastX = 0;
    let lastY = 0;
    let velX = 0;
    let velY = 0;
    let hoverX = 0;
    let hoverY = 0;

    const onPointerDown = (e) => {
      isDragging = true;
      lastX = e.clientX;
      lastY = e.clientY;
      container.setPointerCapture?.(e.pointerId);
    };

    const onPointerMove = (e) => {
      const rect = container.getBoundingClientRect();
      const nx = (e.clientX - rect.left) / rect.width - 0.5;
      const ny = (e.clientY - rect.top) / rect.height - 0.5;
      hoverY = nx * 1.4;
      hoverX = ny * 0.9;

      if (isDragging) {
        const dx = e.clientX - lastX;
        const dy = e.clientY - lastY;
        velY = dx * 0.016;
        velX = dy * 0.013;
        earth.rotation.y += velY;
        earth.rotation.x = Math.max(-1.1, Math.min(1.1, earth.rotation.x + velX));
        lastX = e.clientX;
        lastY = e.clientY;
      }
    };

    const onPointerUp = (e) => {
      isDragging = false;
      container.releasePointerCapture?.(e.pointerId);
    };

    const onPointerLeave = () => {
      isDragging = false;
      hoverX = 0;
      hoverY = 0;
    };

    container.addEventListener("pointerdown", onPointerDown);
    container.addEventListener("pointermove", onPointerMove);
    container.addEventListener("pointerup", onPointerUp);
    container.addEventListener("pointerleave", onPointerLeave);

    const onResize = () => {
      if (!container) return;
      const w = container.clientWidth || 240;
      const h = container.clientHeight || 220;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener("resize", onResize);

    const clock = new THREE.Clock();
    let frameId = 0;

    const animate = () => {
      frameId = requestAnimationFrame(animate);
      const t = clock.getElapsedTime();

      if (!isDragging) {
        earth.rotation.y += 0.004 + velY;
        earth.rotation.x = Math.max(-1.1, Math.min(1.1, earth.rotation.x + velX));
        velX *= 0.92;
        velY *= 0.92;
      }

      rootGroup.rotation.y += (hoverY - rootGroup.rotation.y) * 0.14;
      rootGroup.rotation.x += (hoverX - rootGroup.rotation.x) * 0.14;
      meridianRing.rotation.y = t * 0.12;

      flyers.forEach((f) => {
        const progress = (t * 0.32 + f.userData.offset) % 1;
        f.position.copy(f.userData.curve.getPointAt(progress));
      });

      renderer.render(scene, camera);
    };
    animate();

    return () => {
      cancelAnimationFrame(frameId);
      window.removeEventListener("resize", onResize);
      container.removeEventListener("pointerdown", onPointerDown);
      container.removeEventListener("pointermove", onPointerMove);
      container.removeEventListener("pointerup", onPointerUp);
      container.removeEventListener("pointerleave", onPointerLeave);

      earthGeo.dispose();
      earthMat.dispose();
      earthMap.dispose();
      ringGeo.dispose();
      ringMat.dispose();
      pinGeo.dispose();
      extraGeos.forEach((g) => g.dispose());
      extraMats.forEach((m) => m.dispose());
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div
      ref={mountRef}
      className="w-full h-[210px] sm:h-[230px] cursor-grab active:cursor-grabbing select-none touch-none [filter:sepia(0.32)_contrast(0.96)]"
      aria-label="Interactive 3D vintage travel globe"
    />
  );
}
