/* ==========================================================================
   script.js — Gizzatara Minimalist Spatial HUD & Three.js 3D Cosmos
   Inspired by samsy.ninja & Impeccable Standards
   ========================================================================== */

(function initSpatialPortfolio() {
  'use strict';

  // ==========================================================================
  // 1. PROJECT DATA SPECIFICATIONS (HANYA 4 PROYEK LIVE YANG BERJALAN)
  // ==========================================================================
  const projectData = [
    {
      cat: "PHYSICAL EXHIBITION & 3D DISPLAY",
      title: "Samudera Harapan",
      desc: "Akuarium 3D interaktif yang diproyeksikan langsung ke dinding galeri di Pancer Pacitan. Pengunjung menggambar biota dan menulis doa via smartphone, disinkronkan langsung via WebSocket ke layar pameran bersama.",
      stack: "Three.js / WebSocket / Node.js",
      loc: "Pancer Pacitan, 2026",
      role: "Spatial Design & Creative Tech",
      link: "https://samudera-harapan.onrender.com/display.html"
    },
    {
      cat: "GPGPU COMPUTE SHADER // WEBGL",
      title: "Roh Halus",
      desc: "Simulasi interaktif ratusan ribu partikel fluida menggunakan komputasi GPGPU murni di chip grafis browser. Custom GLSL shaders menghitung kalkulasi fisika partikel real-time tanpa bottleneck CPU.",
      stack: "WebGL Native / Custom GLSL Shaders",
      loc: "Experimental Lab, 2026",
      role: "Graphics Engineering",
      link: "projects/roh-halus/index.html"
    },
    {
      cat: "SATIR SOSIAL & SIMULASI ANGGARAN",
      title: "Habisin Duit BGN",
      desc: "Alat simulasi web interaktif yang memvisualisasikan skala ratusan triliun rupiah anggaran belanja negara secara riil lewat skema transaksi instan berkecepatan tinggi.",
      stack: "Interactive Web / Web Audio / Firebase",
      loc: "National Web, 2026",
      role: "Satirical Concept & Web Dev",
      link: "https://habisinduitbgn.web.app"
    },
    {
      cat: "3D PHYSICS & KINEMATICS DEMO",
      title: "Ragdoll Cannon.js",
      desc: "Eksplorasi simulasi fisika ragdoll 3D dengan deteksi tabrakan dinamis dan respon impuls real-time. Menggabungkan komputasi rigid body Cannon.js dengan visualisasi Three.js.",
      stack: "Three.js / Cannon.js / WebGL",
      loc: "Kinematics Lab, 2026",
      role: "Physics Simulation & Creative Coding",
      link: "https://gizzatara.github.io/ragdoll-cannon-js/"
    }
  ];

  // ==========================================================================
  // 2. WEB AUDIO SYNTHESIS ENGINE (SPATIAL & INTERACTIVE CHIMES)
  // ==========================================================================
  let audioCtx = null;
  let audioEnabled = false;
  let ambientGain = null;
  let osc1 = null;
  let osc2 = null;

  function initAudio() {
    if (audioCtx) return;
    try {
      const AudioContext = window.AudioContext || window.webkitAudioContext;
      audioCtx = new AudioContext();

      // Ambient generative cosmic drone
      ambientGain = audioCtx.createGain();
      ambientGain.gain.setValueAtTime(0, audioCtx.currentTime);

      const filter = audioCtx.createBiquadFilter();
      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(320, audioCtx.currentTime);

      osc1 = audioCtx.createOscillator();
      osc1.type = 'sine';
      osc1.frequency.setValueAtTime(55, audioCtx.currentTime); // Note A1

      osc2 = audioCtx.createOscillator();
      osc2.type = 'sine';
      osc2.frequency.setValueAtTime(110.5, audioCtx.currentTime); // Detuned A2

      osc1.connect(filter);
      osc2.connect(filter);
      filter.connect(ambientGain);
      ambientGain.connect(audioCtx.destination);

      osc1.start();
      osc2.start();
    } catch (e) {
      console.warn('Web Audio not supported or blocked:', e);
    }
  }

  function playChime(freq = 520, duration = 0.3) {
    if (!audioEnabled || !audioCtx) return;
    try {
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, audioCtx.currentTime);

      gain.gain.setValueAtTime(0.08, audioCtx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.0001, audioCtx.currentTime + duration);

      osc.connect(gain);
      gain.connect(audioCtx.destination);

      osc.start();
      osc.stop(audioCtx.currentTime + duration);
    } catch (err) {
      // Audio error ignored
    }
  }

  window.toggleAudio = function () {
    initAudio();
    if (audioCtx && audioCtx.state === 'suspended') {
      audioCtx.resume();
    }

    const btn = document.getElementById('btnAudioToggle');
    audioEnabled = !audioEnabled;

    if (audioEnabled) {
      if (ambientGain) {
        ambientGain.gain.cancelScheduledValues(audioCtx.currentTime);
        ambientGain.gain.linearRampToValueAtTime(0.04, audioCtx.currentTime + 1.2);
      }
      btn.innerText = 'SOUND: ON';
      btn.classList.add('active');
      playChime(660, 0.4);
    } else {
      if (ambientGain) {
        ambientGain.gain.cancelScheduledValues(audioCtx.currentTime);
        ambientGain.gain.linearRampToValueAtTime(0, audioCtx.currentTime + 0.5);
      }
      btn.innerText = 'SOUND: OFF';
      btn.classList.remove('active');
    }
  };

  // ==========================================================================
  // 3. THREE.JS FULLSCREEN 3D COSMIC GALAXY
  // ==========================================================================
  const canvas = document.getElementById('webgl-canvas');
  if (!canvas) return;

  const scene = new THREE.Scene();
  scene.fog = new THREE.FogExp2(0x060709, 0.0016);

  const camera = new THREE.PerspectiveCamera(60, window.innerWidth / window.innerHeight, 0.1, 2000);
  camera.position.set(0, 0, 420);

  const renderer = new THREE.WebGLRenderer({
    canvas,
    antialias: true,
    alpha: false,
    powerPreference: 'high-performance'
  });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.setSize(window.innerWidth, window.innerHeight);
  renderer.setClearColor(0x060709, 1);

  // Generative Cosmic Particles
  const particleCount = 3000;
  const geometry = new THREE.BufferGeometry();
  const positions = new Float32Array(particleCount * 3);
  const colors = new Float32Array(particleCount * 3);

  const colCoral = new THREE.Color(0xff2a55);
  const colBlue  = new THREE.Color(0x38bdf8);
  const colDust  = new THREE.Color(0x2a2d39);
  const colWhite = new THREE.Color(0xffffff);

  for (let i = 0; i < particleCount; i++) {
    const theta = Math.random() * Math.PI * 2;
    const phi = Math.acos(Math.random() * 2 - 1);
    const radius = 70 + Math.random() * 340;

    positions[i * 3]     = radius * Math.sin(phi) * Math.cos(theta);
    positions[i * 3 + 1] = radius * Math.sin(phi) * Math.sin(theta);
    positions[i * 3 + 2] = radius * Math.cos(phi);

    let pickCol = colDust;
    const rnd = Math.random();
    if (rnd > 0.88) pickCol = colCoral;
    else if (rnd > 0.76) pickCol = colBlue;
    else if (rnd > 0.50) pickCol = colWhite;

    colors[i * 3]     = pickCol.r;
    colors[i * 3 + 1] = pickCol.g;
    colors[i * 3 + 2] = pickCol.b;
  }

  geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  geometry.setAttribute('color', new THREE.BufferAttribute(colors, 3));

  const pMaterial = new THREE.PointsMaterial({
    size: 3.2,
    vertexColors: true,
    transparent: true,
    opacity: 0.85
  });

  const particleSwarm = new THREE.Points(geometry, pMaterial);
  scene.add(particleSwarm);

  // 4 Interactive 3D Geometric Nodes in Spatial Orbit
  const projectNodes = [];
  const projectNodeConfigs = [
    { x: -160, y: 55,  z: 80,  color: 0xff2a55, shape: 'tetra' }, // 0: Samudera Harapan
    { x: 155,  y: 80,  z: 40,  color: 0x38bdf8, shape: 'ico'   }, // 1: Roh Halus
    { x: -130, y: -90, z: 120, color: 0xfacc15, shape: 'octa'  }, // 2: Habisin Duit BGN
    { x: 160,  y: -75, z: 70,  color: 0x4ade80, shape: 'torus' }  // 3: Ragdoll Cannon.js
  ];

  projectNodeConfigs.forEach((cfg, idx) => {
    let geo;
    if (cfg.shape === 'tetra') geo = new THREE.TetrahedronGeometry(18, 1);
    else if (cfg.shape === 'ico') geo = new THREE.IcosahedronGeometry(18, 1);
    else if (cfg.shape === 'octa') geo = new THREE.OctahedronGeometry(18, 1);
    else geo = new THREE.TorusGeometry(14, 5, 12, 28);

    const mat = new THREE.MeshBasicMaterial({
      color: cfg.color,
      wireframe: true,
      transparent: true,
      opacity: 0.8
    });

    const mesh = new THREE.Mesh(geo, mat);
    mesh.position.set(cfg.x, cfg.y, cfg.z);
    mesh.userData = { projectId: idx, baseColor: cfg.color, baseScale: 1.0 };

    // Small glowing inner core node
    const innerGeo = new THREE.SphereGeometry(3.5, 8, 8);
    const innerMat = new THREE.MeshBasicMaterial({ color: cfg.color });
    const innerCore = new THREE.Mesh(innerGeo, innerMat);
    mesh.add(innerCore);

    scene.add(mesh);
    projectNodes.push(mesh);
  });

  // ==========================================================================
  // 4. INTERACTION, ORBIT DRAG & RAYCASTING
  // ==========================================================================
  let isDragging = false;
  let prevPointer = { x: 0, y: 0 };
  let targetRotation = { x: 0, y: 0 };
  let currentRotation = { x: 0, y: 0 };
  let rotVelocity = { x: 0.0008, y: 0.0012 };
  let activeProjectId = null;

  const dragHint = document.getElementById('dragHint');
  function dismissHint() {
    if (dragHint && !dragHint.classList.contains('fade')) {
      dragHint.classList.add('fade');
    }
  }

  // Pointer Down (Mouse & Touch)
  window.addEventListener('pointerdown', (e) => {
    if (e.target.tagName === 'CANVAS') {
      isDragging = true;
      prevPointer = { x: e.clientX, y: e.clientY };
      dismissHint();
    }
  });

  // Pointer Move
  window.addEventListener('pointermove', (e) => {
    if (isDragging) {
      const deltaX = e.clientX - prevPointer.x;
      const deltaY = e.clientY - prevPointer.y;
      targetRotation.y += deltaX * 0.0045;
      targetRotation.x += deltaY * 0.0045;
      prevPointer = { x: e.clientX, y: e.clientY };
    }

    // Raycaster hover check on canvas
    if (e.target.tagName === 'CANVAS') {
      checkHoverNode(e.clientX, e.clientY);
    }
  });

  window.addEventListener('pointerup', () => { isDragging = false; });
  window.addEventListener('pointercancel', () => { isDragging = false; });

  // Raycaster for direct node clicking
  const raycaster = new THREE.Raycaster();
  const mouseVec = new THREE.Vector2();
  let hoveredNode = null;

  function checkHoverNode(clientX, clientY) {
    mouseVec.x = (clientX / window.innerWidth) * 2 - 1;
    mouseVec.y = -(clientY / window.innerHeight) * 2 + 1;

    raycaster.setFromCamera(mouseVec, camera);
    const hits = raycaster.intersectObjects(projectNodes, false);

    if (hits.length > 0) {
      canvas.style.cursor = 'pointer';
      const node = hits[0].object;
      if (hoveredNode !== node) {
        hoveredNode = node;
        playChime(440, 0.15);
      }
    } else {
      canvas.style.cursor = isDragging ? 'grabbing' : 'grab';
      hoveredNode = null;
    }
  }

  window.addEventListener('click', (e) => {
    if (e.target.tagName !== 'CANVAS') return;

    mouseVec.x = (e.clientX / window.innerWidth) * 2 - 1;
    mouseVec.y = -(e.clientY / window.innerHeight) * 2 + 1;

    raycaster.setFromCamera(mouseVec, camera);
    const hits = raycaster.intersectObjects(projectNodes, false);

    if (hits.length > 0) {
      const pId = hits[0].object.userData.projectId;
      window.focusProject(pId);
    } else {
      // Clicked on empty cosmic space -> close modal if open
      const modal = document.getElementById('projectModal');
      if (modal && modal.classList.contains('visible')) {
        window.closeModal();
      }
    }
  });

  // Responsive Resize
  window.addEventListener('resize', () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  });

  // ==========================================================================
  // 5. ANIMATION LOOP
  // ==========================================================================
  function animate() {
    requestAnimationFrame(animate);

    // Natural slow auto-rotation if not dragging
    if (!isDragging) {
      targetRotation.y += rotVelocity.y;
      targetRotation.x += rotVelocity.x;
    }

    // Smooth inertia lerp
    currentRotation.y += (targetRotation.y - currentRotation.y) * 0.055;
    currentRotation.x += (targetRotation.x - currentRotation.x) * 0.055;

    particleSwarm.rotation.y = currentRotation.y;
    particleSwarm.rotation.x = currentRotation.x;

    // Animate & pulsate 3D nodes
    const time = performance.now() * 0.001;
    projectNodes.forEach((node, i) => {
      node.rotation.x += 0.012 * (i % 2 === 0 ? 1 : -1);
      node.rotation.y += 0.015;

      // Pulse active or hovered node
      const isActive = (node.userData.projectId === activeProjectId);
      const isHovered = (hoveredNode === node);
      const targetScale = isActive ? 1.35 : (isHovered ? 1.2 : 1.0);

      node.scale.lerp(new THREE.Vector3(targetScale, targetScale, targetScale), 0.1);
      node.material.opacity = isActive ? 1.0 : (isHovered ? 0.95 : 0.75);
    });

    renderer.render(scene, camera);
  }
  animate();

  // ==========================================================================
  // 6. PROJECT MODAL INSPECTOR (PURE TYPOGRAPHY - NO IMAGES)
  // ==========================================================================
  window.focusProject = function (id) {
    if (id < 0 || id >= projectData.length) return;
    activeProjectId = id;
    dismissHint();

    const p = projectData[id];
    document.getElementById('mCat').innerText = p.cat;
    document.getElementById('mTitle').innerText = p.title;
    document.getElementById('mDesc').innerText = p.desc;
    document.getElementById('mStack').innerText = p.stack;
    document.getElementById('mLoc').innerText = p.loc;
    document.getElementById('mRole').innerText = p.role;
    document.getElementById('mLink').href = p.link;

    // Update Project Index buttons
    document.querySelectorAll('.project-node-btn').forEach((btn, idx) => {
      btn.classList.toggle('active', idx === id);
    });

    // Sound chime based on project index frequency
    const freqs = [523.25, 587.33, 659.25, 783.99]; // C5, D5, E5, G5
    playChime(freqs[id % freqs.length], 0.35);

    // Show modal
    const modal = document.getElementById('projectModal');
    modal.classList.add('visible');
    modal.setAttribute('aria-hidden', 'false');
  };

  window.closeModal = function () {
    activeProjectId = null;
    const modal = document.getElementById('projectModal');
    if (modal) {
      modal.classList.remove('visible');
      modal.setAttribute('aria-hidden', 'true');
    }
    document.querySelectorAll('.project-node-btn').forEach(btn => btn.classList.remove('active'));
    playChime(392, 0.2); // G4 soft down chime
  };

  // Keyboard Shortcuts (1-4 for projects, ESC to close)
  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      window.closeModal();
    } else if (['1', '2', '3', '4'].includes(e.key)) {
      const idx = parseInt(e.key, 10) - 1;
      window.focusProject(idx);
    }
  });

})();
