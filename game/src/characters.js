// The characters, drawn by silhouette: Mira, the keeper's apprentice in
// her red scarf, and Barnaby the orange cat who keeps the chest warm.

const FLOOR_Y = 440;

// Mira walks on the floor line; her feet sit at y = 545.
export function miraFeetY() {
  return 545;
}

export function drawMira(ctx, state, time) {
  const x = state.miraX;
  const y = miraFeetY();
  const walking = state.miraWalking;
  const bob = walking ? Math.abs(Math.sin(time * 9)) * 4 : Math.sin(time * 1.6) * 1.5;
  const step = walking ? Math.sin(time * 9) * 7 : 0;
  const facing = state.miraFacing;

  ctx.save();
  ctx.translate(x, y - bob);
  ctx.scale(facing, 1);

  // Soft shadow on the floor.
  ctx.fillStyle = 'rgba(0, 0, 0, 0.3)';
  ctx.beginPath();
  ctx.ellipse(0, bob, 30, 7, 0, 0, Math.PI * 2);
  ctx.fill();

  // Boots and legs.
  ctx.fillStyle = '#3a2a1a';
  ctx.fillRect(-12 + step, -26, 9, 26);
  ctx.fillRect(3 - step, -26, 9, 26);
  ctx.fillRect(-14 + step, -6, 12, 6);
  ctx.fillRect(2 - step, -6, 12, 6);

  // Teal dress, flaring to the knees.
  ctx.fillStyle = '#2e6b6b';
  ctx.beginPath();
  ctx.moveTo(-13, -78);
  ctx.lineTo(13, -78);
  ctx.lineTo(24, -26);
  ctx.lineTo(-24, -26);
  ctx.closePath();
  ctx.fill();
  // Apron pocket and hem stitching.
  ctx.fillStyle = '#e8d9b0';
  ctx.fillRect(-8, -58, 16, 14);
  ctx.strokeStyle = 'rgba(232, 217, 176, 0.7)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(-22, -30);
  ctx.lineTo(22, -30);
  ctx.stroke();

  // Arms: one resting, one slightly raised when she walks.
  ctx.strokeStyle = '#2e6b6b';
  ctx.lineWidth = 8;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(-11, -72);
  ctx.lineTo(-17, -48);
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(11, -72);
  ctx.lineTo(walking ? 20 : 17, -50);
  ctx.stroke();

  // Head, hair bun and face.
  ctx.fillStyle = '#e8b98a';
  ctx.beginPath();
  ctx.arc(0, -96, 15, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#2a1a12';
  ctx.beginPath();
  ctx.arc(0, -100, 15, Math.PI, 0);
  ctx.fill();
  ctx.beginPath();
  ctx.arc(0, -112, 8, 0, Math.PI * 2);
  ctx.fill();
  // Eyes and a small smile, turned toward where she faces.
  ctx.fillStyle = '#1c1410';
  ctx.beginPath();
  ctx.arc(5, -97, 1.8, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = '#1c1410';
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.arc(4, -90, 4, 0.15 * Math.PI, 0.85 * Math.PI);
  ctx.stroke();

  // Her red scarf: the silhouette that reads across the room.
  ctx.fillStyle = '#b02e2e';
  ctx.beginPath();
  ctx.moveTo(-14, -86);
  ctx.quadraticCurveTo(0, -76, 14, -86);
  ctx.lineTo(12, -78);
  ctx.quadraticCurveTo(0, -70, -12, -78);
  ctx.closePath();
  ctx.fill();
  // Scarf tail fluttering behind her.
  const flutter = Math.sin(time * 3.2) * 3;
  ctx.beginPath();
  ctx.moveTo(-10, -82);
  ctx.quadraticCurveTo(-24, -70 + flutter, -30, -52 + flutter);
  ctx.lineTo(-22, -50 + flutter);
  ctx.quadraticCurveTo(-16, -66, -6, -78);
  ctx.closePath();
  ctx.fill();

  ctx.restore();
}

export function drawCat(ctx, state, time) {
  // Barnaby naps curled on the floor beside the chest, tail tip twitching.
  const x = 470;
  const y = 505;
  const breathe = Math.sin(time * 1.2) * 1.5;
  const twitch = Math.sin(time * 5) > 0.86 ? 4 : 0;

  ctx.save();
  ctx.translate(x, y);

  ctx.fillStyle = 'rgba(0, 0, 0, 0.3)';
  ctx.beginPath();
  ctx.ellipse(0, 8, 42, 6, 0, 0, Math.PI * 2);
  ctx.fill();

  // Tail curled around the body, tip twitching now and then.
  ctx.strokeStyle = '#c8742e';
  ctx.lineWidth = 8;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(30, 2);
  ctx.quadraticCurveTo(48, 6, 44, -10 - twitch);
  ctx.stroke();

  // Curled body.
  ctx.fillStyle = '#d87a30';
  ctx.beginPath();
  ctx.ellipse(0, 0, 38, 20 + breathe * 0.4, 0, 0, Math.PI * 2);
  ctx.fill();
  // Stripes on the back.
  ctx.strokeStyle = '#a85a1e';
  ctx.lineWidth = 4;
  for (const sx of [-18, -6, 6, 18]) {
    ctx.beginPath();
    ctx.moveTo(sx, -16);
    ctx.quadraticCurveTo(sx + 3, -6, sx, 4);
    ctx.stroke();
  }

  // Head tucked against the body, ears up.
  ctx.fillStyle = '#d87a30';
  ctx.beginPath();
  ctx.arc(-26, -14, 15, 0, Math.PI * 2);
  ctx.fill();
  ctx.beginPath();
  ctx.moveTo(-38, -24);
  ctx.lineTo(-34, -34);
  ctx.lineTo(-28, -26);
  ctx.closePath();
  ctx.fill();
  ctx.beginPath();
  ctx.moveTo(-20, -26);
  ctx.lineTo(-16, -36);
  ctx.lineTo(-12, -25);
  ctx.closePath();
  ctx.fill();
  // Closed, content eye and a pink nose.
  ctx.strokeStyle = '#5a2e10';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.arc(-30, -14, 3, Math.PI * 1.1, Math.PI * 1.9);
  ctx.stroke();
  ctx.fillStyle = '#e87a8a';
  ctx.beginPath();
  ctx.moveTo(-41, -9);
  ctx.lineTo(-36, -9);
  ctx.lineTo(-38.5, -5);
  ctx.closePath();
  ctx.fill();

  ctx.restore();
}
