import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { EASE_EDITORIAL } from './MotionPrimitives';

const WHATSAPP_NUMBER = '919750696000';

const FINISHES = [
  {
    id: 'Teak',
    label: 'Teak',
    base: '#A46A39',
    grain: '#7E4A21',
    highlight: '#BC834E',
    roughness: 0.56,
  },
  {
    id: 'Walnut',
    label: 'Walnut',
    base: '#6C4931',
    grain: '#4C301E',
    highlight: '#845D41',
    roughness: 0.54,
  },
  {
    id: 'Wenge',
    label: 'Wenge',
    base: '#36261E',
    grain: '#211611',
    highlight: '#4B362B',
    roughness: 0.5,
  },
  {
    id: 'Maroon',
    label: 'Maroon',
    base: '#6E262B',
    grain: '#4E171B',
    highlight: '#86373D',
    roughness: 0.45,
  },
  {
    id: 'Ivory',
    label: 'Ivory',
    base: '#E7DFCE',
    grain: '#D6CCB7',
    highlight: '#F3EDE0',
    roughness: 0.48,
  },
  {
    id: 'Slate',
    label: 'Slate',
    base: '#5C6670',
    grain: '#464F58',
    highlight: '#707B86',
    roughness: 0.46,
  },
];

const DOOR_OPTIONS = [2, 3, 4, 5];

function createWoodTexture(finish) {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 512;
  const ctx = canvas.getContext('2d');

  ctx.fillStyle = finish.base;
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  // Subtle vertical wood-grain streaks
  for (let i = 0; i < 140; i += 1) {
    const x = (i * 37) % canvas.width;
    const width = 1 + (i % 3);
    ctx.fillStyle = i % 3 === 0 ? finish.highlight : finish.grain;
    ctx.globalAlpha = i % 3 === 0 ? 0.14 : 0.22;
    ctx.fillRect(x, 0, width, canvas.height);
  }

  // Fine organic grain waves
  ctx.globalAlpha = 0.16;
  ctx.strokeStyle = finish.grain;
  for (let x = 6; x < canvas.width; x += 12) {
    ctx.lineWidth = 0.8 + ((x * 7) % 10) * 0.12;
    ctx.beginPath();
    for (let y = 0; y <= canvas.height; y += 16) {
      const offset = Math.sin((y / canvas.height) * Math.PI * 3 + x * 0.15) * 2.2;
      if (y === 0) ctx.moveTo(x + offset, y);
      else ctx.lineTo(x + offset, y);
    }
    ctx.stroke();
  }

  ctx.globalAlpha = 1;
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.wrapS = THREE.RepeatWrapping;
  texture.wrapT = THREE.RepeatWrapping;
  texture.needsUpdate = true;
  return texture;
}

export default function WardrobeConfigurator() {
  const [selectedFinish, setSelectedFinish] = useState('Slate');
  const [doorCount, setDoorCount] = useState(4);
  const [withLoft, setWithLoft] = useState(true);

  const mountRef = useRef(null);
  const sceneStateRef = useRef({
    scene: null,
    wardrobeGroup: null,
    doorPivots: [],
    textures: {},
    doorMaterial: null,
  });

  // Initialize Three.js scene once
  useEffect(() => {
    const container = mountRef.current;
    if (!container) return undefined;

    const width = container.clientWidth || 500;
    const height = container.clientHeight || 500;

    const scene = new THREE.Scene();
    scene.background = new THREE.Color('#EFEBE4');

    const camera = new THREE.PerspectiveCamera(35, width / height, 0.1, 100);
    camera.position.set(0, 1.32, 5.15);

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: false });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.05;
    container.innerHTML = '';
    container.appendChild(renderer.domElement);

    // Lighting — soft front-left key + ambient + subtle rim
    const hemiLight = new THREE.HemisphereLight('#FFFDF8', '#CBBFA9', 0.85);
    scene.add(hemiLight);

    const keyLight = new THREE.DirectionalLight('#FFF7EA', 1.25);
    keyLight.position.set(-2.8, 4.2, 4.5);
    keyLight.castShadow = true;
    keyLight.shadow.mapSize.width = 1024;
    keyLight.shadow.mapSize.height = 1024;
    keyLight.shadow.camera.near = 0.5;
    keyLight.shadow.camera.far = 15;
    keyLight.shadow.camera.left = -3;
    keyLight.shadow.camera.right = 3;
    keyLight.shadow.camera.top = 3.5;
    keyLight.shadow.camera.bottom = -1;
    keyLight.shadow.bias = -0.0005;
    scene.add(keyLight);

    const fillLight = new THREE.DirectionalLight('#F4EFE6', 0.45);
    fillLight.position.set(3.2, 2.0, 3.0);
    scene.add(fillLight);

    // Minimalist backdrop wall & warm beige floor band (#CBBFA9)
    const floorMat = new THREE.MeshStandardMaterial({
      color: '#CBBFA9',
      roughness: 0.92,
      metalness: 0.0,
    });
    const floor = new THREE.Mesh(new THREE.PlaneGeometry(18, 10), floorMat);
    floor.rotation.x = -Math.PI / 2;
    floor.position.y = 0;
    floor.receiveShadow = true;
    scene.add(floor);

    const wallMat = new THREE.MeshStandardMaterial({
      color: '#EFEBE4',
      roughness: 0.98,
      metalness: 0.0,
    });
    const backWall = new THREE.Mesh(new THREE.PlaneGeometry(18, 10), wallMat);
    backWall.position.set(0, 4.8, -0.55);
    backWall.receiveShadow = true;
    scene.add(backWall);

    // Subtle skirting line where wall meets floor
    const skirtMat = new THREE.MeshStandardMaterial({
      color: '#DDD5C7',
      roughness: 0.9,
    });
    const skirt = new THREE.Mesh(new THREE.BoxGeometry(18, 0.08, 0.02), skirtMat);
    skirt.position.set(0, 0.04, -0.54);
    scene.add(skirt);

    // OrbitControls — clamped so users subtly inspect depth without going behind wall
    const controls = new OrbitControls(camera, renderer.domElement);
    controls.target.set(0, 1.24, 0);
    controls.enableDamping = true;
    controls.dampingFactor = 0.07;
    controls.enablePan = false;
    controls.enableZoom = false;
    controls.minAzimuthAngle = -0.38;
    controls.maxAzimuthAngle = 0.38;
    controls.minPolarAngle = Math.PI / 2 - 0.14;
    controls.maxPolarAngle = Math.PI / 2 + 0.06;
    controls.update();

    // Pre-generate procedural wood-grain textures for all 6 finishes
    const textures = {};
    FINISHES.forEach((f) => {
      textures[f.id] = createWoodTexture(f);
    });

    const initialFinish = FINISHES.find((f) => f.id === 'Slate') || FINISHES[0];
    const doorMaterial = new THREE.MeshStandardMaterial({
      map: textures[initialFinish.id],
      roughness: initialFinish.roughness,
      metalness: 0.04,
    });

    const wardrobeGroup = new THREE.Group();
    scene.add(wardrobeGroup);

    sceneStateRef.current = {
      scene,
      wardrobeGroup,
      doorPivots: [],
      textures,
      doorMaterial,
    };

    // Click-to-open/close doors via Raycaster
    const raycaster = new THREE.Raycaster();
    const pointer = new THREE.Vector2();
    let pointerDownPos = { x: 0, y: 0 };

    const onPointerDown = (e) => {
      pointerDownPos = { x: e.clientX, y: e.clientY };
    };

    const onPointerUp = (e) => {
      const dist = Math.hypot(e.clientX - pointerDownPos.x, e.clientY - pointerDownPos.y);
      if (dist > 6) return; // Ignore drag
      const rect = renderer.domElement.getBoundingClientRect();
      pointer.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      pointer.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
      raycaster.setFromCamera(pointer, camera);

      const clickable = [];
      sceneStateRef.current.doorPivots.forEach((p) => {
        if (p.mesh) clickable.push(p.mesh);
      });
      const hits = raycaster.intersectObjects(clickable, false);
      if (hits.length > 0) {
        const hitMesh = hits[0].object;
        const entry = sceneStateRef.current.doorPivots.find((p) => p.mesh === hitMesh);
        if (entry) {
          entry.isOpen = !entry.isOpen;
        }
      }
    };

    renderer.domElement.addEventListener('pointerdown', onPointerDown);
    renderer.domElement.addEventListener('pointerup', onPointerUp);

    // Resize observer
    const resizeObserver = new ResizeObserver(() => {
      if (!container) return;
      const w = container.clientWidth || 500;
      const h = container.clientHeight || 500;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    });
    resizeObserver.observe(container);

    // Animation loop
    let rafId;
    const animate = () => {
      rafId = requestAnimationFrame(animate);
      controls.update();

      // Smoothly ease wardrobe scale/pop when switching doors or loft
      const wg = sceneStateRef.current.wardrobeGroup;
      if (wg) {
        wg.scale.x += (1 - wg.scale.x) * 0.14;
        wg.scale.y += (1 - wg.scale.y) * 0.14;
        wg.scale.z += (1 - wg.scale.z) * 0.14;
      }

      // Smoothly pivot doors open/closed
      sceneStateRef.current.doorPivots.forEach((entry) => {
        const targetAngle = entry.isOpen ? entry.openAngle : 0;
        entry.pivot.rotation.y += (targetAngle - entry.pivot.rotation.y) * 0.12;
      });

      renderer.render(scene, camera);
    };
    animate();

    return () => {
      cancelAnimationFrame(rafId);
      resizeObserver.disconnect();
      renderer.domElement.removeEventListener('pointerdown', onPointerDown);
      renderer.domElement.removeEventListener('pointerup', onPointerUp);
      controls.dispose();
      Object.values(textures).forEach((t) => t.dispose());
      doorMaterial.dispose();
      renderer.dispose();
    };
  }, []);

  // Update finish material texture smoothly without rebuilding geometry
  useEffect(() => {
    const { textures, doorMaterial } = sceneStateRef.current;
    if (!doorMaterial || !textures[selectedFinish]) return;
    const finishObj = FINISHES.find((f) => f.id === selectedFinish) || FINISHES[0];
    doorMaterial.map = textures[selectedFinish];
    doorMaterial.roughness = finishObj.roughness;
    doorMaterial.needsUpdate = true;
  }, [selectedFinish]);

  // Rebuild wardrobe geometry when doorCount or withLoft changes
  useEffect(() => {
    const { wardrobeGroup, doorMaterial } = sceneStateRef.current;
    if (!wardrobeGroup || !doorMaterial) return;

    while (wardrobeGroup.children.length > 0) {
      wardrobeGroup.remove(wardrobeGroup.children[0]);
    }
    const doorPivots = [];

    const carcassMat = new THREE.MeshStandardMaterial({
      color: '#1F1916',
      roughness: 0.78,
      metalness: 0.05,
    });
    const interiorMat = new THREE.MeshStandardMaterial({
      color: '#342923',
      roughness: 0.85,
    });
    const handleMat = new THREE.MeshStandardMaterial({
      color: '#D8DCE0',
      roughness: 0.24,
      metalness: 0.88,
    });

    const totalWidth = doorCount === 2 ? 1.48 : doorCount === 3 ? 1.96 : doorCount === 4 ? 2.38 : 2.66;
    const depth = 0.56;
    const plinthH = 0.07;
    const mainH = 1.92;
    const loftH = withLoft ? 0.52 : 0;
    const railH = withLoft ? 0.032 : 0;
    const frameT = 0.036;
    const totalH = plinthH + mainH + railH + loftH + frameT;

    // Outer carcass box (back, sides, top, plinth)
    const backPanel = new THREE.Mesh(
      new THREE.BoxGeometry(totalWidth, totalH - plinthH, 0.03),
      interiorMat,
    );
    backPanel.position.set(0, plinthH + (totalH - plinthH) / 2, -depth / 2 + 0.015);
    backPanel.castShadow = true;
    backPanel.receiveShadow = true;
    wardrobeGroup.add(backPanel);

    const plinth = new THREE.Mesh(
      new THREE.BoxGeometry(totalWidth - 0.02, plinthH, depth - 0.04),
      carcassMat,
    );
    plinth.position.set(0, plinthH / 2, -0.01);
    plinth.castShadow = true;
    plinth.receiveShadow = true;
    wardrobeGroup.add(plinth);

    const leftSide = new THREE.Mesh(
      new THREE.BoxGeometry(frameT, totalH, depth),
      carcassMat,
    );
    leftSide.position.set(-totalWidth / 2 + frameT / 2, totalH / 2, 0);
    leftSide.castShadow = true;
    leftSide.receiveShadow = true;
    wardrobeGroup.add(leftSide);

    const rightSide = new THREE.Mesh(
      new THREE.BoxGeometry(frameT, totalH, depth),
      carcassMat,
    );
    rightSide.position.set(totalWidth / 2 - frameT / 2, totalH / 2, 0);
    rightSide.castShadow = true;
    rightSide.receiveShadow = true;
    wardrobeGroup.add(rightSide);

    const topCap = new THREE.Mesh(
      new THREE.BoxGeometry(totalWidth, frameT, depth),
      carcassMat,
    );
    topCap.position.set(0, totalH - frameT / 2, 0);
    topCap.castShadow = true;
    topCap.receiveShadow = true;
    wardrobeGroup.add(topCap);

    // Interior shelves & hanging rod (visible when doors swing open)
    const innerW = totalWidth - frameT * 2;
    for (let s = 0; s < 3; s += 1) {
      const shelf = new THREE.Mesh(
        new THREE.BoxGeometry(innerW, 0.022, depth - 0.08),
        interiorMat,
      );
      shelf.position.set(0, plinthH + 0.45 + s * 0.46, -0.02);
      wardrobeGroup.add(shelf);
    }

    // Horizontal rail separating main cabinet & loft
    if (withLoft) {
      const rail = new THREE.Mesh(
        new THREE.BoxGeometry(innerW, railH, depth),
        carcassMat,
      );
      rail.position.set(0, plinthH + mainH + railH / 2, 0);
      rail.castShadow = true;
      wardrobeGroup.add(rail);
    }

    // Door column calculations with thin dividers & thicker center divider for paired doors
    const seamGap = 0.014;
    const centerDividerExtra = doorCount % 2 === 0 ? 0.018 : 0;
    const totalGaps = (doorCount - 1) * seamGap + centerDividerExtra;
    const doorW = (innerW - totalGaps) / doorCount;
    const doorT = 0.024;
    const frontZ = depth / 2 + doorT / 2;

    let cursorX = -innerW / 2;

    for (let i = 0; i < doorCount; i += 1) {
      const isRightHalf = i >= Math.ceil(doorCount / 2);
      // Paired doors hinge on outer edges so handles meet in the middle
      const hingeOnRight =
        doorCount === 2
          ? i === 1
          : doorCount === 4
          ? i === 1 || i === 3
          : isRightHalf;

      const xCenter = cursorX + doorW / 2;

      // Vertical divider strip behind seam
      if (i > 0) {
        const isCenterDivider = doorCount % 2 === 0 && i === doorCount / 2;
        const divW = isCenterDivider ? seamGap + centerDividerExtra : seamGap;
        const divider = new THREE.Mesh(
          new THREE.BoxGeometry(divW, totalH - plinthH - frameT, depth - 0.01),
          carcassMat,
        );
        divider.position.set(cursorX - divW / 2, plinthH + (totalH - plinthH - frameT) / 2, 0);
        wardrobeGroup.add(divider);
      }

      // Helper to build a hinged door + brushed chrome bar handle
      const buildDoor = (yBottom, height, handleLength) => {
        const pivot = new THREE.Group();
        const hingeX = hingeOnRight ? xCenter + doorW / 2 : xCenter - doorW / 2;
        pivot.position.set(hingeX, yBottom + height / 2, frontZ);

        const doorGeo = new THREE.BoxGeometry(doorW - 0.004, height - 0.006, doorT);
        const doorMesh = new THREE.Mesh(doorGeo, doorMaterial);
        doorMesh.position.x = hingeOnRight ? -doorW / 2 : doorW / 2;
        doorMesh.castShadow = true;
        doorMesh.receiveShadow = true;
        pivot.add(doorMesh);

        // Long / short vertical brushed silver bar handle near opening edge
        const handleX = hingeOnRight ? -doorW + 0.055 : doorW - 0.055;
        const handleBar = new THREE.Mesh(
          new THREE.BoxGeometry(0.013, handleLength, 0.014),
          handleMat,
        );
        handleBar.position.set(handleX, 0, doorT / 2 + 0.018);
        handleBar.castShadow = true;
        pivot.add(handleBar);

        // Two small handle standoffs
        [-handleLength * 0.36, handleLength * 0.36].forEach((hy) => {
          const post = new THREE.Mesh(
            new THREE.BoxGeometry(0.01, 0.01, 0.016),
            handleMat,
          );
          post.position.set(handleX, hy, doorT / 2 + 0.008);
          pivot.add(post);
        });

        wardrobeGroup.add(pivot);
        doorPivots.push({
          pivot,
          mesh: doorMesh,
          isOpen: false,
          openAngle: hingeOnRight ? 1.08 : -1.08,
        });
      };

      // Main door
      buildDoor(plinthH, mainH, 0.44);

      // Loft door
      if (withLoft) {
        buildDoor(plinthH + mainH + railH, loftH, 0.16);
      }

      cursorX += doorW + seamGap + (doorCount % 2 === 0 && i === doorCount / 2 - 1 ? centerDividerExtra : 0);
    }

    // Soft contact shadow directly under wardrobe on floor
    const shadowPlane = new THREE.Mesh(
      new THREE.PlaneGeometry(totalWidth + 0.24, depth + 0.24),
      new THREE.MeshBasicMaterial({
        color: '#2A1C16',
        transparent: true,
        opacity: 0.16,
      }),
    );
    shadowPlane.rotation.x = -Math.PI / 2;
    shadowPlane.position.set(0, 0.002, 0.02);
    wardrobeGroup.add(shadowPlane);

    sceneStateRef.current.doorPivots = doorPivots;
    // Trigger smooth scale-in transition when doors/loft change
    wardrobeGroup.scale.set(0.95, 0.96, 0.95);
  }, [doorCount, withLoft]);

  const handleWhatsApp = () => {
    const loftText = withLoft ? 'With loft' : 'Without loft';
    const msg = `Hello! I tried a wardrobe finish on your website:\n• Finish: ${selectedFinish}\n• Doors: ${doorCount}\n• Loft storage: ${loftText}\nPlease share a quote and sample details.`;
    const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`;
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  return (
    <section className="relative w-full overflow-hidden border-y border-[#2C2A27]/10 bg-[#EFE8DA] py-16 md:py-24">
      {/* Vivid Ambient Background Orbs for Glassmorphism Depth */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
        <div className="absolute -top-24 -left-20 h-96 w-96 rounded-full bg-[#14769B]/28 blur-[110px]" />
        <div className="absolute right-0 -bottom-24 h-[28rem] w-[28rem] rounded-full bg-[#0E4F69]/24 blur-[120px]" />
        <div className="absolute top-1/2 left-1/2 h-80 w-80 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#D93829]/14 blur-[120px]" />
      </div>

      <div className="rj-container relative z-10">
        {/* Frosted Translucent Glass Panel */}
        <div className="rounded-3xl border border-white/65 bg-[#F7F2E8]/68 p-5 shadow-[0_28px_80px_rgba(14,79,105,0.14)] backdrop-blur-2xl sm:p-8 lg:p-12">
          <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Left Column: 3D Wardrobe Canvas in #EFEBE4 Frame */}
            <div className="lg:col-span-6">
              <div className="relative aspect-square w-full overflow-hidden rounded-2xl border border-white/70 bg-[#EFEBE4] shadow-[0_20px_50px_rgba(44,42,39,0.12)]">
                <div
                  ref={mountRef}
                  className="h-full w-full cursor-grab active:cursor-grabbing"
                  aria-label="Interactive 3D wardrobe preview — click doors to open or drag to inspect"
                />
                <span className="pointer-events-none absolute bottom-3 left-1/2 -translate-x-1/2 rounded-full border border-white/40 bg-[#F7F2E8]/80 px-3.5 py-1 text-[10px] font-medium tracking-[0.08em] text-[#2C2A27] shadow-sm backdrop-blur-md">
                  Click any door to open • Drag to inspect
                </span>
              </div>
            </div>

            {/* Right Column: Glassmorphic Controls with Primary Cerulean Blue (#14769B) */}
            <div className="space-y-7 lg:col-span-6">
              <div>
                <h2 className="font-serif text-4xl font-medium leading-tight text-[#14769B] md:text-5xl">
                  Try a finish on a wardrobe
                </h2>
                <p className="mt-2.5 text-sm text-[#5C564E] md:text-base">
                  Choose the colour and doors, then send us your pick.
                </p>
              </div>

              {/* Finish Swatches */}
              <div>
                <p className="mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-[#5C564E]">
                  Finish
                </p>
                <div className="grid grid-cols-3 gap-2.5 sm:grid-cols-6">
                  {FINISHES.map((finish) => {
                    const active = selectedFinish === finish.id;
                    return (
                      <motion.button
                        key={finish.id}
                        type="button"
                        whileTap={{ scale: 0.96 }}
                        onClick={() => setSelectedFinish(finish.id)}
                        className={`relative flex flex-col items-center rounded-xl border p-2 transition-all duration-300 backdrop-blur-md ${
                          active
                            ? 'border-[#14769B] bg-[#14769B]/14 shadow-[0_8px_22px_rgba(20,118,155,0.2)] ring-1 ring-[#14769B]'
                            : 'border-white/70 bg-white/45 hover:border-[#14769B]/40 hover:bg-white/70'
                        }`}
                      >
                        <span
                          className="h-9 w-full rounded-lg border border-black/15 shadow-inner transition-transform duration-300"
                          style={{
                            background: `repeating-linear-gradient(90deg, ${finish.base} 0px, ${finish.base} 5px, ${finish.grain} 6px, ${finish.highlight} 7px)`,
                          }}
                        />
                        <span
                          className={`mt-2 text-[11px] font-semibold transition-colors duration-300 ${
                            active ? 'text-[#14769B]' : 'text-[#2C2A27]'
                          }`}
                        >
                          {finish.label}
                        </span>
                      </motion.button>
                    );
                  })}
                </div>
              </div>

              {/* Doors */}
              <div>
                <p className="mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-[#5C564E]">
                  Doors
                </p>
                <div className="grid grid-cols-4 gap-2.5">
                  {DOOR_OPTIONS.map((count) => {
                    const active = doorCount === count;
                    return (
                      <button
                        key={count}
                        type="button"
                        onClick={() => setDoorCount(count)}
                        className={`relative overflow-hidden rounded-xl border py-2.5 text-sm font-semibold transition-colors duration-300 ${
                          active
                            ? 'border-[#14769B] text-[#F7F2E8]'
                            : 'border-white/70 bg-white/45 text-[#2C2A27] backdrop-blur-md hover:border-[#14769B]/40 hover:bg-white/70'
                        }`}
                      >
                        {active && (
                          <motion.span
                            layoutId="wardrobe-door-active"
                            transition={{ duration: 0.32, ease: EASE_EDITORIAL }}
                            className="absolute inset-0 bg-[#14769B] shadow-[0_8px_20px_rgba(20,118,155,0.28)]"
                          />
                        )}
                        <span className="relative z-10">{count}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Loft storage on top */}
              <div>
                <p className="mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-[#5C564E]">
                  Loft storage on top
                </p>
                <div className="grid grid-cols-2 gap-2.5">
                  {[
                    { value: true, label: 'With loft' },
                    { value: false, label: 'Without' },
                  ].map((opt) => {
                    const active = withLoft === opt.value;
                    return (
                      <button
                        key={opt.label}
                        type="button"
                        onClick={() => setWithLoft(opt.value)}
                        className={`relative overflow-hidden rounded-xl border py-2.5 text-sm font-semibold transition-colors duration-300 ${
                          active
                            ? 'border-[#14769B] text-[#F7F2E8]'
                            : 'border-white/70 bg-white/45 text-[#2C2A27] backdrop-blur-md hover:border-[#14769B]/40 hover:bg-white/70'
                        }`}
                      >
                        {active && (
                          <motion.span
                            layoutId="wardrobe-loft-active"
                            transition={{ duration: 0.32, ease: EASE_EDITORIAL }}
                            className="absolute inset-0 bg-[#14769B] shadow-[0_8px_20px_rgba(20,118,155,0.28)]"
                          />
                        )}
                        <span className="relative z-10">{opt.label}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* CTA & Footnote */}
              <div className="pt-1">
                <button
                  type="button"
                  onClick={handleWhatsApp}
                  className="w-full rounded-xl bg-[#14769B] px-6 py-3.5 text-sm font-semibold text-[#F7F2E8] shadow-[0_12px_30px_rgba(20,118,155,0.28)] transition-all duration-300 hover:bg-[#0E4F69] active:scale-[0.99]"
                >
                  Send this on WhatsApp
                </button>
                <p className="mt-3 text-xs text-[#5C564E]">
                  Colours are a guide. See real samples before you decide.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
