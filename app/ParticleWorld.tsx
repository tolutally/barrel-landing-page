"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";

const vertexShader = `
  uniform float uTime;
  uniform float uDistortion;
  uniform float uSize;
  uniform vec2 uMouse;
  varying float vNoise;

  vec3 mod289(vec3 x) { return x - floor(x * (1.0 / 289.0)) * 289.0; }
  vec4 mod289(vec4 x) { return x - floor(x * (1.0 / 289.0)) * 289.0; }
  vec4 permute(vec4 x) { return mod289(((x * 34.0) + 1.0) * x); }
  vec4 taylorInvSqrt(vec4 r) { return 1.79284291400159 - 0.85373472095314 * r; }

  float snoise(vec3 v) {
    const vec2 C = vec2(1.0 / 6.0, 1.0 / 3.0);
    const vec4 D = vec4(0.0, 0.5, 1.0, 2.0);
    vec3 i = floor(v + dot(v, C.yyy));
    vec3 x0 = v - i + dot(i, C.xxx);
    vec3 g = step(x0.yzx, x0.xyz);
    vec3 l = 1.0 - g;
    vec3 i1 = min(g.xyz, l.zxy);
    vec3 i2 = max(g.xyz, l.zxy);
    vec3 x1 = x0 - i1 + C.xxx;
    vec3 x2 = x0 - i2 + 2.0 * C.xxx;
    vec3 x3 = x0 - 1.0 + 3.0 * C.xxx;
    i = mod289(i);
    vec4 p = permute(permute(permute(
      i.z + vec4(0.0, i1.z, i2.z, 1.0)
    ) + i.y + vec4(0.0, i1.y, i2.y, 1.0))
      + i.x + vec4(0.0, i1.x, i2.x, 1.0));
    float n_ = 1.0 / 7.0;
    vec3 ns = n_ * D.wyz - D.xzx;
    vec4 j = p - 49.0 * floor(p * ns.z * ns.z);
    vec4 x_ = floor(j * ns.z);
    vec4 y_ = floor(j - 7.0 * x_);
    vec4 x = x_ * ns.x + ns.yyyy;
    vec4 y = y_ * ns.x + ns.yyyy;
    vec4 h = 1.0 - abs(x) - abs(y);
    vec4 b0 = vec4(x.xy, y.xy);
    vec4 b1 = vec4(x.zw, y.zw);
    vec4 s0 = floor(b0) * 2.0 + 1.0;
    vec4 s1 = floor(b1) * 2.0 + 1.0;
    vec4 sh = -step(h, vec4(0.0));
    vec4 a0 = b0.xzyw + s0.xzyw * sh.xxyy;
    vec4 a1 = b1.xzyw + s1.xzyw * sh.zzww;
    vec3 p0 = vec3(a0.xy, h.x);
    vec3 p1 = vec3(a0.zw, h.y);
    vec3 p2 = vec3(a1.xy, h.z);
    vec3 p3 = vec3(a1.zw, h.w);
    vec4 norm = taylorInvSqrt(vec4(
      dot(p0, p0), dot(p1, p1), dot(p2, p2), dot(p3, p3)
    ));
    p0 *= norm.x;
    p1 *= norm.y;
    p2 *= norm.z;
    p3 *= norm.w;
    vec4 m = max(0.6 - vec4(
      dot(x0, x0), dot(x1, x1), dot(x2, x2), dot(x3, x3)
    ), 0.0);
    m *= m;
    return 42.0 * dot(m * m, vec4(
      dot(p0, x0), dot(p1, x1), dot(p2, x2), dot(p3, x3)
    ));
  }

  void main() {
    vec3 pos = position;
    float noise = snoise(vec3(
      pos.x * 0.8 + uTime * 0.2,
      pos.y * 0.8,
      pos.z * 0.8
    ));
    vNoise = noise;
    vec3 newPosition = pos + normalize(pos) * noise * uDistortion;
    float interaction = smoothstep(5.0, 0.0, distance(uMouse * 10.0, newPosition.xy));
    newPosition += normalize(pos) * interaction * 0.8;
    vec4 modelViewPosition = modelViewMatrix * vec4(newPosition, 1.0);
    gl_Position = projectionMatrix * modelViewPosition;
    gl_PointSize = uSize * (20.0 / -modelViewPosition.z) * (1.0 + noise * 0.2);
  }
`;

const fragmentShader = `
  uniform vec3 uColor;
  uniform float uOpacity;
  varying float vNoise;

  void main() {
    vec2 center = gl_PointCoord - vec2(0.5);
    float distanceFromCenter = length(center);
    if (distanceFromCenter > 0.5) discard;
    float alpha = smoothstep(0.5, 0.1, distanceFromCenter) * uOpacity;
    vec3 darkColor = uColor * 0.3;
    vec3 lightColor = uColor * 2.5;
    vec3 finalColor = mix(darkColor, lightColor, vNoise * 0.6 + 0.4);
    gl_FragColor = vec4(finalColor, alpha);
  }
`;

export function ParticleWorld() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(50, 1, 0.1, 100);
    camera.position.set(0, 0, 18);

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setClearColor(0x000000, 0);
    container.appendChild(renderer.domElement);

    const systemsGroup = new THREE.Group();
    const orbitGroup = new THREE.Group();
    systemsGroup.add(orbitGroup);
    scene.add(systemsGroup);

    const geometry = new THREE.IcosahedronGeometry(4, 35);
    const uniforms = {
      uTime: { value: 0 },
      uDistortion: { value: 0.6 },
      uSize: { value: 1.8 },
      uColor: { value: new THREE.Color("#ffffff") },
      uOpacity: { value: 0.8 },
      uMouse: { value: new THREE.Vector2(0, 0) },
    };
    const particleMaterial = new THREE.ShaderMaterial({
      vertexShader,
      fragmentShader,
      uniforms,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });
    const particles = new THREE.Points(geometry, particleMaterial);
    systemsGroup.add(particles);

    const orbitMaterials: THREE.LineBasicMaterial[] = [];
    const orbitGeometries: THREE.BufferGeometry[] = [];
    const createOrbit = (radius: number, x: number, y: number) => {
      const points = new THREE.EllipseCurve(0, 0, radius, radius).getPoints(128);
      const orbitGeometry = new THREE.BufferGeometry().setFromPoints(points);
      const orbitMaterial = new THREE.LineBasicMaterial({
        color: 0x3f3f46,
        transparent: true,
        opacity: 0.5,
      });
      const orbit = new THREE.Line(orbitGeometry, orbitMaterial);
      orbit.rotation.set(x, y, 0);
      orbitGroup.add(orbit);
      orbitMaterials.push(orbitMaterial);
      orbitGeometries.push(orbitGeometry);
      return orbit;
    };
    const orbits = [
      createOrbit(5.5, Math.PI / 2, 0),
      createOrbit(5.2, Math.PI / 3, Math.PI / 6),
      createOrbit(6, Math.PI / 1.8, Math.PI / 4),
    ];

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let time = 0;
    let mouseX = 0;
    let mouseY = 0;
    let frame = 0;
    let visible = !document.hidden;

    const adjustLayout = () => {
      const compact = container.clientWidth < 820;
      systemsGroup.position.set(0, compact ? 0 : 0.8, compact ? -5 : 0);
      systemsGroup.scale.setScalar(compact ? 1.92 : 1.25);
    };
    const resize = () => {
      const width = Math.max(1, container.clientWidth);
      const height = Math.max(1, container.clientHeight);
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
      renderer.setSize(width, height, false);
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
      adjustLayout();
    };
    const move = (event: PointerEvent) => {
      const bounds = container.getBoundingClientRect();
      mouseX = ((event.clientX - bounds.left) / bounds.width) * 2 - 1;
      mouseY = -(((event.clientY - bounds.top) / bounds.height) * 2 - 1);
    };
    const render = () => {
      if (!visible) return;
      if (!reducedMotion) time += 0.015;
      systemsGroup.rotation.y = time * 0.08;
      systemsGroup.rotation.z = Math.sin(time * 0.1) * 0.05;
      orbitGroup.rotation.x = Math.sin(time * 0.05) * 0.2;
      orbits.forEach((orbit, index) => {
        if (!reducedMotion) orbit.rotation.z += 0.003 * (index + 1);
      });
      uniforms.uMouse.value.x += (mouseX - uniforms.uMouse.value.x) * 0.05;
      uniforms.uMouse.value.y += (mouseY - uniforms.uMouse.value.y) * 0.05;
      camera.position.x += (mouseX * 0.5 - camera.position.x) * 0.05;
      camera.position.y += (mouseY * 0.5 - camera.position.y) * 0.05;
      camera.lookAt(0, 0, 0);
      uniforms.uTime.value = time;
      renderer.render(scene, camera);
      if (!reducedMotion) frame = requestAnimationFrame(render);
    };
    const onVisibilityChange = () => {
      visible = !document.hidden;
      cancelAnimationFrame(frame);
      if (visible) render();
    };

    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(container);
    container.addEventListener("pointermove", move, { passive: true });
    document.addEventListener("visibilitychange", onVisibilityChange);
    resize();
    render();

    return () => {
      cancelAnimationFrame(frame);
      resizeObserver.disconnect();
      container.removeEventListener("pointermove", move);
      document.removeEventListener("visibilitychange", onVisibilityChange);
      geometry.dispose();
      particleMaterial.dispose();
      orbitGeometries.forEach((item) => item.dispose());
      orbitMaterials.forEach((item) => item.dispose());
      renderer.dispose();
      renderer.domElement.remove();
    };
  }, []);

  return (
    <div className="particle-world" ref={containerRef} aria-hidden="true">
      <div className="particle-world-grid" />
      <div className="particle-world-glow" />
    </div>
  );
}
