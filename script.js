const menuBtn = document.getElementById("menuBtn");

const navLinks = document.getElementById("navLinks");


menuBtn.addEventListener("click", function () {

    navLinks.classList.toggle("open");

});


const links = navLinks.querySelectorAll("a");


links.forEach(function (link) {

    link.addEventListener("click", function () {

        navLinks.classList.remove("open");

    });

});

// Three.js animated monogram in the hero card.
const threeCanvas = document.getElementById("threeCanvas");
const threeBackground = document.getElementById("threeBackground");

if (threeCanvas && window.THREE && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(40, 1, 0.1, 100);
    const renderer = new THREE.WebGLRenderer({ canvas: threeCanvas, alpha: true, antialias: true });
    const group = new THREE.Group();
    const material = new THREE.MeshStandardMaterial({ color: 0xc58a3a, metalness: 0.45, roughness: 0.3 });
    const ring = new THREE.Mesh(new THREE.TorusGeometry(0.73, 0.08, 18, 64), material);
    const core = new THREE.Mesh(new THREE.IcosahedronGeometry(0.42, 2), material);
    const light = new THREE.DirectionalLight(0xffffff, 2.4);

    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    threeCanvas.closest(".three-avatar").classList.add("has-three");
    camera.position.z = 3.2;
    light.position.set(2, 3, 4);
    scene.add(new THREE.AmbientLight(0xffffff, 1.2), light);
    group.add(ring, core);
    scene.add(group);

    function resizeThreeScene() {
        const size = threeCanvas.clientWidth;
        renderer.setSize(size, size, false);
    }

    function animateThreeScene() {
        group.rotation.x += 0.004;
        group.rotation.y += 0.007;
        renderer.render(scene, camera);
        requestAnimationFrame(animateThreeScene);
    }

    resizeThreeScene();
    new ResizeObserver(resizeThreeScene).observe(threeCanvas);
    animateThreeScene();
}

// A larger particle field makes the Three.js treatment visible in the hero section.
if (threeBackground && window.THREE && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(55, 1, 0.1, 100);
    const renderer = new THREE.WebGLRenderer({ canvas: threeBackground, alpha: true, antialias: true });
    const points = [];
    const geometry = new THREE.BufferGeometry();
    const material = new THREE.PointsMaterial({ color: 0xc58a3a, size: 0.055, transparent: true, opacity: 0.72 });

    for (let i = 0; i < 220; i += 1) {
        points.push((Math.random() - 0.5) * 11, (Math.random() - 0.5) * 7, (Math.random() - 0.5) * 3);
    }

    geometry.setAttribute("position", new THREE.Float32BufferAttribute(points, 3));
    const particleField = new THREE.Points(geometry, material);
    scene.add(particleField);
    camera.position.z = 5;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

    function resizeBackground() {
        const { clientWidth: width, clientHeight: height } = threeBackground;
        renderer.setSize(width, height, false);
        camera.aspect = width / height;
        camera.updateProjectionMatrix();
    }

    function animateBackground() {
        particleField.rotation.y += 0.0012;
        particleField.rotation.x = Math.sin(Date.now() * 0.0002) * 0.08;
        renderer.render(scene, camera);
        requestAnimationFrame(animateBackground);
    }

    resizeBackground();
    new ResizeObserver(resizeBackground).observe(threeBackground);
    animateBackground();
}
