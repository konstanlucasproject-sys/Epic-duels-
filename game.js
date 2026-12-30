(() => {
  const canvas = document.getElementById("arena");
  const ctx = canvas.getContext("2d");
  const message = document.getElementById("message");
  const powerLabel = document.getElementById("power");
  const playerBar = document.getElementById("player-health");
  const enemyBar = document.getElementById("enemy-health");
  const result = document.getElementById("result");
  const W = canvas.width, H = canvas.height;
  const ground = 430;
  const gravity = 0.22;

  let playerHp, enemyHp, round, turn, projectile, aiming, aimPoint, gameOver, botTimer;
  const player = { x: 150, y: ground - 8, color: "#25c7f2" };
  const enemy = { x: 750, y: ground - 8, color: "#ff6478" };

  function reset() {
    playerHp = enemyHp = 100;
    round = 1;
    turn = "player";
    projectile = null;
    aiming = false;
    aimPoint = null;
    gameOver = false;
    botTimer = 0;
    result.classList.add("hidden");
    message.textContent = "Drag from your archer to aim. Release to shoot!";
    updateHud();
    draw();
  }

  function updateHud() {
    playerBar.style.width = Math.max(0, playerHp) + "%";
    enemyBar.style.width = Math.max(0, enemyHp) + "%";
    document.getElementById("round").textContent = String(round).padStart(2, "0");
  }

  function line(x1, y1, x2, y2, color, width) {
    ctx.strokeStyle = color; ctx.lineWidth = width; ctx.lineCap = "round";
    ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke();
  }

  function drawArcher(x, y, color, facing) {
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(facing, 1);
    // shadow
    ctx.fillStyle = "#29465b44"; ctx.beginPath(); ctx.ellipse(0, 3, 43, 9, 0, 0, Math.PI * 2); ctx.fill();
    // legs
    line(-9, -34, -17, -3, "#24334e", 12);
    line(10, -34, 20, -3, "#24334e", 12);
    // body
    ctx.fillStyle = color; ctx.beginPath(); ctx.roundRect(-20, -86, 40, 58, 12); ctx.fill();
    ctx.fillStyle = "#ffffff30"; ctx.fillRect(-12, -79, 7, 42);
    // head and helmet
    ctx.fillStyle = "#f4c49b"; ctx.beginPath(); ctx.arc(0, -104, 20, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = color; ctx.beginPath(); ctx.arc(0, -111, 21, Math.PI, Math.PI * 2); ctx.fill();
    ctx.fillRect(-21, -112, 42, 8);
    // eye
    ctx.fillStyle = "#18233b"; ctx.beginPath(); ctx.arc(9, -104, 2.8, 0, Math.PI * 2); ctx.fill();
    // bow
    ctx.strokeStyle = "#75462e"; ctx.lineWidth = 5; ctx.beginPath();
    ctx.arc(30, -70, 32, -1.15, 1.15); ctx.stroke();
    line(14, -99, 14, -41, "#f5e8cb", 1.5);
    ctx.restore();
  }

  function drawBackground() {
    const sky = ctx.createLinearGradient(0, 0, 0, H);
    sky.addColorStop(0, "#83d7f0"); sky.addColorStop(.68, "#d5eff0"); sky.addColorStop(1, "#f4d9a1");
    ctx.fillStyle = sky; ctx.fillRect(0, 0, W, H);
    // distant hills
    ctx.fillStyle = "#8fc6a7";
    ctx.beginPath(); ctx.moveTo(0, 340); ctx.quadraticCurveTo(180, 230, 340, 340); ctx.quadraticCurveTo(520, 245, 700, 330); ctx.quadraticCurveTo(810, 260, 900, 325); ctx.lineTo(900, 450); ctx.lineTo(0, 450); ctx.fill();
    ctx.fillStyle = "#75b88f"; ctx.fillRect(0, ground, W, H - ground);
    ctx.fillStyle = "#5b9c77"; ctx.fillRect(0, ground, W, 8);
    // clouds
    ctx.fillStyle = "#ffffff88";
    [[170,85],[460,125],[710,72]].forEach(([x,y]) => {
      ctx.beginPath(); ctx.arc(x,y,20,0,Math.PI*2); ctx.arc(x+24,y-8,25,0,Math.PI*2); ctx.arc(x+50,y,18,0,Math.PI*2); ctx.fill();
    });
    // decorative grass
    for (let x = 20; x < W; x += 38) {
      line(x, ground + 8, x - 5, ground - 4, "#4e966c", 2);
      line(x + 4, ground + 8, x + 10, ground - 2, "#4e966c", 2);
    }
  }

  function drawTrajectory() {
    if (!aiming || !aimPoint) return;
    const dx = aimPoint.x - player.x, dy = aimPoint.y - (player.y - 72);
    const len = Math.hypot(dx, dy) || 1;
    const power = Math.min(100, Math.round(len / 3.2));
    powerLabel.textContent = power + "%";
    ctx.setLineDash([7, 9]); ctx.strokeStyle = "#ffffffc9"; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.moveTo(player.x + dx / len * 38, player.y - 72 + dy / len * 38);
    ctx.lineTo(aimPoint.x, aimPoint.y); ctx.stroke(); ctx.setLineDash([]);
    ctx.fillStyle = "#ffffff"; ctx.beginPath(); ctx.arc(aimPoint.x, aimPoint.y, 6, 0, Math.PI*2); ctx.fill();
  }

  function drawProjectile() {
    if (!projectile) return;
    ctx.save(); ctx.translate(projectile.x, projectile.y);
    ctx.rotate(Math.atan2(projectile.vy, projectile.vx));
    line(-24, 0, 20, 0, "#70452c", 4);
    ctx.fillStyle = "#e8edf5"; ctx.beginPath(); ctx.moveTo(26,0); ctx.lineTo(14,-6); ctx.lineTo(14,6); ctx.fill();
    ctx.fillStyle = "#ffda75"; ctx.beginPath(); ctx.moveTo(-20,0); ctx.lineTo(-29,-6); ctx.lineTo(-27,0); ctx.lineTo(-29,6); ctx.fill();
    ctx.restore();
  }

  function draw() {
    drawBackground();
    drawArcher(player.x, player.y, player.color, 1);
    drawArcher(enemy.x, enemy.y, enemy.color, -1);
    drawTrajectory();
    drawProjectile();
  }

  function canvasPoint(event) {
    const r = canvas.getBoundingClientRect();
    return { x: (event.clientX - r.left) * W / r.width, y: (event.clientY - r.top) * H / r.height };
  }

  function shoot(from, to, owner, strength) {
    const dx = to.x - from.x, dy = to.y - from.y;
    const length = Math.hypot(dx, dy) || 1;
    const speed = Math.min(15, Math.max(5, strength || length / 18));
    projectile = {
      x: from.x, y: from.y,
      vx: dx / length * speed * (owner === "enemy" ? -1 : 1),
      vy: dy / length * speed,
      owner
    };
  }

  function playerShoot(point) {
    if (turn !== "player" || projectile || gameOver) return;
    const origin = { x: player.x + 28, y: player.y - 72 };
    const dx = point.x - origin.x, dy = point.y - origin.y;
    const len = Math.hypot(dx, dy);
    if (len < 20) return;
    shoot(origin, point, "player", Math.min(15, Math.max(5, len / 18)));
    turn = "flight";
    message.textContent = "Arrow away! 🎯";
    powerLabel.textContent = Math.min(100, Math.round(len / 3.2)) + "%";
    aiming = false;
  }

  function botShoot() {
    if (gameOver) return;
    const origin = { x: enemy.x - 28, y: enemy.y - 72 };
    const target = { x: player.x + 8, y: player.y - 58 + (Math.random() * 65 - 32) };
    shoot(origin, target, "enemy", 10 + Math.random() * 3);
    turn = "flight";
    message.textContent = "Rival is firing!";
  }

  function finishShot(hitX, hitY, owner) {
    if (owner === "player") {
      const damage = Math.max(12, Math.min(42, Math.round(44 - Math.abs(hitY - (enemy.y - 62)) * .18)));
      enemyHp = Math.max(0, enemyHp - damage);
      message.textContent = enemyHp ? "Direct hit! Rival takes " + damage + " damage." : "Bullseye! You win!";
    } else {
      const damage = Math.max(10, Math.min(38, Math.round(38 - Math.abs(hitY - (player.y - 62)) * .2)));
      playerHp = Math.max(0, playerHp - damage);
      message.textContent = playerHp ? "Ouch! You take " + damage + " damage." : "Your rival wins this duel.";
    }
    projectile = null;
    updateHud();
    if (enemyHp <= 0 || playerHp <= 0) {
      gameOver = true;
      document.getElementById("result-emoji").textContent = enemyHp <= 0 ? "🏆" : "💥";
      document.getElementById("result-title").textContent = enemyHp <= 0 ? "Victory!" : "Defeated";
      document.getElementById("result-copy").textContent = enemyHp <= 0 ? "You are the champion of this arena." : "Your rival got the better shot. Try again!";
      result.classList.remove("hidden");
      return;
    }
    if (owner === "player") {
      turn = "enemy";
      botTimer = 55;
    } else {
      turn = "player";
      round++;
      updateHud();
      message.textContent = "Your turn! Drag from your archer and release.";
      powerLabel.textContent = "0%";
    }
  }

  function update() {
    if (projectile) {
      projectile.x += projectile.vx;
      projectile.y += projectile.vy;
      projectile.vy += gravity;
      const target = projectile.owner === "player" ? enemy : player;
      const nearTarget = Math.hypot(projectile.x - target.x, projectile.y - (target.y - 62)) < 34;
      if (nearTarget) finishShot(projectile.x, projectile.y, projectile.owner);
      else if (projectile.x < -30 || projectile.x > W + 30 || projectile.y > H + 30 || projectile.y < -50) {
        const owner = projectile.owner;
        projectile = null;
        if (owner === "player") { turn = "enemy"; botTimer = 35; message.textContent = "Missed! Rival's turn."; }
        else { turn = "player"; round++; updateHud(); message.textContent = "The rival missed. Your turn!"; }
      }
    } else if (turn === "enemy" && !gameOver) {
      if (--botTimer <= 0) botShoot();
    }
  }

  function loop() {
    update();
    draw();
    requestAnimationFrame(loop);
  }

  canvas.addEventListener("pointerdown", (event) => {
    if (turn !== "player" || projectile || gameOver) return;
    const p = canvasPoint(event);
    const anchor = { x: player.x, y: player.y - 72 };
    if (Math.hypot(p.x - anchor.x, p.y - anchor.y) > 250 && p.x < 330) return;
    aiming = true; aimPoint = p; canvas.setPointerCapture(event.pointerId);
  });
  canvas.addEventListener("pointermove", (event) => {
    if (!aiming) return;
    aimPoint = canvasPoint(event);
  });
  canvas.addEventListener("pointerup", (event) => {
    if (!aiming) return;
    playerShoot(canvasPoint(event));
  });
  canvas.addEventListener("pointercancel", () => { aiming = false; aimPoint = null; });
  document.getElementById("restart").addEventListener("click", reset);
  document.getElementById("play-again").addEventListener("click", reset);
  reset();
  loop();
})();