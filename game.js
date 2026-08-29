const scene = new THREE.Scene();
scene.background = new THREE.Color(0x78cfff);

const camera = new THREE.PerspectiveCamera(
  70,
  window.innerWidth / window.innerHeight,
  0.1,
  1000
);

const renderer = new THREE.WebGLRenderer({ antialias: true });
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

document.body.appendChild(renderer.domElement);


// LIGHTS
const sunlight = new THREE.DirectionalLight(0xffffff, 2);
sunlight.position.set(5, 10, 5);
scene.add(sunlight);

scene.add(new THREE.AmbientLight(0xffffff, 0.7));


// GROUND
const ground = new THREE.Mesh(
  new THREE.BoxGeometry(20, 0.5, 200),
  new THREE.MeshStandardMaterial({ color: 0x287334 })
);

ground.position.y = -0.25;
ground.position.z = -80;

scene.add(ground);


// JAT GROUP
const jat = new THREE.Group();
scene.add(jat);


// BODY
const body = new THREE.Mesh(
  new THREE.BoxGeometry(1, 1.8, 0.7),
  new THREE.MeshStandardMaterial({ color: 0x222222 })
);

body.position.y = 1;
jat.add(body);


// HEAD
const head = new THREE.Mesh(
  new THREE.SphereGeometry(0.42, 24, 24),
  new THREE.MeshStandardMaterial({ color: 0xc98d65 })
);

head.position.y = 2.15;
jat.add(head);


// JAT START
jat.position.set(0, 0, 0);


// COINS
const coins = [];

function createCoin(x, z) {

  const coin = new THREE.Mesh(
    new THREE.TorusGeometry(0.35, 0.12, 12, 24),
    new THREE.MeshStandardMaterial({
      color: 0xffd21f,
      metalness: 0.7,
      roughness: 0.25
    })
  );

  coin.position.set(x, 1, z);
  scene.add(coin);

  coins.push(coin);
}

createCoin(-2, -8);
createCoin(2, -16);
createCoin(0, -24);
createCoin(-2, -32);
createCoin(2, -40);


// ENEMIES
const enemies = [];

function createEnemy(x, z) {

  const enemy = new THREE.Mesh(
    new THREE.BoxGeometry(1, 1.7, 0.7),
    new THREE.MeshStandardMaterial({ color: 0xa51f2a })
  );

  enemy.position.set(x, 0.85, z);
  scene.add(enemy);

  enemies.push(enemy);
}

createEnemy(2, -12);
createEnemy(-2, -28);
createEnemy(2, -44);


// PLAYER PHYSICS
let velocityY = 0;
let jumping = false;

const gravity = -0.025;
const jumpPower = 0.5;
const speed = 0.12;


// TOUCH CONTROLS
function moveLeft() {
  jat.position.x -= 0.5;

  if (jat.position.x < -4) {
    jat.position.x = -4;
  }
}

function moveRight() {
  jat.position.x += 0.5;

  if (jat.position.x > 4) {
    jat.position.x = 4;
  }
}

function jump3D() {

  if (jumping) return;

  jumping = true;
  velocityY = jumpPower;
}


// TOUCH SCREEN
window.addEventListener("touchstart", function(e) {

  const touch = e.touches[0];

  const middle = window.innerWidth / 2;

  if (touch.clientX < middle) {
    moveLeft();
  } else {
    moveRight();
  }

});


// KEYBOARD
window.addEventListener("keydown", function(e) {

  if (e.key === "ArrowLeft") {
    moveLeft();
  }

  if (e.key === "ArrowRight") {
    moveRight();
  }

  if (e.key === "ArrowUp" || e.key === " ") {
    jump3D();
  }

});


// UPDATE
function update() {

  // AUTOMATIC RUN
  jat.position.z -= speed;

  // JUMP PHYSICS
  velocityY += gravity;
  jat.position.y += velocityY;

  if (jat.position.y <= 0) {

    jat.position.y = 0;
    velocityY = 0;
    jumping = false;
  }


  // ROTATE COINS
  coins.forEach(function(coin) {

    coin.rotation.y += 0.05;

  });


  // CAMERA FOLLOW
  camera.position.x +=
    (jat.position.x - camera.position.x) * 0.08;

  camera.position.z =
    jat.position.z + 8;

  camera.position.y = 4;

  camera.lookAt(
    jat.position.x,
    1,
    jat.position.z - 6
  );
}


// GAME LOOP
function animate() {

  requestAnimationFrame(animate);

  update();

  renderer.render(scene, camera);
}

animate();


// SCREEN RESIZE
window.addEventListener("resize", function() {

  camera.aspect =
    window.innerWidth / window.innerHeight;

  camera.updateProjectionMatrix();

  renderer.setSize(
    window.innerWidth,
    window.innerHeight
  );

});
window.shootBlaster = function() {

  const projectile = new THREE.Mesh(
    new THREE.SphereGeometry(0.25, 16, 16),
    new THREE.MeshBasicMaterial({
      color: 0x00ffff
    })
  );

  projectile.position.set(
    jat.position.x,
    jat.position.y + 1.5,
    jat.position.z - 2
  );

  scene.add(projectile);

  projectiles.push(projectile);

};