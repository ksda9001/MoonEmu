(function () {
    const scene = new THREE.Scene();
    
    const camera = new THREE.PerspectiveCamera(60, window.innerWidth / window.innerHeight, 0.1, 200);
    camera.position.set(0, 0, 4.5);

    const renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: "high-performance" });
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    
    // 启用高级电影级色调映射，大幅增强明暗对比与细节纹理清晰度
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.2;
    document.body.appendChild(renderer.domElement);

    const controls = new THREE.OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.dampingFactor = 0.05;
    controls.minDistance = 2.8;
    controls.maxDistance = 20;

    // 环境光与微弱银河环境反射
    const ambientLight = new THREE.AmbientLight(0x0a0d14);
    scene.add(ambientLight);

    // 主太阳光，微黄色调还原真实日光
    const sunLight = new THREE.DirectionalLight(0xfffdf0, 1.8);
    sunLight.position.set(6, 2, 5);
    scene.add(sunLight);

    // 高清纹理加载与各向异性过滤调校
    const textureLoader = new THREE.TextureLoader();
    const moonTexture = textureLoader.load('https://raw.githubusercontent.com/mrdoob/three.js/master/examples/textures/planets/moon_1024.jpg', (texture) => {
        const loaderEl = document.getElementById('loading');
        if (loaderEl) loaderEl.style.opacity = '0';
        
        // 关键清晰度优化：开启最大硬件支持的各向异性过滤，斜向视角下纹理依然保持极度锐利
        const maxAnisotropy = renderer.capabilities.getMaxAnisotropy();
        texture.anisotropy = maxAnisotropy;
    });

    const geometry = new THREE.SphereGeometry(2, 64, 64);
    const material = new THREE.MeshStandardMaterial({
        map: moonTexture,
        roughness: 0.95,
        metalness: 0.05
    });
    const moon = new THREE.Mesh(geometry, material);
    scene.add(moon);

    // 逼真深邃多色星空系统
    const starsCount = 1800;
    const starsGeometry = new THREE.BufferGeometry();
    const starPositions = new Float32Array(starsCount * 3);
    const starColors = new Float32Array(starsCount * 3);

    // 真实恒星色调分类：纯白、冷蓝、暖橙、淡黄
    const cosmicColors = [
        new THREE.Color(0xffffff),
        new THREE.Color(0xdceeff),
        new THREE.Color(0xffebd1),
        new THREE.Color(0xfff4e8)
    ];

    for (let i = 0; i < starsCount; i++) {
        const i3 = i * 3;
        // 使用球体随机分布算法，避免星星堆积在方块边缘
        const u = Math.random();
        const v = Math.random();
        const theta = u * 2.0 * Math.PI;
        const phi = Math.acos(2.0 * v - 1.0);
        const r = 40 + Math.random() * 40; 

        starPositions[i3] = r * Math.sin(phi) * Math.cos(theta);
        starPositions[i3 + 1] = r * Math.sin(phi) * Math.sin(theta);
        starPositions[i3 + 2] = r * Math.cos(phi);

        // 随机星体色彩与明暗分布
        const baseColor = cosmicColors[Math.floor(Math.random() * cosmicColors.length)];
        const brightness = 0.5 + Math.random() * 0.5;
        starColors[i3] = baseColor.r * brightness;
        starColors[i3 + 1] = baseColor.g * brightness;
        starColors[i3 + 2] = baseColor.b * brightness;
    }

    starsGeometry.setAttribute('position', new THREE.BufferAttribute(starPositions, 3));
    starsGeometry.setAttribute('color', new THREE.BufferAttribute(starColors, 3));
    
    const starsMaterial = new THREE.PointsMaterial({
        size: 0.15,
        sizeAttenuation: true,
        vertexColors: true,
        transparent: true,
        opacity: 0.9
    });
    const starField = new THREE.Points(starsGeometry, starsMaterial);
    scene.add(starField);

    const clock = new THREE.Clock();
    function animate() {
        requestAnimationFrame(animate);
        
        const delta = clock.getDelta();
        moon.rotation.y += 0.02 * delta;
        starField.rotation.y += 0.002 * delta; // 星空深邃极其缓慢地流转

        controls.update();
        renderer.render(scene, camera);
    } 

    let resizeTimeout;
    window.addEventListener('resize', () => {
        if (resizeTimeout) clearTimeout(resizeTimeout);
        resizeTimeout = setTimeout(() => {
            camera.aspect = window.innerWidth / window.innerHeight;
            camera.updateProjectionMatrix();
            renderer.setSize(window.innerWidth, window.innerHeight);
        }, 100);
    });

    animate();
})();
