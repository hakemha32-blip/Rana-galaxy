
import * as THREE from 'https://cdn.jsdelivr.net/npm/three@0.160.0/build/three.module.js';

// إنشاء الفضاء والكاميرا
const scene = new THREE.Scene();

const camera = new THREE.PerspectiveCamera(
    60,
    window.innerWidth / window.innerHeight,
    0.1,
    1000
);

if (window.innerWidth <= 600) {
    camera.position.set(0, 9, 18);
} else {
    camera.position.set(0, 5, 9);
}camera.lookAt(0, 0, 0);

// تجهيز عرض المجرة
const renderer = new THREE.WebGLRenderer({
    antialias: true,
    alpha: true
});

renderer.setSize(window.innerWidth, window.innerHeight);
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

document.getElementById('galaxy')
    .appendChild(renderer.domElement);

// إنشاء 20000 نجمة
const count = 60000;
const positions = new Float32Array(count * 3);
const colors = new Float32Array(count * 3);

const innerColor = new THREE.Color('#ffb8df');
const outerColor = new THREE.Color('#793cff');

for (let i = 0; i < count; i++) {

    const radius = Math.random() * 5;
    const branch = (i % 5) / 5 * Math.PI * 2;
    const spin = radius * 1.5;

    const spread = radius * 0.25;

    positions[i * 3] =
        Math.cos(branch + spin) * radius
        + (Math.random() - 0.5) * spread;

    positions[i * 3 + 1] =
        (Math.random() - 0.5) * 0.35;

    positions[i * 3 + 2] =
        Math.sin(branch + spin) * radius
        + (Math.random() - 0.5) * spread;

    const color = innerColor.clone()
        .lerp(outerColor, radius / 5);

    colors[i * 3] = color.r;
    colors[i * 3 + 1] = color.g;
    colors[i * 3 + 2] = color.b;
}

// تشكيل المجرة الحلزونية
const geometry = new THREE.BufferGeometry();

geometry.setAttribute(
    'position',
    new THREE.BufferAttribute(positions, 3)
);

geometry.setAttribute(
    'color',
    new THREE.BufferAttribute(colors, 3)
);

const material = new THREE.PointsMaterial({
    size: 0.035,
    vertexColors: true,
    transparent: true,
    opacity: 0.9,
    blending: THREE.AdditiveBlending,
    depthWrite: false
});

const galaxy = new THREE.Points(geometry, material);
scene.add(galaxy);

// تدوير المجرة باستمرار
function animate() {
    requestAnimationFrame(animate);

    galaxy.rotation.y += 0.003;

    renderer.render(scene, camera);
}

animate();

// التكيف مع شاشة الهاتف والكمبيوتر
window.addEventListener('resize', () => {

    camera.aspect =
        window.innerWidth / window.innerHeight;

    camera.updateProjectionMatrix();

    renderer.setSize(
        window.innerWidth,
        window.innerHeight
    );
});

// إنشاء القلب ثلاثي الأبعاد
const heartCount = 6000;
const heartPositions = new Float32Array(heartCount * 3);

for (let i = 0; i < heartCount; i++) {
    const t = Math.random() * Math.PI * 2;
    const r = Math.sqrt(Math.random());

    const x = 16 * Math.pow(Math.sin(t), 3);

    const y = 13 * Math.cos(t)
        - 5 * Math.cos(2 * t)
        - 2 * Math.cos(3 * t)
        - Math.cos(4 * t);

    heartPositions[i * 3] = x * r * 0.075;
    heartPositions[i * 3 + 1] = y * r * 0.075;
    heartPositions[i * 3 + 2] =
        (Math.random() - 0.5) * 0.35;
}

const heartGeometry = new THREE.BufferGeometry();

heartGeometry.setAttribute(
    'position',
    new THREE.BufferAttribute(heartPositions, 3)
);

const heartMaterial = new THREE.PointsMaterial({
    color: '#ff389c',
    size: 0.035,
    transparent: true,
    blending: THREE.AdditiveBlending,
    depthWrite: false
});

const heart = new THREE.Points(
    heartGeometry,
    heartMaterial
);

heart.position.set(0, 2, 0);
scene.add(heart);

// حركة نبض القلب
function animateHeart() {
    requestAnimationFrame(animateHeart);

    const time = performance.now() * 0.003;
    const pulse = 1 + Math.sin(time) * 0.08;

    heart.scale.setScalar(pulse);
    heart.quaternion.copy(camera.quaternion);
    heart.position.y = 2 + Math.sin(time) * 0.12;
}

animateHeart();

import { OrbitControls } from
'https://cdn.jsdelivr.net/npm/three@0.160.0/examples/jsm/controls/OrbitControls.js/+esm';

const controls = new OrbitControls(
    camera,
    renderer.domElement
);

controls.enableDamping = true;
controls.dampingFactor = 0.05;

controls.enableZoom = true;
controls.enablePan = false;

controls.minDistance = 5;
controls.maxDistance = 20;

controls.target.set(0, 0.5, 0);

function updateControls() {
    requestAnimationFrame(updateControls);
    controls.update();
}

updateControls();

const messages = [
    "إنتِ أجمل صدفة بحياتي ❤️",
    "بحبك اليوم وبكرا وكل العمر",
    "ضحكتك هي عالمي المفضل",
    "قلبي اختارك من بين كل البشر",
    "رنا، إنتِ كل دنيتي",
    "لو عاد الزمن رح اختارك من جديد"
];

const messageObjects = [];

messages.forEach((message, i) => {

    const button = document.createElement('button');

    button.className = 'love-message';
    button.textContent = '💌';

    button.onclick = () => {
       showLoveMessage(message); 
    };

    document.body.appendChild(button);

    messageObjects.push({
        element: button,
        angle: i * Math.PI * 2 / messages.length
    });
});

function animateMessages() {

    requestAnimationFrame(animateMessages);

    messageObjects.forEach(item => {

        item.angle += 0.003;

        const position = new THREE.Vector3(
            Math.cos(item.angle) * 3.8,
            0.8,
            Math.sin(item.angle) * 3.8
        );

        position.project(camera);

        const x = (position.x + 1)
            * window.innerWidth / 2;

        const y = (1 - position.y)
            * window.innerHeight / 2;

        item.element.style.left = x + 'px';
        item.element.style.top = y + 'px';
    });
}

animateMessages();
// نجوم الخلفية
const starsGeometry = new THREE.BufferGeometry();
const starsPositions = new Float32Array(3000 * 3);

for (let i = 0; i < starsPositions.length; i++) {
    starsPositions[i] = (Math.random() - 0.5) * 100;
}

starsGeometry.setAttribute(
    'position',
    new THREE.BufferAttribute(starsPositions, 3)
);

const starsMaterial = new THREE.PointsMaterial({
    color: 0xffffff,
    size: 0.06,
    transparent: true,
    opacity: 0.7,
    depthWrite: false
});

const backgroundStars = new THREE.Points(
    starsGeometry,
    starsMaterial
);

scene.add(backgroundStars);

// تأثير التلألؤ
function animateStars() {
    requestAnimationFrame(animateStars);

    starsMaterial.opacity =
        0.6 + Math.sin(performance.now() * 0.002) * 0.3;
}

animateStars();
function showLoveMessage(message) {
    const overlay = document.createElement('div');
    overlay.className = 'love-overlay';

    overlay.innerHTML = `
        <div class="love-card" dir="rtl">
            <div class="love-heart">❤️</div>
            <h2>إلى حبيبتي رنا</h2>
            <p>${message}</p>
            <span>من قلبي إلى قلبك ❤️</span>
            <button class="love-close">إغلاق</button>
        </div>
    `;

    document.body.appendChild(overlay);

    overlay.querySelector('.love-close').onclick = () => {
        overlay.remove();
    };
}
// فتح عالم رنا
const introScreen = document.getElementById('intro-screen');
const enterButton = document.getElementById('enter-galaxy');

enterButton.addEventListener('click', () => {

    introScreen.classList.add('fade-out');

    setTimeout(() => {
        introScreen.remove();
    }, 1500);

});