"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { ArrowRight, Check, RotateCw } from "lucide-react";
import { formatPrice, whatsappLink } from "@/lib/site";

const GLAZE_PRESETS = [
  { id: "royal-purple", name: "Royal Sweetilo Ganache", color: 0x500870, hex: "#500870", desc: "COTHM Signature Belgian Couverture infused with lavender bloom" },
  { id: "cloud-lavender", name: "Cloud9 Lavender Dream", color: 0x9333ea, hex: "#9333ea", desc: "Velvety French buttercream with natural violet syrup" },
  { id: "noir-chocolate", name: "Belgian Noir Truffle", color: 0x22102e, hex: "#22102e", desc: "70% Dark Callebaut ganache with silk mirror gloss" },
  { id: "rose-raspberry", name: "Rose Quartz Berry", color: 0xdb2777, hex: "#db2777", desc: "Tart raspberry coulis reduction with edible rose petal notes" },
  { id: "gold-honeycomb", name: "Honeycomb Amber Gold", color: 0xd97706, hex: "#d97706", desc: "Raw wild honeycomb caramel and Madagascar vanilla" },
];

const TIERS = [
  { id: "1", label: "1 Tier (1.5 lbs)", desc: "Serves 6–8 people", basePrice: 3200 },
  { id: "2", label: "2 Tiers (3 lbs)", desc: "Celebration • Serves 12–16", basePrice: 5800 },
  { id: "3", label: "3 Tiers (5 lbs)", desc: "Grand Gala • Serves 24+", basePrice: 8900 },
];

// Height and rosette radius of the top surface for each tier count
const TOPS = {
  1: { y: 0.47, radius: 1.75 },
  2: { y: 1.42, radius: 1.18 },
  3: { y: 2.2, radius: 0.66 },
};

function buildScene(THREE, container, objectsRef, setIsRotating) {
  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
      powerPreference: "high-performance",
    });
  } catch (e) {
    console.warn("WebGL not available for 3D Studio", e);
    return undefined;
  }

  const width = container.clientWidth || 500;
  const height = container.clientHeight || 500;

  renderer.setSize(width, height);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.2;
  container.appendChild(renderer.domElement);

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 100);
  camera.position.set(0, 1.4, 7.9);
  camera.lookAt(0, 0, 0);

  // Warm Bakery Lighting Setup
  const ambientLight = new THREE.AmbientLight(0xfff7ed, 1.5);
  scene.add(ambientLight);

  const keyLight = new THREE.DirectionalLight(0xffffff, 2.4);
  keyLight.position.set(6, 9, 6);
  keyLight.castShadow = true;
  keyLight.shadow.mapSize.set(1024, 1024);
  scene.add(keyLight);

  const rimLight = new THREE.DirectionalLight(0xb98ad6, 1.6);
  rimLight.position.set(-6, 4, -4);
  scene.add(rimLight);

  const fillLight = new THREE.DirectionalLight(0xfff1e6, 1.2);
  fillLight.position.set(0, -4, 4);
  scene.add(fillLight);

  // ── MASTER CAKE GROUP ──
  const cakeGroup = new THREE.Group();
  cakeGroup.position.set(0, -0.5, 0);
  scene.add(cakeGroup);
  objectsRef.current.cakeGroup = cakeGroup;

  // Stand
  const standMat = new THREE.MeshStandardMaterial({
    color: 0xf4ece8,
    metalness: 0.05,
    roughness: 0.4,
  });
  const stand = new THREE.Mesh(
    new THREE.CylinderGeometry(2.5, 2.3, 0.2, 48),
    standMat
  );
  stand.position.y = -0.75;
  stand.receiveShadow = true;
  cakeGroup.add(stand);

  // Shared Glaze Material
  const glazeMat = new THREE.MeshPhysicalMaterial({
    color: GLAZE_PRESETS[0].color,
    roughness: 0.18,
    metalness: 0.08,
    clearcoat: 0.95,
    clearcoatRoughness: 0.1,
  });

  // Tier 1 (Base Tier)
  const tier1 = new THREE.Mesh(
    new THREE.CylinderGeometry(2.0, 2.0, 1.1, 48),
    glazeMat
  );
  tier1.position.y = -0.1;
  tier1.castShadow = true;
  tier1.receiveShadow = true;
  cakeGroup.add(tier1);
  objectsRef.current.tier1Mesh = tier1;

  // Tier 2 (Middle Tier)
  const tier2Mat = glazeMat.clone();
  const tier2 = new THREE.Mesh(
    new THREE.CylinderGeometry(1.4, 1.4, 0.95, 48),
    tier2Mat
  );
  tier2.position.y = 0.92;
  tier2.castShadow = true;
  tier2.receiveShadow = true;
  tier2.visible = true;
  cakeGroup.add(tier2);
  objectsRef.current.tier2Mesh = tier2;

  // Tier 3 (Top Tier for Grand Celebration)
  const tier3Mat = glazeMat.clone();
  const tier3 = new THREE.Mesh(
    new THREE.CylinderGeometry(0.85, 0.85, 0.8, 48),
    tier3Mat
  );
  tier3.position.y = 1.78;
  tier3.castShadow = true;
  tier3.receiveShadow = true;
  tier3.visible = false;
  cakeGroup.add(tier3);
  objectsRef.current.tier3Mesh = tier3;

  // Buttercream Rosettes on Top Edge
  const rosetteMat = new THREE.MeshStandardMaterial({
    color: 0xfffaed,
    roughness: 0.45,
  });
  const rosetteGroup = new THREE.Group();
  const count = 10;
  for (let i = 0; i < count; i++) {
    const angle = (i / count) * Math.PI * 2;
    const rosette = new THREE.Mesh(
      new THREE.TorusGeometry(0.12, 0.07, 12, 20),
      rosetteMat
    );
    rosette.rotation.x = Math.PI / 2;
    rosette.position.set(Math.cos(angle) * 1.25, 1.4, Math.sin(angle) * 1.25);
    rosetteGroup.add(rosette);
  }
  cakeGroup.add(rosetteGroup);
  objectsRef.current.rosetteGroup = rosetteGroup;

  // Gold Pearls Group
  const pearlGroup = new THREE.Group();
  const pearlMat = new THREE.MeshStandardMaterial({
    color: 0xf59e0b,
    metalness: 0.9,
    roughness: 0.15,
  });
  const pearlCount = 30;
  for (let i = 0; i < pearlCount; i++) {
    const angle = (i / pearlCount) * Math.PI * 2;
    const pearl = new THREE.Mesh(
      new THREE.SphereGeometry(0.065, 16, 16),
      pearlMat
    );
    pearl.position.set(Math.cos(angle) * 2.04, -0.62, Math.sin(angle) * 2.04);
    pearlGroup.add(pearl);
  }
  cakeGroup.add(pearlGroup);
  objectsRef.current.pearlGroup = pearlGroup;

  // Berries Group
  const berryGroup = new THREE.Group();
  const cherryMat = new THREE.MeshPhysicalMaterial({
    color: 0xbe123c,
    roughness: 0.15,
    clearcoat: 1.0,
  });
  const berryCoords = [
    [0, 1.55, 0],
    [0.35, 1.5, 0.22],
    [-0.32, 1.5, 0.18],
    [0.05, 1.5, -0.32],
  ];
  berryCoords.forEach(([bx, by, bz]) => {
    const b = new THREE.Mesh(new THREE.SphereGeometry(0.2, 18, 18), cherryMat);
    b.position.set(bx, by, bz);
    b.castShadow = true;
    berryGroup.add(b);
  });
  cakeGroup.add(berryGroup);
  objectsRef.current.berryGroup = berryGroup;

  // Pointer Interaction (Drag-to-spin)
  let isDragging = false;
  let prevX = 0;
  let velocity = 0;

  const onDown = (e) => {
    isDragging = true;
    setIsRotating(true);
    prevX = e.clientX;
  };

  const onMove = (e) => {
    if (!isDragging) return;
    const deltaX = e.clientX - prevX;
    velocity = deltaX * 0.015;
    cakeGroup.rotation.y += velocity;
    prevX = e.clientX;
  };

  const onUp = () => {
    isDragging = false;
    setTimeout(() => setIsRotating(false), 500);
  };

  container.addEventListener("pointerdown", onDown);
  window.addEventListener("pointermove", onMove);
  window.addEventListener("pointerup", onUp);

  const onResize = () => {
    if (!container) return;
    const w = container.clientWidth;
    const h = container.clientHeight;
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    renderer.setSize(w, h);
  };
  window.addEventListener("resize", onResize);

  // Loop, paused while off screen
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const clock = new THREE.Clock();
  let animId = 0;
  const animate = () => {
    animId = requestAnimationFrame(animate);
    if (!isDragging) {
      velocity *= 0.94;
      cakeGroup.rotation.y += (reduceMotion ? 0 : 0.004) + velocity;
    }
    if (!reduceMotion) {
      cakeGroup.position.y = -0.45 + Math.sin(clock.getElapsedTime() * 1.2) * 0.04;
    }
    renderer.render(scene, camera);
  };
  const visibility = new IntersectionObserver(([entry]) => {
    cancelAnimationFrame(animId);
    if (entry.isIntersecting) animate();
  });
  visibility.observe(container);

  return () => {
    cancelAnimationFrame(animId);
    visibility.disconnect();
    container.removeEventListener("pointerdown", onDown);
    window.removeEventListener("pointermove", onMove);
    window.removeEventListener("pointerup", onUp);
    window.removeEventListener("resize", onResize);
    renderer.dispose();
    scene.clear();
    renderer.domElement.remove();
  };
}

export default function CakeStudio() {
  const mountRef = useRef(null);
  const [selectedGlaze, setSelectedGlaze] = useState(GLAZE_PRESETS[0]);
  const [tierCount, setTierCount] = useState("2");
  const [hasGoldPearls, setHasGoldPearls] = useState(true);
  const [hasBerries, setHasBerries] = useState(true);
  const [isRotating, setIsRotating] = useState(false);
  const [sceneReady, setSceneReady] = useState(false);

  // References to 3D objects for dynamic updating without re-instantiating the WebGL context
  const objectsRef = useRef({
    tier1Mesh: null,
    tier2Mesh: null,
    tier3Mesh: null,
    rosetteGroup: null,
    pearlGroup: null,
    berryGroup: null,
    cakeGroup: null,
  });

  // Calculate dynamic price
  const totalPrice = useMemo(() => {
    const tier = TIERS.find((t) => t.id === tierCount) || TIERS[1];
    let price = tier.basePrice;
    if (hasGoldPearls) price += 350;
    if (hasBerries) price += 450;
    return price;
  }, [tierCount, hasGoldPearls, hasBerries]);

  // Construct WhatsApp order link
  const whatsappUrl = useMemo(() => {
    const tier = TIERS.find((t) => t.id === tierCount) || TIERS[1];
    const toppings = [
      hasGoldPearls ? "24k Gold Pearls" : null,
      hasBerries ? "Fresh Berries" : null,
      "Buttercream Rosettes",
    ].filter(Boolean).join(", ");

    const message = `Hi Sweetilo! 🎂 I designed a custom cake in your 3D Studio:
• Tier: ${tier.label}
• Glaze: ${selectedGlaze.name}
• Toppings: ${toppings}
• Estimated Total: ${formatPrice(totalPrice)}

Could you confirm availability for delivery?`;

    return whatsappLink(message);
  }, [selectedGlaze, tierCount, hasGoldPearls, hasBerries, totalPrice]);

  // Update 3D materials and visibility when state changes
  useEffect(() => {
    const { tier1Mesh, tier2Mesh, tier3Mesh, rosetteGroup, pearlGroup, berryGroup } = objectsRef.current;
    if (!tier1Mesh) return;

    // Update glaze color
    tier1Mesh.material.color.setHex(selectedGlaze.color);
    if (tier2Mesh) {
      tier2Mesh.material.color.setHex(selectedGlaze.color);
      tier2Mesh.visible = tierCount === "2" || tierCount === "3";
    }
    if (tier3Mesh) {
      tier3Mesh.material.color.setHex(selectedGlaze.color);
      tier3Mesh.visible = tierCount === "3";
    }

    // Rosettes and berries always sit on whichever tier is on top
    const { y, radius } = TOPS[tierCount];
    rosetteGroup.position.y = y - 1.4;
    rosetteGroup.scale.set(radius / 1.25, 1, radius / 1.25);
    berryGroup.position.y = y - 1.4;

    if (pearlGroup) pearlGroup.visible = hasGoldPearls;
    if (berryGroup) berryGroup.visible = hasBerries;
  }, [selectedGlaze, tierCount, hasGoldPearls, hasBerries, sceneReady]);

  // Build the Three.js scene. The library is only downloaded once the studio is
  // close to the screen, and the cake only spins while it can be seen.
  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    let dispose;
    let cancelled = false;
    const observer = new IntersectionObserver(
      async ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        const THREE = await import("three");
        if (cancelled) return;
        dispose = buildScene(THREE, container, objectsRef, setIsRotating);
        setSceneReady(true);
      },
      { rootMargin: "600px 0px" }
    );
    observer.observe(container);

    return () => {
      cancelled = true;
      observer.disconnect();
      dispose?.();
    };
  }, []);

  const tier = TIERS.find((t) => t.id === tierCount);

  const optionClass = (selected) =>
    `rounded-2xl border px-3 py-3 text-center transition-colors duration-300 ${
      selected ? "border-lilac-pale bg-lilac-pale text-plum" : "border-cream/35 text-cream hover:border-cream"
    }`;

  return (
    <section id="cake-studio" className="bg-plum text-cream">
      <div className="shell grid items-center gap-10 py-14 lg:grid-cols-2 lg:gap-16 lg:py-20">
        <div className="order-2 lg:order-1">
          <div
            className="relative mx-auto aspect-square w-full max-w-[540px] overflow-hidden bg-gradient-to-b from-lilac to-lilac-pale"
            style={{ borderRadius: "46% 3.5rem 46% 1.75rem / 18% 3.5rem 16% 1.75rem" }}
          >
            <div
              ref={mountRef}
              role="img"
              aria-label={`3D preview: ${tier.label}, ${selectedGlaze.name}`}
              className="h-full w-full cursor-grab touch-pan-y active:cursor-grabbing"
            />
            <p className="pointer-events-none absolute bottom-4 left-1/2 flex -translate-x-1/2 items-center gap-2 whitespace-nowrap rounded-full bg-cream px-4 py-2 text-sm text-plum">
              <RotateCw className="h-4 w-4" strokeWidth={1.5} />
              {isRotating ? "Looking good from here" : "Drag to turn the cake"}
            </p>
          </div>
        </div>

        <div className="order-1 lg:order-2">
          <p className="eyebrow text-lilac-light">Order</p>
          <h2 className="title mt-2">
            Design <em>Your</em> Cake
          </h2>
          <p className="mt-4 max-w-md text-base leading-relaxed text-lilac-pale sm:text-[17px]">
            Choose a glaze, a size and the finishing touches, then send it straight to our baker on
            WhatsApp.
          </p>

          <fieldset className="mt-8">
            <legend className="text-[15px]">Glaze</legend>
            <div className="mt-3 flex flex-wrap gap-3">
              {GLAZE_PRESETS.map((g) => {
                const selected = selectedGlaze.id === g.id;
                return (
                  <button
                    key={g.id}
                    type="button"
                    onClick={() => setSelectedGlaze(g)}
                    aria-label={g.name}
                    aria-pressed={selected}
                    className={`flex h-12 w-12 items-center justify-center rounded-full border-2 transition-[border-color,transform] duration-300 ${
                      selected ? "scale-110 border-cream" : "border-cream/40 hover:border-cream"
                    }`}
                    style={{ backgroundColor: g.hex }}
                  >
                    {selected && <Check className="h-5 w-5 text-white" strokeWidth={2} />}
                  </button>
                );
              })}
            </div>
            <p className="mt-3 min-h-[3rem] text-sm leading-relaxed text-lilac-pale">
              <span className="font-medium text-cream">{selectedGlaze.name}.</span> {selectedGlaze.desc}
            </p>
          </fieldset>

          <fieldset className="mt-5">
            <legend className="text-[15px]">Cake size</legend>
            <div className="mt-3 grid grid-cols-3 gap-3">
              {TIERS.map((option) => (
                <button
                  key={option.id}
                  type="button"
                  onClick={() => setTierCount(option.id)}
                  aria-pressed={tierCount === option.id}
                  className={optionClass(tierCount === option.id)}
                >
                  <span className="block text-sm font-medium sm:text-[15px]">{option.label.split(" (")[0]}</span>
                  <span className="mt-0.5 block text-sm">{formatPrice(option.basePrice)}</span>
                </button>
              ))}
            </div>
            <p className="mt-3 text-sm text-lilac-pale">{`${tier.label} • ${tier.desc}`}</p>
          </fieldset>

          <fieldset className="mt-5">
            <legend className="text-[15px]">Finishing touches</legend>
            <div className="mt-3 grid grid-cols-2 gap-3">
              <button
                type="button"
                aria-pressed={hasGoldPearls}
                onClick={() => setHasGoldPearls(!hasGoldPearls)}
                className={optionClass(hasGoldPearls)}
              >
                <span className="block text-sm font-medium sm:text-[15px]">24k gold pearls</span>
                <span className="text-sm">+ ₨350</span>
              </button>
              <button
                type="button"
                aria-pressed={hasBerries}
                onClick={() => setHasBerries(!hasBerries)}
                className={optionClass(hasBerries)}
              >
                <span className="block text-sm font-medium sm:text-[15px]">Fresh berries</span>
                <span className="text-sm">+ ₨450</span>
              </button>
            </div>
          </fieldset>

          <div className="mt-8 flex flex-wrap items-center gap-x-7 gap-y-5 border-t border-cream/25 pt-7">
            <p>
              <span className="block text-sm text-lilac-pale">Estimated total</span>
              <span className="text-3xl tracking-[-0.02em]">{formatPrice(totalPrice)}</span>
            </p>
            <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className="btn btn-light">
              Order this cake <ArrowRight className="arrow h-5 w-5" strokeWidth={1.5} />
            </a>
            <Link href="/custom-order" className="text-link">
              Something else in mind?
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
