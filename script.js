/**
 * JORNADA MÁGICA - ESTILO STORYBOOK (SHREK)
 */

let scene, camera, renderer, book, coverFront, pivot, particles;
let isOpening = false;

function init() {
    scene = new THREE.Scene();
    scene.background = new THREE.Color(0x050505);

    renderer = new THREE.WebGLRenderer({ antialias: true });
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(window.devicePixelRatio);
    renderer.shadowMap.enabled = true;
    document.getElementById('webgl-container').appendChild(renderer.domElement);

    camera = new THREE.PerspectiveCamera(45, window.innerWidth / window.innerHeight, 0.1, 1000);
    camera.position.set(0, 0, 10);

    // LUZES DRAMÁTICAS
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.8); 
    scene.add(ambientLight);

    const mainLight = new THREE.PointLight(0xffffff, 100, 100); 
    mainLight.position.set(3, 5, 10);
    mainLight.castShadow = true;
    scene.add(mainLight);

    // CRIAÇÃO DO LIVRO (ESTILO COURO ANTIGO)
    book = new THREE.Group();

    const textureLoader = new THREE.TextureLoader();
    const coverTexture = textureLoader.load('casal.jpg', (tex) => {
        tex.colorSpace = THREE.SRGBColorSpace;
    });

    const leatherMat = new THREE.MeshStandardMaterial({ color: 0x3d2b1f, roughness: 0.9, metalness: 0.0 }); // Marrom Couro
    const pageMat = new THREE.MeshStandardMaterial({ color: 0xe8dcc0, roughness: 1.0 }); // Papel Amarelado
    const frontCoverMat = new THREE.MeshStandardMaterial({ map: coverTexture, roughness: 0.5 });

    // GEOMETRIAS (LIVRO GROSSO)
    const coverGeo = new THREE.BoxGeometry(4.2, 5.7, 0.15); 
    const pagesGeo = new THREE.BoxGeometry(3.9, 5.4, 0.8); // Miolo bem grosso
    const spineGeo = new THREE.BoxGeometry(0.5, 5.7, 1.1); // Lombada robusta

    // 1. Capa Traseira
    const coverBack = new THREE.Mesh(coverGeo, leatherMat);
    coverBack.position.z = -0.45;
    book.add(coverBack);

    // 2. Miolo de Páginas
    const pages = new THREE.Mesh(pagesGeo, pageMat);
    pages.position.z = 0;
    book.add(pages);

    // 3. Lombada
    const spine = new THREE.Mesh(spineGeo, leatherMat);
    spine.position.x = -2.1;
    spine.position.z = -0.05;
    book.add(spine);
    
    // Adicionar "Nervuras" na lombada (detalhe de livro antigo)
    for(let i=0; i<5; i++) {
        const ridgeGeo = new THREE.BoxGeometry(0.55, 0.1, 1.15);
        const ridge = new THREE.Mesh(ridgeGeo, leatherMat);
        ridge.position.set(-2.1, -2 + (i * 1.0), -0.05);
        book.add(ridge);
    }

    // 4. Capa Frontal (Onde está a foto)
    pivot = new THREE.Group();
    pivot.position.x = -2.1; 
    pivot.position.z = 0.45; 

    // Criamos a capa frontal com uma borda (moldura)
    const frontCoverGroup = new THREE.Group();

    // A base da capa (couro)
    const coverBase = new THREE.Mesh(coverGeo, leatherMat);
    coverBase.position.x = 2.1;
    frontCoverGroup.add(coverBase);

    // A foto (um pouco menor que a capa para parecer emoldurada)
    const photoGeo = new THREE.PlaneGeometry(3.5, 5.0);
    const photo = new THREE.Mesh(photoGeo, frontCoverMat);
    photo.position.set(2.1, 0, 0.081); // Logo acima da base de couro
    frontCoverGroup.add(photo);

    pivot.add(frontCoverGroup);
    book.add(pivot);

    scene.add(book);
    book.rotation.y = -0.4;
    book.rotation.x = 0.2;

    // PARTÍCULAS
    const particlesGeo = new THREE.BufferGeometry();
    const count = 800;
    const positions = new Float32Array(count * 3);
    for(let i=0; i < count*3; i++) positions[i] = (Math.random() - 0.5) * 20;
    particlesGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    const particlesMat = new THREE.PointsMaterial({ color: 0xffd700, size: 0.02, transparent: true, opacity: 0.4 });
    particles = new THREE.Points(particlesGeo, particlesMat);
    scene.add(particles);

    window.addEventListener('resize', onWindowResize);
    window.addEventListener('mousedown', onMouseDown);
    animate();
}

function onWindowResize() {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
}

function onMouseDown() {
    if (isOpening) return;
    openBook();
}

function openBook() {
    isOpening = true;
    document.getElementById('hint-overlay').style.display = 'none';
    const tl = gsap.timeline();
    tl.to(pivot.rotation, { y: -Math.PI * 0.9, duration: 2.5, ease: "power2.inOut" });
    tl.to(camera.position, { z: 1.5, y: 0, x: 0.5, duration: 3, ease: "expo.inOut" }, "-=1.5");
    const innerLight = new THREE.PointLight(0xffffff, 0, 10);
    scene.add(innerLight);
    tl.to(innerLight, { intensity: 50, duration: 2, ease: "power2.in" }, "-=2");
    tl.to(camera.position, { z: 0.1, duration: 1.5, ease: "power2.in" });
    tl.to({}, { duration: 0.1, onComplete: () => { document.getElementById('scenario-container').classList.add('active'); } });
}

function animate() {
    requestAnimationFrame(animate);
    if (!isOpening) {
        book.rotation.y = -0.4 + Math.sin(Date.now() * 0.001) * 0.05;
        book.rotation.x = 0.2 + Math.cos(Date.now() * 0.001) * 0.03;
    }
    particles.rotation.y += 0.0005;
    renderer.render(scene, camera);
}

init();