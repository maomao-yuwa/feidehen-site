(() => {
  'use strict';
  const canvas = document.querySelector('#game');
  const ctx = canvas.getContext('2d');
  const overlay = document.querySelector('#overlay');
  const overlayTitle = document.querySelector('#overlay-title');
  const overlayCopy = document.querySelector('#overlay-copy');
  const positionText = document.querySelector('#position');
  const progress = document.querySelector('#progress');
  const feedbackText = document.querySelector('#feedback');
  const W = 1280, H = 720;
  const DRAW_LEFT = -180, DRAW_RIGHT = 1640, DRAW_TOP = -180, DRAW_BOTTOM = 900;
  const PLAYER_SCREEN_X = 360, PLAYER_SCREEN_Y = H * .68;
  const START = 12 * 240, END = 44 * 240, SPEED = 240;
  const GAP = { start: 3350, end: 3460, inputStart: 3180, inputEnd: 3320 };
  const CLOTH = { start: 4570, end: 4800, inputStart: 4300, inputEnd: 4500 };
  const AWNING = { start: 8200, end: 8510, inputStart: 7930, inputEnd: 8130 };
  const SILL = { start: 10070, end: 10150, inputStart: 9870, inputEnd: 10010 };
  // The level diagram's terrain y values are shifted upward for the 720 px play view.
  const anchors = [[12, 548], [16, 554], [20, 565], [24, 577],
    [28, 571], [32, 561], [36, 559], [40, 565], [44, 573]];

  let mode = 'idle';
  let showContactGuide = false;
  let cameraZoom = .78;
  let x = START, rise = 0, vy = 0, elapsed = 0, stumble = 0;
  let slideStarted = -99, slideUntil = 0, sceneTime = 0;
  let message = '路会一直向前', messageUntil = 0;
  let gapChecked = false, clothChecked = false, awningChecked = false, sillChecked = false;
  let lastFrame = performance.now();

  function ground(wx) {
    const t = wx / SPEED;
    for (let i = 1; i < anchors.length; i++) {
      if (t <= anchors[i][0]) {
        const [t0, y0] = anchors[i - 1], [t1, y1] = anchors[i];
        return y0 + (y1 - y0) * Math.max(0, (t - t0) / (t1 - t0));
      }
    }
    return anchors.at(-1)[1];
  }
  function trough(wx) {
    if (wx < GAP.start || wx > GAP.end) return 0;
    const u = (wx - GAP.start) / (GAP.end - GAP.start);
    return Math.sin(Math.PI * u) * 18;
  }
  function screen(wx) { return wx - (x - 360); }
  function say(text, duration = 1.55) { message = text; messageUntil = elapsed + duration; }
  function reset(from = START) {
    x = from; rise = 0; vy = 0; elapsed = 0; stumble = 0;
    slideStarted = -99; slideUntil = 0; sceneTime = 0;
    gapChecked = false; clothChecked = false; awningChecked = false; sillChecked = false;
    message = '路会一直向前'; messageUntil = 0;
    mode = 'idle';
    positionText.textContent = `${(x / SPEED).toFixed(1)} 秒位置`;
    progress.style.width = `${((x - START) / (END - START) * 100).toFixed(1)}%`;
    feedbackText.textContent = message;
    render();
  }
  function start(from = START) {
    reset(from); mode = 'playing'; overlay.classList.add('hidden');
    say(from === START ? '留意前面的浅沟' : '新段从石桥开始', 2.2);
  }
  function finish() {
    mode = 'complete';
    overlayTitle.textContent = '这段路跑完了';
    overlayCopy.textContent = '这只是 12—44 秒的测试段。正式游戏会继续往前走。';
    document.querySelector('#start').textContent = '再跑一次';
    overlay.classList.remove('hidden');
  }
  function jump() {
    if (mode !== 'playing' || rise > 0 || vy > 0 || elapsed < 0.08) return;
    vy = 600;
    rise = 1;
    if (x >= GAP.inputStart && x <= GAP.inputEnd) say('起跳，越过浅沟', 1.2);
    else if (x >= SILL.inputStart && x <= SILL.inputEnd) say('起跳，越过小石槛', 1.2);
    else say('瓦猫跳起来了', 1.0);
  }
  function slide() {
    // A slide is one action: repeated input must not restart its entry animation.
    if (mode !== 'playing' || rise > 1 || x < slideUntil) return;
    slideStarted = elapsed;
    slideUntil = x >= CLOTH.inputStart && x <= CLOTH.inputEnd
      ? CLOTH.end + 42 : x >= AWNING.inputStart && x <= AWNING.inputEnd
        ? AWNING.end + 42 : x + SPEED * 0.58;
    if (x >= CLOTH.inputStart && x <= CLOTH.inputEnd) say('俯身，滑过晒布', 1.25);
    else if (x >= AWNING.inputStart && x <= AWNING.inputEnd) say('俯身，滑过布篷', 1.25);
    else say('瓦猫俯身滑行', 0.9);
  }
  function slideBlend() {
    if (x >= slideUntil || mode === 'idle') return 0;
    const enter = Math.min(1, (elapsed - slideStarted) / 0.15);
    const leave = Math.min(1, Math.max(0, (slideUntil - x) / 38));
    return Math.max(0, Math.min(enter, leave));
  }
  function update(dt) {
    sceneTime += dt;
    if (mode !== 'playing') return;
    elapsed += dt;
    const oldX = x;
    x = Math.min(END, x + SPEED * (stumble > 0 ? 0.34 : 1) * dt);
    stumble = Math.max(0, stumble - dt);
    if (rise > 0 || vy > 0) {
      rise += vy * dt;
      vy -= 900 * dt;
      if (rise <= 0) { rise = 0; vy = 0; }
    }
    if (!gapChecked && oldX < GAP.start && x >= GAP.start) {
      gapChecked = true;
      if (rise < 18) { stumble = 0.42; say('踩到浅槽，溅起一点水花', 1.45); }
      else say('跳过去了', 1.2);
    }
    if (!clothChecked && oldX + 31 < CLOTH.start && x + 31 >= CLOTH.start) {
      clothChecked = true;
      if (slideBlend() < 0.9) { stumble = 0.42; say('碰到了布，轻轻一顿', 1.45); }
      else say('顺利滑过晒布', 1.2);
    }
    if (!awningChecked && oldX + 31 < AWNING.start && x + 31 >= AWNING.start) {
      awningChecked = true;
      if (slideBlend() < 0.9) { stumble = 0.42; say('碰到布篷，轻轻一顿', 1.45); }
      else say('顺利滑过布篷', 1.2);
    }
    if (!sillChecked && oldX + 31 < SILL.start && x + 31 >= SILL.start) {
      sillChecked = true;
      if (rise < 34) { stumble = 0.42; say('绊到小石槛，轻轻一顿', 1.45); }
      else say('跳过小石槛了', 1.2);
    }
    if (elapsed >= messageUntil) message = '路会一直向前';
    positionText.textContent = `${(x / SPEED).toFixed(1)} 秒位置`;
    progress.style.width = `${((x - START) / (END - START) * 100).toFixed(1)}%`;
    feedbackText.textContent = message;
    if (x >= END) finish();
  }

  function roundRect(px, py, pw, ph, radius, fill, stroke, lineWidth = 1) {
    ctx.beginPath(); ctx.roundRect(px, py, pw, ph, radius);
    if (fill) { ctx.fillStyle = fill; ctx.fill(); }
    if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = lineWidth; ctx.stroke(); }
  }
  function label(text, px, py, tint = '#ffe0a2') {
    ctx.font = '700 19px sans-serif';
    const width = ctx.measureText(text).width + 23;
    roundRect(px, py - 25, width, 33, 8, '#102438d9', tint, 1.5);
    ctx.fillStyle = tint; ctx.fillText(text, px + 11, py - 2);
  }
  function drawCloud(cx, cy, scale, opacity) {
    ctx.save(); ctx.globalAlpha = opacity; ctx.fillStyle = '#f3afd3';
    ctx.beginPath();
    ctx.ellipse(cx, cy, 105 * scale, 27 * scale, 0, 0, Math.PI * 2);
    ctx.ellipse(cx - 45 * scale, cy - 13 * scale, 50 * scale, 25 * scale, 0, 0, Math.PI * 2);
    ctx.ellipse(cx + 35 * scale, cy - 16 * scale, 60 * scale, 29 * scale, 0, 0, Math.PI * 2);
    ctx.fill(); ctx.restore();
  }
  function background() {
    const sky = ctx.createLinearGradient(0, 0, 0, 640);
    sky.addColorStop(0, '#514b95'); sky.addColorStop(.54, '#b984bb'); sky.addColorStop(1, '#f0b085');
    ctx.fillStyle = sky; ctx.fillRect(DRAW_LEFT, DRAW_TOP, DRAW_RIGHT - DRAW_LEFT, DRAW_BOTTOM - DRAW_TOP);
    for (let i = 0; i < 6; i++) {
      const px = ((i * 290 + 80 - (x - START) * 0.13 + sceneTime * (i % 2 ? 2.8 : 4.2)) % 1740 + 1740) % 1740 - 220;
      drawCloud(px, 125 + (i % 3) * 48, .5 + (i % 2) * .24, .16 + (i % 3) * .05);
    }
    ctx.fillStyle = '#7b77a9';
    ctx.beginPath(); ctx.moveTo(DRAW_LEFT, 425);
    for (let sx = DRAW_LEFT; sx <= DRAW_RIGHT; sx += 80) {
      ctx.lineTo(sx, 367 + Math.sin((sx + x * .12) * .005) * 27 + Math.cos((sx + x * .12) * .013) * 13);
    }
    ctx.lineTo(DRAW_RIGHT, DRAW_BOTTOM); ctx.lineTo(DRAW_LEFT, DRAW_BOTTOM); ctx.fill();
    const midOffset = (x - START) * .42;
    for (let i = -4; i < 20; i++) {
      const px = i * 125 + 52 - midOffset % 125;
      const roof = 425 + ((i * 13 + 9) % 4) * 22;
      ctx.fillStyle = i % 3 === 0 ? '#504c7b' : '#5a5b85';
      ctx.fillRect(px, roof, 93 + (i % 2) * 28, DRAW_BOTTOM - roof);
      ctx.fillStyle = '#a56b83'; ctx.fillRect(px - 6, roof - 13, 107 + (i % 2) * 28, 15);
      ctx.fillStyle = '#ffc780a0';
      ctx.fillRect(px + 22, roof + 33, 10, 20);
      if (i % 3 !== 1) ctx.fillRect(px + 66, roof + 60, 9, 18);
    }
  }
  function architecture() {
    const wallStart = screen(3910), wallEnd = screen(5220);
    if (wallEnd > DRAW_LEFT && wallStart < DRAW_RIGHT) {
      ctx.fillStyle = '#aa6665';
      ctx.fillRect(Math.max(DRAW_LEFT, wallStart), 350, Math.min(DRAW_RIGHT, wallEnd) - Math.max(DRAW_LEFT, wallStart), DRAW_BOTTOM - 350);
      ctx.fillStyle = '#304d65'; ctx.fillRect(Math.max(DRAW_LEFT, wallStart), 333, Math.min(DRAW_RIGHT, wallEnd) - Math.max(DRAW_LEFT, wallStart), 19);
      for (let wx = 4060; wx < 5200; wx += 360) {
        const sx = screen(wx);
        if (sx > DRAW_LEFT - 100 && sx < DRAW_RIGHT + 60) {
          roundRect(sx, 384, 88, 84, 5, '#f3bc79', '#604b61', 6);
          ctx.fillStyle = '#855b61'; ctx.fillRect(sx + 34, 384, 8, 84);
        }
      }
    }
    const stallX = screen(5200);
    if (stallX > DRAW_LEFT - 350 && stallX < DRAW_RIGHT + 100) {
      roundRect(stallX, 350, 250, 170, 7, '#864c55', '#f0af77', 5);
      ctx.fillStyle = '#e4ac73'; ctx.fillRect(stallX - 8, 332, 266, 25);
      ctx.fillStyle = '#fee0a3'; ctx.fillRect(stallX + 50, 384, 98, 76);
      roundRect(stallX + 115, 503, 94, 32, 4, '#493c51', '#e6b97c', 2);
      ctx.fillStyle = '#ffc57f';
      ctx.beginPath(); ctx.arc(stallX + 165, 496, 14 + Math.sin(sceneTime * 2) * 2, 0, Math.PI * 2); ctx.fill();
    }
    const laneLeft = screen(6500), laneRight = screen(7500);
    if (laneRight > DRAW_LEFT && laneLeft < DRAW_RIGHT) {
      const left = Math.max(DRAW_LEFT, laneLeft), right = Math.min(DRAW_RIGHT, laneRight);
      ctx.fillStyle = '#8a7473'; ctx.fillRect(left, 449, right - left, DRAW_BOTTOM - 449);
      ctx.fillStyle = '#526473'; ctx.fillRect(left, 435, right - left, 17);
      for (const wx of [6630, 7080, 7370]) {
        const sx = screen(wx);
        if (sx > DRAW_LEFT - 130 && sx < DRAW_RIGHT + 80) {
          roundRect(sx, 482, 89, 79, 12, '#b49a81', '#586878', 4);
          ctx.fillStyle = '#edbd85'; ctx.fillRect(sx + 27, 498, 27, 43);
        }
      }
    }
    const alleyLeft = screen(7770), alleyRight = screen(8650);
    if (alleyRight > DRAW_LEFT && alleyLeft < DRAW_RIGHT) {
      const left = Math.max(DRAW_LEFT, alleyLeft), right = Math.min(DRAW_RIGHT, alleyRight);
      ctx.fillStyle = '#756173'; ctx.fillRect(left, 382, right - left, DRAW_BOTTOM - 382);
      ctx.fillStyle = '#355b69'; ctx.fillRect(left, 363, right - left, 21);
      for (const wx of [7840, 8490]) {
        const sx = screen(wx);
        if (sx > DRAW_LEFT - 110 && sx < DRAW_RIGHT + 60) {
          roundRect(sx, 415, 89, 95, 12, '#e7ac78', '#4e5567', 5);
          ctx.fillStyle = '#895e61'; ctx.fillRect(sx + 37, 415, 8, 95);
        }
      }
      const lamp = screen(8610);
      if (lamp > DRAW_LEFT - 80 && lamp < DRAW_RIGHT + 50) {
        ctx.fillStyle = '#edc680'; ctx.fillRect(lamp, 392, 36, 48);
        ctx.fillStyle = '#ffcf89'; ctx.beginPath(); ctx.arc(lamp+18, 418, 29+Math.sin(sceneTime*2)*2,0,Math.PI*2);ctx.fill();
      }
    }
    const rice = screen(8900);
    if (rice > DRAW_LEFT - 480 && rice < DRAW_RIGHT + 80) {
      roundRect(rice, 368, 410, 178, 9, '#64717a', '#e1ae79', 5);
      ctx.fillStyle = '#294458'; ctx.fillRect(rice-10, 351, 430, 20);
      roundRect(rice+54, 398, 222, 105, 8, '#f4c58b', '#35505e', 6);
      ctx.fillStyle = '#684d55'; ctx.fillRect(rice+54, 475, 222, 28);
      roundRect(rice+306, 409, 69, 76, 6, '#233f4e', '#e8bf88', 3);
      ctx.fillStyle = '#ffe0ae'; ctx.font = '700 22px sans-serif'; ctx.fillText('米线',rice+310,456);
      ctx.strokeStyle='#f8e2c2';ctx.lineWidth=3;
      for (const dx of [110,150,190]) {
        ctx.beginPath();ctx.ellipse(rice+dx,475,19,7,0,0,Math.PI*2);ctx.stroke();
      }
    }
    const bakery = screen(9740);
    if (bakery > DRAW_LEFT - 700 && bakery < DRAW_RIGHT + 90) {
      roundRect(bakery, 365, 610, 202, 9, '#a8796d', '#e5b586', 5);
      ctx.fillStyle = '#496272';ctx.fillRect(bakery-9,343,628,24);
      roundRect(bakery+75,402,267,122,8,'#f5c18a','#735969',6);
      ctx.fillStyle='#8c6161';ctx.fillRect(bakery+75,488,267,36);
      for (const dx of [119,172,225,278]) {
        ctx.fillStyle='#d98559';ctx.beginPath();ctx.ellipse(bakery+dx,483,20,10,0,0,Math.PI*2);ctx.fill();
      }
      roundRect(bakery+392,405,146,111,8,'#5c5a67','#f1c18e',5);
      ctx.fillStyle='#ffe4b1';ctx.font='700 22px sans-serif';ctx.fillText('鲜花饼',bakery+417,468);
    }
  }
  function tree() {
    const sx = screen(4150), base = ground(4150);
    if (sx < DRAW_LEFT - 300 || sx > DRAW_RIGHT + 300) return;
    ctx.strokeStyle = '#353c54'; ctx.lineCap = 'round'; ctx.lineWidth = 25;
    ctx.beginPath(); ctx.moveTo(sx, base); ctx.quadraticCurveTo(sx - 6, base - 150, sx + 30, base - 258); ctx.stroke();
    ctx.save(); ctx.translate(sx + 30, base - 253); ctx.rotate(Math.sin(sceneTime * 1.2) * .018);
    ctx.fillStyle = '#273b50';
    for (const [dx, dy, rx, ry] of [[-80,-24,125,48],[25,-41,122,52],[105,-9,88,42],[-10,-73,95,43]]) {
      ctx.beginPath(); ctx.ellipse(dx, dy, rx, ry, 0, 0, Math.PI * 2); ctx.fill();
    }
    ctx.fillStyle = '#456872';
    for (const [dx,dy] of [[-100,-20],[-15,-87],[40,-53],[113,-14]]) {
      ctx.beginPath(); ctx.ellipse(dx,dy,25,13,-.2,0,Math.PI*2); ctx.fill();
    }
    ctx.restore();
  }
  function grove() {
    for (const [wx,height,shape] of [[6860,197,0],[7420,230,1]]) {
      const sx = screen(wx), base = ground(wx);
      if (sx < DRAW_LEFT - 300 || sx > DRAW_RIGHT + 300) continue;
      ctx.strokeStyle = '#344556'; ctx.lineWidth = shape ? 25 : 18; ctx.lineCap = 'round';
      ctx.beginPath(); ctx.moveTo(sx,base);ctx.quadraticCurveTo(sx - 12,base - height*.55,sx + 15,base - height);ctx.stroke();
      ctx.save();ctx.translate(sx + 15,base - height);ctx.rotate(Math.sin(sceneTime*.95 + shape*1.8)*.015);
      ctx.fillStyle = shape ? '#284757' : '#2e5360';
      for (const [dx,dy,rx,ry] of shape ? [[-81,2,106,43],[14,-35,130,52],[109,0,94,39]] : [[-63,-10,91,38],[28,-27,110,47],[95,0,69,32]]) {
        ctx.beginPath();ctx.ellipse(dx,dy,rx,ry,0,0,Math.PI*2);ctx.fill();
      }
      ctx.restore();
    }
  }
  function groundShape() {
    const camera = x - 360;
    ctx.beginPath(); ctx.moveTo(DRAW_LEFT, DRAW_BOTTOM);
    for (let sx = DRAW_LEFT; sx <= DRAW_RIGHT; sx += 12) {
      const wx = camera + sx; ctx.lineTo(sx, ground(wx) + trough(wx));
    }
    ctx.lineTo(DRAW_RIGHT, DRAW_BOTTOM); ctx.closePath();
    ctx.fillStyle = '#203f4d'; ctx.fill();
    ctx.beginPath();
    for (let sx = DRAW_LEFT; sx <= DRAW_RIGHT; sx += 12) {
      const wx = camera + sx; const y = ground(wx) + trough(wx);
      if (sx === DRAW_LEFT) ctx.moveTo(sx, y); else ctx.lineTo(sx, y);
    }
    ctx.strokeStyle = '#70d6c7'; ctx.lineWidth = 7; ctx.stroke();
    for (const [a,b] of [
      [GAP.inputStart,GAP.inputEnd],[CLOTH.inputStart,CLOTH.inputEnd],
      [AWNING.inputStart,AWNING.inputEnd],[SILL.inputStart,SILL.inputEnd]
    ]) {
      const left = screen(a), right = screen(b);
      if (right < DRAW_LEFT || left > DRAW_RIGHT) continue;
      ctx.fillStyle = '#ffdc8540'; ctx.fillRect(left, ground(a) - 8, right - left, 12);
    }
  }
  function water() {
    const left = screen(GAP.start), right = screen(GAP.end);
    if (right < DRAW_LEFT || left > DRAW_RIGHT) return;
    const y = ground(GAP.start) + 14;
    ctx.fillStyle = '#327c9b'; ctx.fillRect(left, y, right - left, 26);
    ctx.strokeStyle = '#a7e8ec'; ctx.lineWidth = 2;
    for (let i = 0; i < 5; i++) {
      const px = left + ((i * 40 + sceneTime * 34) % Math.max(1, right - left));
      ctx.beginPath(); ctx.moveTo(px, y + 7 + i % 2 * 7); ctx.lineTo(px + 17, y + 7 + i % 2 * 7); ctx.stroke();
    }
    if (left > 440) label('浅沟 · 点按跳', left - 8, ground(GAP.start) - 60);
  }
  function bridge() {
    const left = screen(5930), right = screen(6330);
    if (right < DRAW_LEFT || left > DRAW_RIGHT) return;
    const level = ground(6130);
    ctx.fillStyle = '#34718b';ctx.fillRect(left,level + 21,right - left,80);
    ctx.strokeStyle = '#81cdd4';ctx.lineWidth = 2;
    for (let k=0;k<4;k++) {
      const sx=left + ((k*104 + sceneTime*39)%(right-left));
      ctx.beginPath();ctx.moveTo(sx,level+39+k%2*16);ctx.lineTo(sx+35,level+39+k%2*16);ctx.stroke();
    }
    ctx.fillStyle='#b7a182';ctx.fillRect(left,level-2,right-left,12);
    ctx.strokeStyle='#d9be91';ctx.lineWidth=5;
    ctx.beginPath();ctx.moveTo(left+13,level-55);ctx.lineTo(right-13,level-55);ctx.stroke();
    for (const px of [left+22,left+105,right-105,right-22]) {
      ctx.fillStyle='#a18b73';ctx.fillRect(px,level-54,12,54);
    }
    label('短石桥 · 桥下流水',Math.max(DRAW_LEFT+8,left+155),level-75,'#cee6df');
  }
  function cloth() {
    const left = screen(CLOTH.start), right = screen(CLOTH.end);
    if (right < DRAW_LEFT || left > DRAW_RIGHT) return;
    const top = ground(CLOTH.start) - 132;
    const bottom = ground(CLOTH.start) - 52;
    ctx.strokeStyle = '#edc487'; ctx.lineWidth = 4;
    ctx.beginPath(); ctx.moveTo(left, top - 12); ctx.lineTo(right, top - 12); ctx.stroke();
    ctx.fillStyle = '#c57465'; ctx.strokeStyle = '#f0bd85'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(left, top); ctx.lineTo(right, top);
    for (let i = 8; i >= 0; i--) {
      const sx = left + (right - left) * i / 8;
      ctx.lineTo(sx, bottom + Math.sin(sceneTime * 2.1 + i * .7) * 4);
    }
    ctx.closePath(); ctx.fill(); ctx.stroke();
    label('低晒布 · 俯身通过', Math.max(DRAW_LEFT+8,left), top - 25);
  }
  function awning() {
    const left=screen(AWNING.start),right=screen(AWNING.end);
    if (right<DRAW_LEFT || left>DRAW_RIGHT) return;
    const top=ground(AWNING.start)-146, bottom=ground(AWNING.start)-52;
    ctx.strokeStyle='#f1c692';ctx.lineWidth=4;
    ctx.beginPath();ctx.moveTo(left-24,top-13);ctx.lineTo(right+24,top-13);ctx.stroke();
    ctx.fillStyle='#a97979';ctx.strokeStyle='#f1c692';ctx.lineWidth=3;
    ctx.beginPath();ctx.moveTo(left,top);ctx.lineTo(right,top);
    for(let i=10;i>=0;i--){const sx=left+(right-left)*i/10;ctx.lineTo(sx,bottom+Math.sin(sceneTime*1.8+i*.6)*3);}
    ctx.closePath();ctx.fill();ctx.stroke();
    ctx.strokeStyle='#e9aa79';ctx.lineWidth=6;
    for(let i=1;i<5;i++){const sx=left+(right-left)*i/5;ctx.beginPath();ctx.moveTo(sx,top+5);ctx.lineTo(sx,bottom-2);ctx.stroke();}
    label('低布篷 · 俯身通过',Math.max(DRAW_LEFT+8,left),top-27);
  }
  function sill() {
    const left=screen(SILL.start),right=screen(SILL.end);
    if(right<DRAW_LEFT || left>DRAW_RIGHT)return;
    const y=ground(SILL.start);
    roundRect(left,y-34,right-left,36,4,'#a69683','#f2ce9b',3);
    if (left > 440) label('小石槛 · 点按跳',left-25,y-72);
  }
  function smoke() {
    const sx = screen(5360), sy = ground(5360) - 125;
    if (sx >= DRAW_LEFT - 100 && sx <= DRAW_RIGHT + 100) {
      ctx.save(); ctx.lineCap = 'round';
      for (let i = 0; i < 3; i++) {
        const shift = Math.sin(sceneTime * .8 + i * 2.4) * 12;
        ctx.strokeStyle = `rgba(245,224,193,${.20 - i * .035})`; ctx.lineWidth = 13 - i * 2;
        ctx.beginPath(); ctx.moveTo(sx + i * 14, sy);
        ctx.bezierCurveTo(sx - 25 + shift, sy - 40, sx + 36 + shift, sy - 78, sx - 4 + shift, sy - 132);
        ctx.stroke();
      }
      ctx.restore();
    }
    const rice=screen(9060),riceY=ground(9060)-139;
    if(rice>DRAW_LEFT-80 && rice<DRAW_RIGHT+80){
      ctx.save();ctx.strokeStyle='rgba(244,225,196,.30)';ctx.lineWidth=7;ctx.lineCap='round';
      for(let i=0;i<3;i++){
        const sx=rice+i*31,flow=Math.sin(sceneTime*1.1+i)*11;
        ctx.beginPath();ctx.moveTo(sx,riceY);ctx.bezierCurveTo(sx-13+flow,riceY-33,sx+16+flow,riceY-60,sx+flow,riceY-91);ctx.stroke();
      }
      ctx.restore();
    }
  }
  function character() {
    const floor = ground(x) + (rise > 0 ? 0 : trough(x));
    const landingFloor = ground(x) + trough(x);
    const sx = 360, blend = slideBlend();
    ctx.save();
    ctx.fillStyle = `rgba(22,29,51,${rise > 0 ? .22 : .42})`;
    ctx.beginPath(); ctx.ellipse(sx, landingFloor + 4, Math.max(26, 56 - rise * .14), 11, 0, 0, Math.PI * 2); ctx.fill();
    ctx.translate(sx, floor - rise);
    ctx.scale(1 + blend * .16, 1 - blend * .62);
    const lampNear = Math.max(0, 1 - Math.abs(x - 5260) / 390);
    const body = lampNear > .22 ? '#dcc3a0' : '#c4b8ad';
    const outline = '#384554';
    ctx.strokeStyle = outline; ctx.lineWidth = 5; ctx.lineJoin = 'round'; ctx.lineCap = 'round';
    // The whitebox silhouette keeps the defining roof-cat mouth, ears and curled tail.
    ctx.beginPath(); ctx.moveTo(-33,-52); ctx.bezierCurveTo(-70,-75,-71,-40,-59,-30);
    ctx.bezierCurveTo(-47,-18,-43,-45,-55,-44); ctx.stroke();
    const stride = rise > 0 ? 0 : blend > .2 ? 0 : Math.sin(sceneTime * 18) * 12;
    ctx.fillStyle = body;
    for (const [px,offset] of [[-24,stride],[16,-stride]]) {
      ctx.beginPath(); ctx.ellipse(px + offset * .45,-17,14,21,offset * .015,0,Math.PI*2); ctx.fill(); ctx.stroke();
    }
    ctx.beginPath(); ctx.ellipse(-10,-55,47,33,-.08,0,Math.PI*2); ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(1,-75);ctx.lineTo(5,-111);ctx.lineTo(25,-91);
    ctx.lineTo(37,-113);ctx.lineTo(53,-91);ctx.lineTo(47,-64);ctx.closePath();ctx.fill();ctx.stroke();
    ctx.beginPath(); ctx.ellipse(28,-62,32,29,-.06,0,Math.PI*2); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#3a3b4b';
    ctx.beginPath(); ctx.ellipse(49,-53,23,14,-.1,0,Math.PI*2); ctx.fill();
    ctx.fillStyle = '#f4ddbe';
    ctx.beginPath(); ctx.moveTo(31,-48);ctx.lineTo(38,-38);ctx.lineTo(42,-49);ctx.closePath();ctx.fill();
    ctx.beginPath(); ctx.moveTo(47,-48);ctx.lineTo(53,-38);ctx.lineTo(56,-50);ctx.closePath();ctx.fill();
    ctx.fillStyle = '#263743';
    ctx.beginPath(); ctx.arc(23,-75,4,0,Math.PI*2);ctx.arc(43,-76,4,0,Math.PI*2);ctx.fill();
    if (lampNear > .05) {
      ctx.strokeStyle = `rgba(255,196,104,${lampNear * .75})`; ctx.lineWidth = 5;
      ctx.beginPath();ctx.arc(5,-62,48,-2.15,.8);ctx.stroke();
    }
    ctx.restore();
  }
  function contactGuide() {
    if (!showContactGuide) return;
    const visibleStart = Math.max(START, x - 360 + DRAW_LEFT);
    const visibleEnd = Math.min(END, x - 360 + DRAW_RIGHT);
    ctx.save();
    ctx.lineJoin = 'round';
    ctx.lineCap = 'round';
    for (const [color, width] of [['#14384c', 9], ['#a7f0d8', 4]]) {
      ctx.strokeStyle = color;
      ctx.lineWidth = width;
      ctx.setLineDash(color === '#a7f0d8' ? [12, 9] : []);
      ctx.beginPath();
      for (let wx = visibleStart; wx <= visibleEnd + 10; wx += 10) {
        const pointX = Math.min(wx, visibleEnd);
        const pointY = ground(pointX) + trough(pointX);
        if (wx === visibleStart) ctx.moveTo(screen(pointX), pointY);
        else ctx.lineTo(screen(pointX), pointY);
      }
      ctx.stroke();
    }
    ctx.setLineDash([]);
    const landingY = ground(x) + trough(x);
    ctx.fillStyle = '#ffda91';
    ctx.strokeStyle = '#173a4d';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.arc(360, landingY, 8, 0, Math.PI * 2);
    ctx.fill(); ctx.stroke();
    if (rise > 0) {
      ctx.strokeStyle = '#ffda91';
      ctx.lineWidth = 2;
      ctx.setLineDash([5, 6]);
      ctx.beginPath();
      ctx.moveTo(360, ground(x) - rise);
      ctx.lineTo(360, landingY);
      ctx.stroke();
    }
    ctx.restore();
  }
  function render() {
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.clearRect(0, 0, W, H);
    ctx.save();
    const originalViewBlend = (cameraZoom - .78) / .22;
    const playerScreenY = PLAYER_SCREEN_Y + originalViewBlend * (ground(x) - PLAYER_SCREEN_Y);
    ctx.translate(PLAYER_SCREEN_X - cameraZoom * 360, playerScreenY - cameraZoom * ground(x));
    ctx.scale(cameraZoom, cameraZoom);
    background(); architecture(); tree(); grove(); groundShape(); water(); bridge(); cloth(); awning(); sill(); smoke(); character(); contactGuide();
    ctx.restore();
    ctx.fillStyle = '#10283bc4'; ctx.fillRect(0, 0, W, 47);
    ctx.fillStyle = '#f4e5d3'; ctx.font = '700 19px sans-serif';
    ctx.fillText('街巷烟火 · 路线 12—44 秒', 24, 31);
    ctx.font = '16px sans-serif'; ctx.fillStyle = '#c3d7d7';
    ctx.fillText('树 / 云 / 水 / 布 / 烟：运动示意', 905, 31);
  }
  function frame(now) {
    const dt = Math.min(.04, Math.max(0, (now - lastFrame) / 1000));
    lastFrame = now; update(dt); render(); requestAnimationFrame(frame);
  }

  document.querySelector('#start').addEventListener('click', () => start());
  document.querySelector('#restart').addEventListener('click', () => start());
  document.querySelector('#added').addEventListener('click', () => start(24 * SPEED));
  document.querySelector('#jump').addEventListener('click', jump);
  document.querySelector('#slide').addEventListener('click', slide);
  document.querySelector('#contact-guide').addEventListener('click', event => {
    showContactGuide = !showContactGuide;
    event.currentTarget.setAttribute('aria-pressed', String(showContactGuide));
    event.currentTarget.textContent = showContactGuide ? '隐藏落脚线' : '显示落脚线';
  });
  document.querySelector('#camera-zoom').addEventListener('input', event => {
    cameraZoom = Number(event.currentTarget.value);
    document.querySelector('#camera-value').value = `${cameraZoom.toFixed(2)}×`;
    render();
  });
  document.addEventListener('keydown', event => {
    if (event.code === 'Space' || event.code === 'ArrowUp') {
      event.preventDefault();
      if (!event.repeat) jump();
    }
    if (event.code === 'ArrowDown' || event.code === 'KeyS') {
      event.preventDefault();
      if (!event.repeat) slide();
    }
  });
  let touchStart = null;
  canvas.addEventListener('pointerdown', event => {
    if (mode !== 'playing') return;
    canvas.setPointerCapture(event.pointerId);
    touchStart = { x: event.clientX, y: event.clientY, id: event.pointerId };
  });
  canvas.addEventListener('pointerup', event => {
    if (!touchStart || touchStart.id !== event.pointerId) return;
    const dy = event.clientY - touchStart.y;
    if (dy > 35) slide(); else if (Math.abs(dy) < 35) jump();
    touchStart = null;
  });
  canvas.addEventListener('pointercancel', () => { touchStart = null; });
  reset(); requestAnimationFrame(frame);
})();
