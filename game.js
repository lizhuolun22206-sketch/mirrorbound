const floor = 280;
const radius = 12;
const playerHeight = 44;

const levels = [
  { name: 'Twin Reflections', start: [80, 720], exit: [367, 433, floor], ceiling: 165 },
  { name: 'The First Gate', start: [130, 682], exit: [375, 437, floor], ceiling: 100,
    plates: { 'Pressure plate': [535, 575] }, gates: [[253, 270, 'Shizha']], rules: { 'Shizha': [[null, 'Pressure plate']] } },
  { name: 'Cloud Steps', start: [125, 125], exit: [660, 725, 212], axis: 'Y',
    layer: [252, 800, 212] },
  { name: 'Converging Paths', start: [85, 635], exit: [480, 540, floor], switches: Infinity },
  { name: 'Pinewood Pass', start: [80, 620], exit: [376, 424, floor], switches: 2,
    plates: { 'near side pedal': [130, 172], 'Bridge pedal': [220, 278], 'Pedal on the other side': [425, 457],
      'inside pedal': [295, 326], 'outside pedal': [411, 442] },
    gates: [[160, 175, 'outer gate'], [260, 275, 'bridge gate'], [320, 335, 'outer gate']],
    rules: { 'outer gate': [['near side pedal', null], ['inside pedal', 'outside pedal']], 'bridge gate': [['Bridge pedal', 'Pedal on the other side']] } },
  { name: 'Shadows at the Gate', illustration: 2, start: [112, 670], exit: [672, 708, 220], switches: 1, switchGate: 'Shizha', layers: [[548, 800, 220]],
    plates: { 'gate front pedal': [235, 252], 'dorsal pedal': [202, 222] },
    gates: [[285, 307, 'Shizha', null, 0]], latchedGates: ['Shizha'], gateRequired: 'Shizha',
    rules: { 'Shizha': [['gate front pedal', 'dorsal pedal']] },
    hint: 'The stone gate only blocks Tsing Yi. Look at the change in the distance between the two: both pedals are on the left side of the gate. You can change steps only after the stone gate is opened, and the exit is on the high platform.' },
  { name: 'The Sinking Bridge', illustration: 1, start: [80, 155], exit: [665, 708, floor], axis: 'Y', canPark: true,
    layers: [[260, 358, 220]], retractable: { plate: 'bridge pedal', role: 1, armedBy: 'drop gate' },
    plates: { 'bridge deck insurance': [315, 342, 220], 'pedal under bridge': [315, 342], 'bridge pedal': [385, 413] },
    gates: [[469, 489, 'drop gate']], latchedGates: ['drop gate'],
    interlocks: { 'drop gate': { plate: 'bridge deck insurance', role: 0 } },
    rules: { 'drop gate': [['pedal under bridge', 'bridge pedal']] },
    hint: 'The two pedals are in the same position but at different heights. The insurance on the bridge deck must be released first, and only after the bridge is closed, there is a chance to send Tsing Yi directly below.' },
  { name: 'One Bridge, Two Paths', illustration: 0, start: [92, 166], exit: [721, 751, floor], axis: 'Y', canPark: true,
    layers: [[301, 487, 220]],
    plates: { 'Bridge deck pedal': [398, 428, 220], 'bridge bottom pedal': [439, 471], 'exit pedal': [628, 656], 'Heli pedal': [474, 493] },
    gates: [[501, 520, 'bridge gate'], [570, 588, 'Shizha'], [691, 707, 'Heli gate']], latchedGates: ['bridge gate', 'Heli gate'],
    interlocks: { 'Heli gate': { plate: 'exit pedal', role: 1, bypass: 'Shizha' } },
    thornCover: { range: [532, 611], plate: 'Bridge deck pedal', role: 0, latch: 'Heli gate' },
    rules: { 'bridge gate': [['Bridge deck pedal', 'bridge bottom pedal'], [null, 'exit pedal']],
      'Shizha': [['Bridge deck pedal', null], [null, 'exit pedal']], 'Heli gate': [['Heli pedal', 'Heli pedal']] },
    hint: 'The combined pedal was under the bridge and was initially locked by the safety. The deck treads cover the ground spikes. The golden coat must reach the far end first to lock the cover and release the safety gate.' },
  { name: 'The Winding Passage', illustration: 3, start: [100, 166], exit: [728, 758, floor], axis: 'Y', canPark: true,
    plates: { 'Backhill pedal': [38, 67], 'track pedal': [345, 375], 'relay pedal': [445, 471], 'Far slope pedal': [639, 666] },
    passages: [[502, floor, 620, floor]],
    thornCover: { range: [475, 529], plate: 'relay pedal', role: 1, relay: ['Far slope pedal', 0] },
    gates: [[241, 261, 'back slope gate'], [400, 418, 'gate'], [545, 563, 'Yuanpo Gate']], latchedGates: ['gate'],
    rules: { 'back slope gate': [['Backhill pedal', null], [null, 'relay pedal']],
      'gate': [['Backhill pedal', 'track pedal'], [null, 'relay pedal']],
      'Yuanpo Gate': [['Far slope pedal', null]] },
    hint: 'The backhill pedal is behind the starting point. Jin Yi couldn\'t walk away hastily when he reached the two pedals. He thought about how to keep the two pedals in good condition. The relay pedal first covers the thorn groove in front of the dark passage, and then the far slope pedal takes over. When both pieces are released at the same time, the thorn groove will be exposed again.' },
  { name: 'Under the Stars', illustration: 4, start: [88, 160], exit: [745, 777, floor], axis: 'Y', canPark: true,
    layers: [[277, 481, 220], [523, 690, 220]],
    plates: { 'front axle pedal': [360, 391, 220], 'pedal under bridge': [414, 444],
      'downhill pedal': [649, 712], 'exit pedal': [729, 742] },
    passages: [[616, 220, 735, floor]],
    thornCover: { range: [534, 650], plate: 'exit pedal', role: 1 },
    gates: [[490, 507, 'front gate'], [698, 714, 'back gate']], latchedGates: ['front gate', 'back gate'],
    rules: { 'front gate': [['front axle pedal', 'pedal under bridge']],
      'back gate': [['downhill pedal', 'exit pedal']] },
    hint: 'Under the second bridge is the Thorn Groove. Let one person walk on the bridge first and press the cover from the secret passage to the other side so that the companions on the ground can have a safe route.' },
  { name: 'Three Knocks', illustration: 1, start: [105, 170], exit: [700, 741, floor], switches: 1, switchAfter: 2, canPark: true,
    plates: { 'echo board': [45, 70], 'stone steps': [379, 410] },
    gates: [[526, 547, 'Knock on the door']], sequence: { gate: 'Knock on the door', steps: [[0, 'echo board'], [1, 'stone steps'], [0, 'echo board']] },
    hint: 'The gate is engraved with "Echo, Stone Steps, Echo". The pedal only remembers the moment it is pressed. The first two tones unlock and change steps, and the third tones must be struck in unison.' },
  { name: 'The Stacked Halls', illustration: 2, start: [95, 174], exit: [716, 753, floor], switches: 1, switchAfter: 2, canPark: true, jumps: [true, false],
    layers: [[275, 463, 220]],
    plates: { 'Bridge floor': [362, 392], 'cloud step board': [362, 398, 220], 'Return board': [160, 188] },
    gates: [[533, 554, 'chonglouzha']], sequence: { gate: 'chonglouzha', steps: [[1, 'Bridge floor'], [0, 'cloud step board'], [1, 'Return board'], [0, 'cloud step board']] },
    hint: 'The gate is engraved with "The bottom of the bridge, the cloud steps, the return journey, the cloud steps". There are two pedals stacked one above the other, and the first two pedals unlock and change steps. After the third sound, you have to change steps and go back to the way you came.' },
  { name: 'Echoes in the Vale', illustration: 4, start: [102, 169], exit: [744, 777, floor], switches: 1, switchPlates: ['Opposing slate', 'sloping stone slabs'], canPark: true, jumps: [false, true],
    layers: [[284, 462, 220]], passages: [[415, 220, 584, floor]],
    plates: { 'Opposing slate': [122, 146], 'sloping stone slabs': [252, 271], 'Gate back panel': [605, 627], 'Return board': [216, 248], 'valley floor': [665, 690] },
    gates: [[492, 512, 'echo gate'], [705, 724, 'Guigu Zha']],
    sequence: { gate: 'echo gate', steps: [[1, 'Gate back panel'], [0, 'Return board'], [1, 'valley floor'], [1, 'Gate back panel']] },
    rules: { 'Guigu Zha': [['valley floor', 'valley floor']] }, latchedGates: ['Guigu Zha'],
    hint: 'The echo gate is engraved with "behind the gate, turning back, valley bottom, and behind the gate". First, step on two step-changing stone slabs at the same time under the mirror step, before you can change to walking up the bridge and entering the secret passage. Guigu Gate requires two people to hold down the valley floor together.' },
];

function levelLabel(index) {
  return 'Level ' + (index + 1) + ' · ' + levels[index].name;
}

function availableJumps(level) {
  if (level.jumps) return level.jumps;
  if (level.name === 'Shadows at the Gate' || level.name === 'Cloud Steps' || level.name === 'Under the Stars') return [true, true];
  if (level.retractable || level.name === 'One Bridge, Two Paths') return [true, false];
  return [false, false];
}

function newGame(index = 0) {
  const level = levels[index];
  return {
    index, level,
    jumpControls: availableJumps(level),
    axis: level.axis ?? 'X',
    switches: level.switches ?? 0,
    won: false,
    openedGates: new Set(),
    sequenceIndex: 0,
    sequencePressed: new Set(),
    armedInterlocks: new Set(),
    droppedFromBridge: false,
    gateTimers: new Map(),
    hitBrambles: false,
    players: level.start.map(x => ({ x, y: floor, vy: 0, grounded: true })),
  };
}

function maySwitch(game) {
  const { level } = game;
  if (level.switchGate && !openGate(game, level.switchGate)) return false;
  if (level.switchAfter && game.sequenceIndex < level.switchAfter) return false;
  if (level.switchPlates && !level.switchPlates.every((plate, role) => onPlate(game, game.players[role], plate))) return false;
  return true;
}

function switchAxis(game) {
  if (game.won || !game.switches || !maySwitch(game)) return;
  game.switches -= 1;
  game.axis = game.axis === 'X' ? 'Y' : 'X';
}

function onPlate(game, player, name) {
  if (name === null) return true;
  const [left, right, surface = floor] = game.level.plates[name];
  return player.y === surface && player.x >= left && player.x <= right;
}

function enterPassage(game) {
  if (game.won || game.hitBrambles) return;
  for (const player of game.players) {
    const passage = game.level.passages?.find(([x, y]) => player.y === y && Math.abs(player.x - x) <= 12);
    if (!passage) continue;
    const [, , destination, height] = passage;
    player.x = destination;
    player.y = height;
    player.vy = 0;
    player.grounded = true;
  }
}

function platesPressed(game, name) {
  const interlock = game.level.interlocks?.[name];
  if (game.level.retractable?.armedBy === name && !game.droppedFromBridge) return false;
  if (interlock && !interlock.release && !game.armedInterlocks.has(name)) return false;
  return game.level.rules[name].some(pair =>
    pair.every((plate, index) => onPlate(game, game.players[index], plate)));
}

function openGate(game, name) {
  if (game.level.sequence?.gate === name) return game.openedGates.has(name);
  for (const [target, rule] of Object.entries(game.level.interlocks ?? {})) {
    if (rule.bypass === name && game.armedInterlocks.has(target)) return true;
    if (target === name && rule.release) {
      if (onPlate(game, game.players[rule.role], rule.plate)) return false;
      if (game.armedInterlocks.has(target)) return true;
    }
  }
  return game.openedGates.has(name) || (game.gateTimers.get(name) ?? 0) > 0 || platesPressed(game, name);
}

function platformPresent(game) {
  const control = game.level.retractable;
  return !control || !game.armedInterlocks.has(control.armedBy) ||
    !onPlate(game, game.players[control.role], control.plate);
}

function thornCoverClosed(game) {
  const cover = game.level.thornCover;
  if (!cover) return false;
  return game.armedInterlocks.has(cover.latch) ||
    onPlate(game, game.players[cover.role], cover.plate) ||
    Boolean(cover.relay && onPlate(game, game.players[cover.relay[1]], cover.relay[0]));
}

function activeBrambles(game) {
  const { level, axis } = game;
  const fixed = !level.brambleAxis || level.brambleAxis === axis ? level.brambles ?? [] : [];
  return level.thornCover && !thornCoverClosed(game) ? [...fixed, level.thornCover.range] : fixed;
}

function updateSequence(game) {
  const sequence = game.level.sequence;
  if (!sequence || game.openedGates.has(sequence.gate)) return;
  const pressed = new Set();
  sequence.steps.forEach(([role, plate]) => {
    const key = role + ':' + plate;
    if (onPlate(game, game.players[role], plate)) pressed.add(key);
  });
  const hits = [...pressed].filter(key => !game.sequencePressed.has(key));
  game.sequencePressed = pressed;
  if (!hits.length) return;
  const [role, plate] = sequence.steps[game.sequenceIndex];
  const [firstRole, firstPlate] = sequence.steps[0];
  if (sequence.steps.length > 0 && game.level.switchAfter &&
      game.sequenceIndex >= game.level.switchAfter && game.axis !== 'Y') return;
  if (hits.length === 1 && hits[0] === role + ':' + plate) game.sequenceIndex++;
  else game.sequenceIndex = hits.length === 1 && hits[0] === firstRole + ':' + firstPlate ? 1 : 0;
  if (game.sequenceIndex === sequence.steps.length) game.openedGates.add(sequence.gate);
}

function step(game, direction, jump, dt, dashJump = false, parked = -1) {
  if (game.won || game.hitBrambles) return;
  const { level } = game;
  updateSequence(game);
  for (const [name, rule] of Object.entries(level.interlocks ?? {})) {
    if (onPlate(game, game.players[rule.role], rule.plate)) game.armedInterlocks.add(name);
  }
  for (const name of Object.keys(level.rules ?? {})) {
    const pressed = platesPressed(game, name);
    const duration = level.timedGates?.[name];
    if (duration) {
      const remaining = game.gateTimers.get(name) ?? 0;
      game.gateTimers.set(name, pressed ? duration : Math.max(0, remaining - dt));
    } else if (pressed && (level.latch || level.latchedGates?.includes(name))) {
      game.openedGates.add(name);
    }
  }
  const hasPlatform = platformPresent(game);
  const platforms = hasPlatform ? level.layers ?? (level.layer ? [level.layer] : []) : [];
  if (level.retractable && !hasPlatform) {
    const [left, right, top] = level.layers[0];
    const traveler = game.players[0];
    if (traveler.grounded && traveler.y === top && traveler.x >= left && traveler.x <= right) {
      game.droppedFromBridge = true;
    }
  }
  const closed = (level.gates ?? []).filter(([, , name, axis]) => (!axis || axis === game.axis) && !openGate(game, name));
  game.players.forEach((player, index) => {
    const previousX = player.x;
    const previousY = player.y;
    const dx = (level.canPark && parked === index ? 0 : direction) * (index === 1 && game.axis === 'X' ? -1 : 1) * 220 * dt;
    let nextX = Math.max(radius, Math.min(800 - radius, previousX + dx));
    for (const [left, right, , , blocks] of closed) {
      if (blocks !== undefined && blocks !== index) continue;
      if (dx > 0 && previousX + radius <= left) nextX = Math.min(nextX, left - radius);
      if (dx < 0 && previousX - radius >= right) nextX = Math.max(nextX, right + radius);
    }
    const wantsJump = index === 0 ? jump : game.axis === 'Y' && dashJump;
    if (game.jumpControls[index] && wantsJump && player.grounded) player.vy = -430;
    player.vy += 1050 * dt;
    let nextY = player.y + player.vy * dt;
    let landed = false;
    for (const [left, right, top] of platforms) {
      if (nextX <= left - radius || nextX >= right + radius) continue;
      if (previousY <= top && nextY >= top) {
        nextY = top;
        landed = true;
      }
      if (previousY - playerHeight >= top + 6 && nextY - playerHeight < top + 6) {
        nextY = top + 6 + playerHeight;
        player.vy = 0;
      }
      if (previousY > top && previousY - playerHeight < top + 6) {
        if (previousX <= left - radius) nextX = left - radius;
        if (previousX >= right + radius) nextX = right + radius;
      }
    }
    const headLimit = (level.ceiling ?? 0) + playerHeight;
    player.grounded = nextY >= floor || landed;
    if (player.grounded || nextY <= headLimit) player.vy = 0;
    player.x = nextX;
    player.y = Math.max(headLimit, Math.min(floor, nextY));
  });
  game.hitBrambles = game.players.some(player => activeBrambles(game).some(([left, right]) =>
    player.x >= left - 4 && player.x <= right + 4 && player.y >= floor - 15));
  if (game.hitBrambles) return;
  const [left, right, y] = level.exit;
  game.won = (!level.gateRequired || openGate(game, level.gateRequired)) && game.players.every(player => player.x >= left && player.x <= right && player.y === y);
}

const plateStyles = {
  sequence: ['#cc9df1','⋯','note board','Only record the moment you first stepped on it. If you repeatedly step on the same block, you must leave first. If you step on the wrong sequence, it will be reset.'],
  switch: ['#87cbef','⇄','Changing board','Only when two people stand on their respective step change boards at the same time can they press X to change steps.'],
  cover: ['#ffbf82','≡','cover control','Stepping on it will cover the thorn slot. If the cover is not locked by the buckle, it will be exposed again when released.'],
  safety: ['#ff9d9a','◆','insurance board','Unlock the insurance first and then activate the mechanism to respond.'],
  bridge: ['#91dfc9','≈','closing bridge plate','After the safety is released, the bridge plate will be retracted when stepped on, and reset after released.'],
  both: ['#97e1a2','∞','double board','Two people should step on their respective boards at the same time; if they share a board, stand on it together.'],
  latch: ['#efce78','□','snap plate','The gate will remain open after the gate opening conditions are met.'],
  hold: ['#ccd4dc','—','Hold down the board','It takes effect when you step on it and is released when you leave.'],
};

function plateTypes(level, name) {
  const types = [];
  if (level.sequence?.steps.some(([, plate]) => plate === name)) types.push('sequence');
  if (level.switchPlates?.includes(name)) types.push('switch');
  if (level.thornCover?.plate === name || level.thornCover?.relay?.[0] === name) types.push('cover');
  if (Object.values(level.interlocks ?? {}).some(rule => rule.plate === name)) types.push('safety');
  if (level.retractable?.plate === name) types.push('bridge');
  const rules = Object.entries(level.rules ?? {}).filter(([, pairs]) => pairs.some(pair => pair.includes(name)));
  if (rules.some(([, pairs]) => pairs.some(pair => pair.includes(name) && pair.every(Boolean)))) types.push('both');
  if (rules.some(([gate]) => level.latch || level.latchedGates?.includes(gate))) types.push('latch');
  if (rules.some(([gate]) => !level.latch && !level.latchedGates?.includes(gate))) types.push('hold');
  return types.length ? types : ['hold'];
}

const sealDimensions = {4: [3, 3, 3], 9: [4, 3, 5], 12: [5, 4, 7]};

function newSeal(index) {
  if (!sealDimensions[index]) return null;
  const [width, height, minimum] = sealDimensions[index];
  const limit = minimum + 2;
  const size = width * height;
  const links = Array.from({length: size}, (_, cell) => Array.from({length: size}, (_, neighbor) => neighbor)
    .filter(other => Math.abs(other % width - cell % width) + Math.abs(Math.floor(other / width) - Math.floor(cell / width)) <= 1));
  let seed = (index + 9) * 96731;
  const order = Array.from({length: size}, (_, cell) => cell);
  for (let cell = size - 1; cell > 0; cell--) {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
    const other = seed % (cell + 1);
    [order[cell], order[other]] = [order[other], order[cell]];
  }
  const required = new Set(order.slice(0, minimum));
  const initial = Array(size).fill(false);
  for (const cell of required) for (const neighbor of links[cell]) initial[neighbor] = !initial[neighbor];
  return {width, height, limit, links, required, initial};
}

function turnSeal(seal, board, cell) {
  for (const neighbor of seal.links[cell]) board[neighbor] = !board[neighbor];
}

if (typeof module !== 'undefined') module.exports = { newGame, step, switchAxis, openGate, enterPassage, platformPresent, thornCoverClosed, newSeal, turnSeal };
if (typeof document !== 'undefined') {
  const canvas = document.querySelector('#field');
  const status = document.querySelector('#status');
  const ctx = canvas.getContext('2d');
  const landscape = document.querySelector('#play-landscape');
  const music = document.querySelector('#soundtrack');
  const musicEnabled = document.querySelector('#music-enabled');
  const soundEnabled = document.querySelector('#sound-enabled');
  const soundVolume = document.querySelector('#sound-volume');
  const soundVolumeValue = document.querySelector('#sound-volume-value');
  const homeTrack = music.getAttribute('src');
  const playTrack = 'https://incompetech.com/music/royalty-free/mp3-royaltyfree/Laid%20Back%20Guitars.mp3';
  let selectedTrack = homeTrack;

  function selectTrack(track) {
    if (selectedTrack === track) return;
    selectedTrack = track;
    musicAudible = false;
    music.src = track;
    applyVolume();
    syncMusic();
  }
  const volume = document.querySelector('#music-volume');
  const volumeValue = document.querySelector('#volume-value');
  const musicStatus = document.querySelector('#music-status');
  const settings = document.querySelector('#settings');
  const hintDialog = document.querySelector('#hint-dialog');
  const solutionSteps = [
    ['Press and hold → to move Qing Yi to the right and Jin Yi to the left.', 'Have both people walk into the middle exit at the same time.'],
    ['Hold → and let Jinyi press the pedal from the right.', 'When the pedal is depressed, continue to the right through the stone gate and meet at the exit.'],
    ['Go right to the left side of the high platform, leaving a short distance for jumping.', 'Press ↑ and ↓ at the same time. After the two people get on stage, continue to the right and walk to the exit.'],
    ['Press and hold → to make the two people move towards each other.', 'When the two are close, press X to change to step in step, and walk to the right together.'],
    ['Press and hold → to pass the first outer gate and the bridge gate in sequence.', 'Press X after the bridge gate and before the second outer gate. Keeping to the right, let Qing Yi step on the inside pedal and Jin Yi step on the outside pedal.', 'After passing through the second outer gate, press X again to change back to mirror step, and continue to the right to the exit.'],
    ['Press → to make Tsing Yi hit the stone gate. After Qing Yi stops, continue to press → to let Jin Yi walk over the back and side pedals.', 'Press ←, Qing Yi moves back to the left to the front pedal, and Jin Yi moves back to the back pedal from the left. The stone gate opens only when both plates are pressed down at the same time.', 'Let the two people move closer together under Mirror Step, and then press X to change to Uni Step. When you reach the left side of the high platform, press ↑ and ↓ at the same time, and they will jump up together.'],
    ['Hold down K to keep Jin Yi in place, Qing Yi walks to the left side of the bridge, press ↑ to jump onto the bridge safety pedal.', 'Press and hold J to keep Tsing Yi on the safety pedal and let Jin Yi walk from under the bridge to the closing pedal.', 'After the bridge deck is retracted, Tsing Yi will fall onto the pedals directly below. Keep the two of you still, wait for the landing gate to lock and open, and then go to the exit together.'],
    ['Qing Yi jumped on the bridge deck pedal, and Jin Yi stepped on the bridge bottom pedal from under the bridge. When both blocks are pressed down at the same time, the bridge gate opens and remains open. Qingyi continued to press the bridge deck pedal so that the cover would block the thorn groove.', 'Qingyi stayed on the bridge, while Jinyi crossed the stone gate and stepped on the farthest exit pedal. This will disarm the combined force gate and leave the stone gate in the open position.', 'Qing Yi walked off the bridge to the right, landed on the ground and turned back to the left. Jin Yi also turned back, and the two of them came to the same pedal on the right side of the bridge.', 'After the combined force gate is locked and opened, the two of them go to the right for the exit together.'],
    ['Holding down K, Tsing Yi steps on the backhill pedal to the left. Holding down J, Jin Yi steps on the pinch pedal to the right, then walks to the relay pedal and stops.', 'Holding down K, Qing Yi walks to the entrance of the secret passage, stands firm and presses E.', 'Let Qingyi step on the far slope pedal, take over the cover and open the far slope gate. Qing Yi continued to stop and let Jin Yi pass safely. Finally, both of them go to the right exit.'],
    ['Holding K, Qingyi jumps onto the front axle pedal of the first bridge. Hold down J, Jin Yi walks from below to the pedal under the bridge, and opens the front gate.', 'Let Jinyi pass the gate, and then press ↓ to jump to the second bridge between the two bridges. Go to the entrance of the secret passage and press E to go behind the gate.', 'Let the gold clothing remain on the exit pedal and cover the thorn groove under the bridge. Holding K, Qingyi walks along the ground to the downhill pedal, opens and closes the gate.', 'The two of them walked to the exit separately.'],
    ['Qing Yi stepped on the echo board to the left, and then left the pedal.','Jinyi steps on the stone steps and press X to change steps.','Qing Yi turned back and stepped on the echo board again, and then the two passed through the knock gate.'],
    ['Let Jin Yi step on the bridge floor from under the bridge.','Qing Yi jumped onto the cloud steps, and after landing firmly, pressed X to change steps, and then retreated from the left end of the bridge.','Jin Yi walked back and stepped on the return board, and then asked Qing Yi to jump on the cloud step board for the second time.','After the gate opens, the two go right to the exit.'],
    ['Step on the opposite stone slab and the inclined stone slab respectively, and press X to change to step in step. Let Jinyi jump to the bridge, go from the secret passage to the back of the gate and step on the back plate of the gate.','Tsing Yi steps on the turnback board in front of the gate.','Jin Yi reached the valley floor first, then turned back and stepped on the rear gate again.','Qing Yi passed through the echo gate, and the two of them met at the valley floor to press the return gate, and then went to the exit together.'],
  ];

  const solutionFrames =
    [[[80,280,720,280,0,0,0,1,0,0],[80,280,720,280,0,0,2,1,0,0],[95,280,705,280,0,0,2,1,0,0],[109,280,691,280,0,0,2,1,0,0],[124,280,676,280,0,0,2,1,0,0],[139,280,661,280,0,0,2,1,0,0],[153,280,647,280,0,0,2,1,0,0],[168,280,632,280,0,0,2,1,0,0],[183,280,617,280,0,0,2,1,0,0],[197,280,603,280,0,0,2,1,0,0],[212,280,588,280,0,0,2,1,0,0],[227,280,573,280,0,0,2,1,0,0],[241,280,559,280,0,0,2,1,0,0],[256,280,544,280,0,0,2,1,0,0],[271,280,529,280,0,0,2,1,0,0],[285,280,515,280,0,0,2,1,0,0],[300,280,500,280,0,0,2,1,0,0],[315,280,485,280,0,0,2,1,0,0],[329,280,471,280,0,0,2,1,0,0],[344,280,456,280,0,0,2,1,0,0],[359,280,441,280,0,0,2,1,0,0],[368,280,432,280,0,0,2,1,0,0]],
    [[130,280,682,280,0,0,0,1,0,0],[130,280,682,280,0,0,2,1,0,0],[145,280,667,280,0,0,2,1,0,0],[159,280,653,280,0,0,2,1,0,0],[174,280,638,280,0,0,2,1,0,0],[189,280,623,280,0,0,2,1,0,0],[203,280,609,280,0,0,2,1,0,0],[218,280,594,280,0,0,2,1,0,0],[233,280,579,280,0,0,2,1,0,0],[247,280,565,280,1,0,2,1,0,0],[262,280,550,280,1,0,2,1,0,0],[277,280,535,280,1,0,2,1,0,0],[291,280,521,280,0,0,2,1,0,0],[306,280,506,280,0,0,2,1,0,0],[321,280,491,280,0,0,2,1,0,0],[335,280,477,280,0,0,2,1,0,0],[350,280,462,280,0,0,2,1,0,0],[365,280,447,280,0,0,2,1,0,0],[376,280,436,280,0,0,2,1,0,0]],
    [[125,280,125,280,0,1,0,1,0,0],[125,280,125,280,0,1,2,1,0,0],[140,280,140,280,0,1,2,1,0,0],[154,280,154,280,0,1,2,1,0,0],[169,280,169,280,0,1,2,1,0,0],[180,280,180,280,0,1,14,1,0,0],[182,276,182,276,0,1,2,1,0,0],[184,273,184,273,0,1,2,1,0,0],[198,248,198,248,0,1,2,1,0,0],[213,228,213,228,0,1,2,1,0,0],[228,212,228,212,0,1,2,1,0,0],[242,202,242,202,0,1,2,1,0,0],[257,195,257,195,0,1,2,1,0,0],[272,194,272,194,0,1,2,1,0,0],[286,197,286,197,0,1,2,1,0,0],[301,205,301,205,0,1,2,1,0,0],[316,212,316,212,0,1,2,1,0,0],[330,212,330,212,0,1,2,1,0,0],[345,212,345,212,0,1,2,1,0,0],[360,212,360,212,0,1,2,1,0,0],[374,212,374,212,0,1,2,1,0,0],[389,212,389,212,0,1,2,1,0,0],[404,212,404,212,0,1,2,1,0,0],[418,212,418,212,0,1,2,1,0,0],[433,212,433,212,0,1,2,1,0,0],[448,212,448,212,0,1,2,1,0,0],[462,212,462,212,0,1,2,1,0,0],[477,212,477,212,0,1,2,1,0,0],[492,212,492,212,0,1,2,1,0,0],[506,212,506,212,0,1,2,1,0,0],[521,212,521,212,0,1,2,1,0,0],[536,212,536,212,0,1,2,1,0,0],[550,212,550,212,0,1,2,1,0,0],[565,212,565,212,0,1,2,1,0,0],[580,212,580,212,0,1,2,1,0,0],[594,212,594,212,0,1,2,1,0,0],[609,212,609,212,0,1,2,1,0,0],[624,212,624,212,0,1,2,1,0,0],[638,212,638,212,0,1,2,1,0,0],[653,212,653,212,0,1,2,1,0,0],[660,212,660,212,0,1,2,1,0,0]],
    [[85,280,635,280,0,0,0,1,0,0],[85,280,635,280,0,0,2,1,0,0],[100,280,620,280,0,0,2,1,0,0],[114,280,606,280,0,0,2,1,0,0],[129,280,591,280,0,0,2,1,0,0],[144,280,576,280,0,0,2,1,0,0],[158,280,562,280,0,0,2,1,0,0],[173,280,547,280,0,0,2,1,0,0],[188,280,532,280,0,0,2,1,0,0],[202,280,518,280,0,0,2,1,0,0],[217,280,503,280,0,0,2,1,0,0],[232,280,488,280,0,0,2,1,0,0],[246,280,474,280,0,0,2,1,0,0],[261,280,459,280,0,0,2,1,0,0],[276,280,444,280,0,0,2,1,0,0],[290,280,430,280,0,0,2,1,0,0],[305,280,415,280,0,0,2,1,0,0],[320,280,400,280,0,0,2,1,0,0],[334,280,386,280,0,0,2,1,0,0],[349,280,371,280,0,0,2,1,0,0],[364,280,360,280,0,1,2,1,0,0],[378,280,375,280,0,1,2,1,0,0],[393,280,389,280,0,1,2,1,0,0],[408,280,404,280,0,1,2,1,0,0],[422,280,419,280,0,1,2,1,0,0],[437,280,433,280,0,1,2,1,0,0],[452,280,448,280,0,1,2,1,0,0],[466,280,463,280,0,1,2,1,0,0],[481,280,477,280,0,1,2,1,0,0],[485,280,481,280,0,1,2,1,0,0]],
    [[80,280,620,280,0,0,0,1,0,0],[80,280,620,280,0,0,2,1,0,0],[95,280,605,280,0,0,2,1,0,0],[109,280,591,280,0,0,2,1,0,0],[124,280,576,280,0,0,2,1,0,0],[139,280,561,280,5,0,2,1,0,0],[153,280,547,280,5,0,2,1,0,0],[168,280,532,280,5,0,2,1,0,0],[183,280,517,280,0,0,2,1,0,0],[197,280,503,280,0,0,2,1,0,0],[212,280,488,280,0,0,2,1,0,0],[227,280,473,280,0,0,2,1,0,0],[241,280,459,280,0,0,2,1,0,0],[256,280,444,280,2,0,2,1,0,0],[271,280,429,280,2,0,2,1,0,0],[285,280,415,280,0,0,2,1,0,0],[300,280,415,280,5,1,2,1,0,0],[315,280,429,280,5,1,2,1,0,0],[329,280,444,280,0,1,2,1,0,0],[344,280,455,280,0,0,2,1,0,0],[359,280,440,280,0,0,2,1,0,0],[373,280,426,280,0,0,2,1,0,0],[377,280,422,280,0,0,2,1,0,0]],
    [[112,280,670,280,0,0,0,1,0,0],[112,280,670,280,0,0,2,1,0,0],[127,280,655,280,0,0,2,1,0,0],[141,280,641,280,0,0,2,1,0,0],[156,280,626,280,0,0,2,1,0,0],[171,280,611,280,0,0,2,1,0,0],[185,280,597,280,0,0,2,1,0,0],[200,280,582,280,0,0,2,1,0,0],[215,280,567,280,0,0,2,1,0,0],[229,280,553,280,0,0,2,1,0,0],[244,280,538,280,0,0,2,1,0,0],[259,280,523,280,0,0,2,1,0,0],[273,280,509,280,0,0,2,1,0,0],[273,280,494,280,0,0,2,1,0,0],[273,280,479,280,0,0,2,1,0,0],[273,280,465,280,0,0,2,1,0,0],[273,280,450,280,0,0,2,1,0,0],[273,280,435,280,0,0,2,1,0,0],[273,280,421,280,0,0,2,1,0,0],[273,280,406,280,0,0,2,1,0,0],[273,280,391,280,0,0,2,1,0,0],[273,280,377,280,0,0,2,1,0,0],[273,280,362,280,0,0,2,1,0,0],[273,280,347,280,0,0,2,1,0,0],[273,280,333,280,0,0,2,1,0,0],[273,280,318,280,0,0,2,1,0,0],[273,280,303,280,0,0,2,1,0,0],[273,280,289,280,0,0,2,1,0,0],[273,280,274,280,0,0,2,1,0,0],[273,280,259,280,0,0,2,1,0,0],[273,280,245,280,0,0,2,1,0,0],[273,280,230,280,0,0,2,1,0,0],[273,280,215,280,0,0,2,1,0,0],[273,280,201,280,0,0,2,1,0,0],[273,280,186,280,0,0,2,1,0,0],[273,280,186,280,0,0,1,1,0,0],[258,280,201,280,0,0,1,1,0,0],[244,280,215,280,1,0,1,1,0,0],[244,280,215,280,1,0,0,1,0,0],[244,280,215,280,1,0,1,1,0,0],[231,280,228,280,1,0,1,1,0,0],[229,280,230,280,1,1,2,1,0,0],[242,280,243,280,1,1,2,1,0,0],[257,280,257,280,1,1,2,1,0,0],[271,280,272,280,1,1,2,1,0,0],[286,280,287,280,1,1,2,1,0,0],[300,280,301,280,1,1,2,1,0,0],[315,280,316,280,1,1,2,1,0,0],[330,280,331,280,1,1,2,1,0,0],[344,280,345,280,1,1,2,1,0,0],[359,280,360,280,1,1,2,1,0,0],[374,280,375,280,1,1,2,1,0,0],[388,280,389,280,1,1,2,1,0,0],[403,280,404,280,1,1,2,1,0,0],[418,280,419,280,1,1,2,1,0,0],[432,280,433,280,1,1,2,1,0,0],[447,280,448,280,1,1,2,1,0,0],[462,280,463,280,1,1,2,1,0,0],[476,280,477,280,1,1,2,1,0,0],[487,280,488,280,1,1,14,1,0,0],[489,276,490,276,1,1,2,1,0,0],[491,273,492,273,1,1,2,1,0,0],[506,248,507,248,1,1,2,1,0,0],[520,228,521,228,1,1,2,1,0,0],[535,212,536,212,1,1,2,1,0,0],[550,202,551,202,1,1,2,1,0,0],[564,195,565,195,1,1,2,1,0,0],[579,194,580,194,1,1,2,1,0,0],[594,197,595,197,1,1,2,1,0,0],[608,205,609,205,1,1,2,1,0,0],[623,217,624,217,1,1,2,1,0,0],[638,220,639,220,1,1,2,1,0,0],[653,220,653,220,1,1,2,1,0,0],[667,220,668,220,1,1,2,1,0,0],[673,220,674,220,1,1,2,1,0,0]],
    [[80,280,155,280,0,1,0,1,0,0],[80,280,155,280,0,1,34,1,0,0],[95,280,155,280,0,1,34,1,0,0],[109,280,155,280,0,1,34,1,0,0],[124,280,155,280,0,1,34,1,0,0],[139,280,155,280,0,1,34,1,0,0],[153,280,155,280,0,1,34,1,0,0],[168,280,155,280,0,1,34,1,0,0],[183,280,155,280,0,1,34,1,0,0],[197,280,155,280,0,1,34,1,0,0],[207,280,155,280,0,1,38,1,0,0],[208,276,155,280,0,1,34,1,0,0],[212,270,155,280,0,1,34,1,0,0],[227,245,155,280,0,1,34,1,0,0],[241,226,155,280,0,1,34,1,0,0],[256,211,155,280,0,1,34,1,0,0],[271,201,155,280,0,1,34,1,0,0],[285,195,155,280,0,1,34,1,0,0],[300,194,155,280,0,1,34,1,0,0],[315,198,155,280,0,1,34,1,0,0],[327,205,155,280,0,1,0,1,0,0],[327,206,155,280,0,1,0,1,0,0],[327,219,155,280,0,1,0,1,0,0],[327,220,155,280,0,1,18,1,0,0],[327,220,168,280,0,1,18,1,0,0],[327,220,183,280,0,1,18,1,0,0],[327,220,197,280,0,1,18,1,0,0],[327,220,212,280,0,1,18,1,0,0],[327,220,227,280,0,1,18,1,0,0],[327,220,241,280,0,1,18,1,0,0],[327,220,256,280,0,1,18,1,0,0],[327,220,271,280,0,1,18,1,0,0],[327,220,285,280,0,1,18,1,0,0],[327,220,300,280,0,1,18,1,0,0],[327,220,314,280,0,1,18,1,0,0],[327,220,329,280,0,1,18,1,0,0],[327,220,344,280,0,1,18,1,0,0],[327,220,358,280,0,1,18,1,0,0],[327,220,373,280,0,1,18,1,0,0],[327,220,388,280,0,1,18,0,0,0],[327,222,399,280,0,1,0,0,0,0],[327,223,399,280,0,1,0,0,0,0],[327,231,399,280,0,1,0,0,0,0],[327,244,399,280,0,1,0,0,0,0],[327,261,399,280,0,1,0,0,0,0],[327,280,399,280,1,1,0,0,0,0],[327,280,399,280,1,1,34,0,0,0],[342,280,399,280,1,1,34,0,0,0],[357,280,399,280,1,1,34,0,0,0],[371,280,399,280,1,1,34,0,0,0],[386,280,399,280,1,1,34,0,0,0],[401,280,399,280,1,1,34,0,0,0],[415,280,399,280,1,1,34,0,0,0],[430,280,399,280,1,1,34,0,0,0],[445,280,399,280,1,1,34,0,0,0],[459,280,399,280,1,1,34,0,0,0],[474,280,399,280,1,1,34,0,0,0],[489,280,399,280,1,1,34,0,0,0],[503,280,399,280,1,1,34,0,0,0],[518,280,399,280,1,1,34,0,0,0],[533,280,399,280,1,1,34,0,0,0],[547,280,399,280,1,1,34,0,0,0],[562,280,399,280,1,1,34,0,0,0],[577,280,399,280,1,1,34,0,0,0],[591,280,399,280,1,1,34,0,0,0],[606,280,399,280,1,1,34,0,0,0],[621,280,399,280,1,1,34,0,0,0],[636,280,399,280,1,1,34,0,0,0],[650,280,399,280,1,1,34,0,0,0],[665,280,399,280,1,1,34,0,0,0],[680,280,399,280,1,1,34,0,0,0],[687,280,399,280,1,1,18,0,0,0],[687,280,406,280,1,1,18,0,0,0],[687,280,421,280,1,1,18,1,0,0],[687,280,435,280,1,1,18,1,0,0],[687,280,450,280,1,1,18,1,0,0],[687,280,465,280,1,1,18,1,0,0],[687,280,479,280,1,1,18,1,0,0],[687,280,494,280,1,1,18,1,0,0],[687,280,509,280,1,1,18,1,0,0],[687,280,523,280,1,1,18,1,0,0],[687,280,538,280,1,1,18,1,0,0],[687,280,553,280,1,1,18,1,0,0],[687,280,567,280,1,1,18,1,0,0],[687,280,582,280,1,1,18,1,0,0],[687,280,597,280,1,1,18,1,0,0],[687,280,612,280,1,1,18,1,0,0],[687,280,626,280,1,1,18,1,0,0],[687,280,641,280,1,1,18,1,0,0],[687,280,656,280,1,1,18,1,0,0],[687,280,667,280,1,1,18,1,0,0]],
    [[92,280,166,280,0,1,0,1,0,0],[92,280,166,280,0,1,34,1,0,0],[107,280,166,280,0,1,34,1,0,0],[121,280,166,280,0,1,34,1,0,0],[136,280,166,280,0,1,34,1,0,0],[151,280,166,280,0,1,34,1,0,0],[165,280,166,280,0,1,34,1,0,0],[180,280,166,280,0,1,34,1,0,0],[195,280,166,280,0,1,34,1,0,0],[209,280,166,280,0,1,34,1,0,0],[224,280,166,280,0,1,34,1,0,0],[239,280,166,280,0,1,34,1,0,0],[253,280,166,280,0,1,34,1,0,0],[253,280,166,280,0,1,38,1,0,0],[255,276,166,280,0,1,34,1,0,0],[268,254,166,280,0,1,34,1,0,0],[283,233,166,280,0,1,34,1,0,0],[293,216,166,280,0,1,34,1,0,0],[307,204,166,280,0,1,34,1,0,0],[322,196,166,280,0,1,34,1,0,0],[337,194,166,280,0,1,34,1,0,0],[351,196,166,280,0,1,34,1,0,0],[366,202,166,280,0,1,34,1,0,0],[381,214,166,280,0,1,34,1,0,0],[395,220,166,280,0,1,34,1,0,0],[410,220,166,280,2,1,34,1,1,0],[412,220,166,280,2,1,18,1,1,0],[412,220,179,280,2,1,18,1,1,0],[412,220,194,280,2,1,18,1,1,0],[412,220,208,280,2,1,18,1,1,0],[412,220,223,280,2,1,18,1,1,0],[412,220,238,280,2,1,18,1,1,0],[412,220,252,280,2,1,18,1,1,0],[412,220,267,280,2,1,18,1,1,0],[412,220,282,280,2,1,18,1,1,0],[412,220,296,280,2,1,18,1,1,0],[412,220,311,280,2,1,18,1,1,0],[412,220,325,280,2,1,18,1,1,0],[412,220,340,280,2,1,18,1,1,0],[412,220,355,280,2,1,18,1,1,0],[412,220,369,280,2,1,18,1,1,0],[412,220,384,280,2,1,18,1,1,0],[412,220,399,280,2,1,18,1,1,0],[412,220,413,280,2,1,18,1,1,0],[412,220,428,280,2,1,18,1,1,0],[412,220,443,280,3,1,18,1,1,0],[412,220,457,280,3,1,18,1,1,0],[412,220,472,280,3,1,18,1,1,0],[412,220,487,280,3,1,18,1,1,0],[412,220,501,280,3,1,18,1,1,0],[412,220,516,280,3,1,18,1,1,0],[412,220,531,280,3,1,18,1,1,0],[412,220,545,280,3,1,18,1,1,0],[412,220,560,280,3,1,18,1,1,0],[412,220,575,280,3,1,18,1,1,0],[412,220,589,280,3,1,18,1,1,0],[412,220,604,280,3,1,18,1,1,0],[412,220,619,280,3,1,18,1,1,0],[412,220,634,280,3,1,18,1,1,0],[412,220,641,280,3,1,34,1,1,0],[419,220,641,280,3,1,34,1,1,0],[434,220,641,280,3,1,34,1,1,0],[448,220,641,280,3,1,34,1,1,0],[463,220,641,280,3,1,34,1,1,0],[478,220,641,280,3,1,34,1,1,0],[492,220,641,280,3,1,34,1,1,0],[507,221,641,280,3,1,34,1,1,0],[522,227,641,280,3,1,34,1,1,0],[524,228,641,280,3,1,0,1,1,0],[524,237,641,280,3,1,0,1,1,0],[524,252,641,280,3,1,0,1,1,0],[524,271,641,280,3,1,0,1,1,0],[524,280,641,280,3,1,33,1,1,0],[516,280,641,280,3,1,33,1,1,0],[502,280,641,280,3,1,33,1,1,0],[487,280,641,280,3,1,33,1,1,0],[481,280,641,280,3,1,17,1,1,0],[481,280,632,280,3,1,17,1,1,0],[481,280,617,280,3,1,17,1,1,0],[481,280,602,280,3,1,17,1,1,0],[481,280,588,280,3,1,17,1,1,0],[481,280,573,280,3,1,17,1,1,0],[481,280,558,280,3,1,17,1,1,0],[481,280,544,280,3,1,17,1,1,0],[481,280,529,280,3,1,17,1,1,0],[481,280,514,280,3,1,17,1,1,0],[481,280,500,280,3,1,17,1,1,0],[481,280,485,280,7,1,17,1,1,0],[481,280,481,280,7,1,34,1,1,0],[492,280,481,280,7,1,34,1,1,0],[507,280,481,280,7,1,34,1,1,0],[522,280,481,280,7,1,34,1,1,0],[536,280,481,280,7,1,34,1,1,0],[551,280,481,280,7,1,34,1,1,0],[566,280,481,280,7,1,34,1,1,0],[580,280,481,280,7,1,34,1,1,0],[595,280,481,280,7,1,34,1,1,0],[610,280,481,280,7,1,34,1,1,0],[625,280,481,280,7,1,34,1,1,0],[639,280,481,280,7,1,34,1,1,0],[654,280,481,280,7,1,34,1,1,0],[669,280,481,280,7,1,34,1,1,0],[683,280,481,280,7,1,34,1,1,0],[698,280,481,280,7,1,34,1,1,0],[713,280,481,280,7,1,34,1,1,0],[727,280,481,280,7,1,34,1,1,0],[736,280,481,280,7,1,18,1,1,0],[736,280,487,280,7,1,18,1,1,0],[736,280,501,280,7,1,18,1,1,0],[736,280,516,280,7,1,18,1,1,0],[736,280,531,280,7,1,18,1,1,0],[736,280,545,280,7,1,18,1,1,0],[736,280,560,280,7,1,18,1,1,0],[736,280,575,280,7,1,18,1,1,0],[736,280,589,280,7,1,18,1,1,0],[736,280,604,280,7,1,18,1,1,0],[736,280,619,280,7,1,18,1,1,0],[736,280,634,280,7,1,18,1,1,0],[736,280,648,280,7,1,18,1,1,0],[736,280,663,280,7,1,18,1,1,0],[736,280,678,280,7,1,18,1,1,0],[736,280,692,280,7,1,18,1,1,0],[736,280,707,280,7,1,18,1,1,0],[736,280,722,280,7,1,18,1,1,0],[736,280,722,280,7,1,18,1,1,0]],
    [[100,280,166,280,0,1,0,1,0,0],[100,280,166,280,0,1,33,1,0,0],[85,280,166,280,0,1,33,1,0,0],[71,280,166,280,0,1,33,1,0,0],[56,280,166,280,1,1,33,1,0,0],[52,280,166,280,1,1,18,1,0,0],[52,280,177,280,1,1,18,1,0,0],[52,280,192,280,1,1,18,1,0,0],[52,280,206,280,1,1,18,1,0,0],[52,280,221,280,1,1,18,1,0,0],[52,280,236,280,1,1,18,1,0,0],[52,280,250,280,1,1,18,1,0,0],[52,280,265,280,1,1,18,1,0,0],[52,280,280,280,1,1,18,1,0,0],[52,280,294,280,1,1,18,1,0,0],[52,280,309,280,1,1,18,1,0,0],[52,280,324,280,1,1,18,1,0,0],[52,280,338,280,1,1,18,1,0,0],[52,280,353,280,3,1,18,1,0,0],[52,280,368,280,3,1,18,1,0,0],[52,280,382,280,3,1,18,1,0,0],[52,280,397,280,3,1,18,1,0,0],[52,280,412,280,3,1,18,1,0,0],[52,280,426,280,3,1,18,1,0,0],[52,280,441,280,3,1,18,1,0,0],[52,280,456,280,3,1,18,1,1,0],[52,280,457,280,3,1,34,1,1,0],[65,280,457,280,3,1,34,1,1,0],[80,280,457,280,3,1,34,1,1,0],[95,280,457,280,3,1,34,1,1,0],[109,280,457,280,3,1,34,1,1,0],[124,280,457,280,3,1,34,1,1,0],[138,280,457,280,3,1,34,1,1,0],[153,280,457,280,3,1,34,1,1,0],[168,280,457,280,3,1,34,1,1,0],[183,280,457,280,3,1,34,1,1,0],[197,280,457,280,3,1,34,1,1,0],[212,280,457,280,3,1,34,1,1,0],[227,280,457,280,3,1,34,1,1,0],[241,280,457,280,3,1,34,1,1,0],[256,280,457,280,3,1,34,1,1,0],[271,280,457,280,3,1,34,1,1,0],[285,280,457,280,3,1,34,1,1,0],[300,280,457,280,3,1,34,1,1,0],[315,280,457,280,3,1,34,1,1,0],[329,280,457,280,3,1,34,1,1,0],[344,280,457,280,3,1,34,1,1,0],[358,280,457,280,3,1,34,1,1,0],[373,280,457,280,3,1,34,1,1,0],[388,280,457,280,3,1,34,1,1,0],[402,280,457,280,3,1,34,1,1,0],[417,280,457,280,3,1,34,1,1,0],[432,280,457,280,3,1,34,1,1,0],[446,280,457,280,3,1,34,1,1,0],[461,280,457,280,3,1,34,1,1,0],[476,280,457,280,3,1,34,1,1,0],[490,280,457,280,3,1,34,1,1,0],[503,280,457,280,3,1,64,1,1,0],[620,280,457,280,3,1,64,1,1,0],[620,280,457,280,3,1,34,1,1,0],[622,280,457,280,3,1,34,1,1,0],[637,280,457,280,3,1,34,1,1,0],[651,280,457,280,7,1,34,1,1,0],[651,280,457,280,7,1,18,1,1,0],[651,280,472,280,6,1,18,1,1,0],[651,280,487,280,6,1,18,1,1,0],[651,280,501,280,6,1,18,1,1,0],[651,280,516,280,6,1,18,1,1,0],[651,280,531,280,6,1,18,1,1,0],[651,280,545,280,6,1,18,1,1,0],[651,280,560,280,6,1,18,1,1,0],[651,280,575,280,6,1,18,1,1,0],[651,280,589,280,6,1,18,1,1,0],[651,280,604,280,6,1,18,1,1,0],[651,280,619,280,6,1,18,1,1,0],[651,280,634,280,6,1,18,1,1,0],[651,280,648,280,6,1,18,1,1,0],[651,280,663,280,6,1,18,1,1,0],[651,280,678,280,6,1,18,1,1,0],[651,280,692,280,6,1,18,1,1,0],[651,280,707,280,6,1,18,1,1,0],[651,280,722,280,6,1,18,1,1,0],[651,280,736,280,6,1,18,1,1,0],[651,280,744,280,6,1,34,1,1,0],[659,280,744,280,6,1,34,1,1,0],[673,280,744,280,2,1,34,1,0,0],[688,280,744,280,2,1,34,1,0,0],[703,280,744,280,2,1,34,1,0,0],[717,280,744,280,2,1,34,1,0,0],[728,280,744,280,2,1,34,1,0,0]],
    [[88,280,160,280,0,1,0,1,0,0],[88,280,160,280,0,1,34,1,0,0],[103,280,160,280,0,1,34,1,0,0],[117,280,160,280,0,1,34,1,0,0],[132,280,160,280,0,1,34,1,0,0],[147,280,160,280,0,1,34,1,0,0],[161,280,160,280,0,1,34,1,0,0],[176,280,160,280,0,1,34,1,0,0],[191,280,160,280,0,1,34,1,0,0],[205,280,160,280,0,1,34,1,0,0],[220,280,160,280,0,1,34,1,0,0],[220,280,160,280,0,1,38,1,0,0],[222,276,160,280,0,1,34,1,0,0],[235,254,160,280,0,1,34,1,0,0],[249,233,160,280,0,1,34,1,0,0],[264,216,160,280,0,1,34,1,0,0],[279,204,160,280,0,1,34,1,0,0],[293,196,160,280,0,1,34,1,0,0],[308,194,160,280,0,1,34,1,0,0],[323,196,160,280,0,1,34,1,0,0],[337,202,160,280,0,1,34,1,0,0],[352,214,160,280,0,1,34,1,0,0],[367,220,160,280,0,1,34,1,0,0],[372,220,160,280,0,1,18,1,0,0],[372,220,169,280,0,1,18,1,0,0],[372,220,184,280,0,1,18,1,0,0],[372,220,199,280,0,1,18,1,0,0],[372,220,213,280,0,1,18,1,0,0],[372,220,228,280,0,1,18,1,0,0],[372,220,243,280,0,1,18,1,0,0],[372,220,257,280,0,1,18,1,0,0],[372,220,272,280,0,1,18,1,0,0],[372,220,287,280,0,1,18,1,0,0],[372,220,301,280,0,1,18,1,0,0],[372,220,316,280,0,1,18,1,0,0],[372,220,330,280,0,1,18,1,0,0],[372,220,345,280,0,1,18,1,0,0],[372,220,360,280,0,1,18,1,0,0],[372,220,374,280,0,1,18,1,0,0],[372,220,389,280,0,1,18,1,0,0],[372,220,404,280,0,1,18,1,0,0],[372,220,418,280,1,1,18,1,0,0],[372,220,433,280,1,1,18,1,0,0],[372,220,448,280,1,1,18,1,0,0],[372,220,462,280,1,1,18,1,0,0],[372,220,477,280,1,1,18,1,0,0],[372,220,492,280,1,1,18,1,0,0],[372,220,499,280,1,1,26,1,0,0],[372,220,501,276,1,1,18,1,0,0],[372,220,506,266,1,1,18,1,0,0],[372,220,511,243,1,1,18,1,0,0],[372,220,511,224,1,1,18,1,0,0],[372,220,522,209,1,1,18,1,0,0],[372,220,537,200,1,1,18,1,0,0],[372,220,551,195,1,1,18,1,0,0],[372,220,566,194,1,1,18,1,0,0],[372,220,581,198,1,1,18,1,0,0],[372,220,595,207,1,1,18,1,0,0],[372,220,610,220,1,1,18,1,0,0],[372,220,617,220,1,1,64,1,0,0],[372,220,735,280,1,1,64,1,1,0],[372,220,735,280,1,1,34,1,1,0],[379,220,735,280,1,1,34,1,1,0],[394,220,735,280,1,1,34,1,1,0],[409,220,735,280,1,1,34,1,1,0],[423,220,735,280,1,1,34,1,1,0],[438,220,735,280,1,1,34,1,1,0],[453,220,735,280,1,1,34,1,1,0],[467,220,735,280,1,1,34,1,1,0],[482,220,735,280,1,1,34,1,1,0],[497,220,735,280,1,1,34,1,1,0],[511,225,735,280,1,1,34,1,1,0],[511,234,735,280,1,1,34,1,1,0],[511,248,735,280,1,1,34,1,1,0],[511,266,735,280,1,1,34,1,1,0],[522,280,735,280,1,1,34,1,1,0],[537,280,735,280,1,1,34,1,1,0],[551,280,735,280,1,1,34,1,1,0],[566,280,735,280,1,1,34,1,1,0],[581,280,735,280,1,1,34,1,1,0],[595,280,735,280,1,1,34,1,1,0],[610,280,735,280,1,1,34,1,1,0],[625,280,735,280,1,1,34,1,1,0],[639,280,735,280,1,1,34,1,1,0],[654,280,735,280,3,1,34,1,1,0],[669,280,735,280,3,1,34,1,1,0],[683,280,735,280,3,1,34,1,1,0],[698,280,735,280,3,1,34,1,1,0],[713,280,735,280,3,1,34,1,1,0],[727,280,735,280,3,1,34,1,1,0],[727,280,735,280,3,1,18,1,1,0],[727,280,750,280,3,1,18,1,0,0],[727,280,761,280,3,1,34,1,0,0],[731,280,761,280,3,1,34,1,0,0],[746,280,761,280,3,1,34,1,0,0],[746,280,761,280,3,1,34,1,0,0]],
    [[105,280,170,280,0,0,0,1,0,0],[105,280,170,280,0,0,33,1,0,0],[90,280,170,280,0,0,33,1,0,0],[76,280,170,280,0,0,33,1,0,0],[61,280,170,280,0,0,33,1,0,1],[56,280,170,280,0,0,34,1,0,1],[65,280,170,280,0,0,34,1,0,1],[79,280,170,280,0,0,34,1,0,1],[94,280,170,280,0,0,34,1,0,1],[109,280,170,280,0,0,34,1,0,1],[112,280,170,280,0,0,17,1,0,1],[112,280,181,280,0,0,17,1,0,1],[112,280,196,280,0,0,17,1,0,1],[112,280,210,280,0,0,17,1,0,1],[112,280,225,280,0,0,17,1,0,1],[112,280,240,280,0,0,17,1,0,1],[112,280,254,280,0,0,17,1,0,1],[112,280,269,280,0,0,17,1,0,1],[112,280,284,280,0,0,17,1,0,1],[112,280,298,280,0,0,17,1,0,1],[112,280,313,280,0,0,17,1,0,1],[112,280,328,280,0,0,17,1,0,1],[112,280,342,280,0,0,17,1,0,1],[112,280,357,280,0,0,17,1,0,1],[112,280,372,280,0,0,17,1,0,1],[112,280,386,280,0,0,17,1,0,2],[112,280,395,280,0,0,0,1,0,2],[112,280,395,280,0,1,33,1,0,2],[109,280,395,280,0,1,33,1,0,2],[94,280,395,280,0,1,33,1,0,2],[79,280,395,280,0,1,33,1,0,2],[65,280,395,280,1,1,33,1,0,3],[56,280,395,280,1,1,34,1,0,3],[61,280,395,280,1,1,34,1,0,3],[76,280,395,280,1,1,34,1,0,3],[90,280,395,280,1,1,34,1,0,3],[105,280,395,280,1,1,34,1,0,3],[120,280,395,280,1,1,34,1,0,3],[134,280,395,280,1,1,34,1,0,3],[149,280,395,280,1,1,34,1,0,3],[164,280,395,280,1,1,34,1,0,3],[178,280,395,280,1,1,34,1,0,3],[193,280,395,280,1,1,34,1,0,3],[208,280,395,280,1,1,34,1,0,3],[222,280,395,280,1,1,34,1,0,3],[237,280,395,280,1,1,34,1,0,3],[252,280,395,280,1,1,34,1,0,3],[266,280,395,280,1,1,34,1,0,3],[281,280,395,280,1,1,34,1,0,3],[296,280,395,280,1,1,34,1,0,3],[310,280,395,280,1,1,34,1,0,3],[325,280,395,280,1,1,34,1,0,3],[340,280,395,280,1,1,34,1,0,3],[354,280,395,280,1,1,34,1,0,3],[369,280,395,280,1,1,34,1,0,3],[384,280,395,280,1,1,34,1,0,3],[398,280,395,280,1,1,34,1,0,3],[413,280,395,280,1,1,34,1,0,3],[428,280,395,280,1,1,34,1,0,3],[442,280,395,280,1,1,34,1,0,3],[457,280,395,280,1,1,34,1,0,3],[472,280,395,280,1,1,34,1,0,3],[486,280,395,280,1,1,34,1,0,3],[501,280,395,280,1,1,34,1,0,3],[516,280,395,280,1,1,34,1,0,3],[530,280,395,280,1,1,34,1,0,3],[545,280,395,280,1,1,34,1,0,3],[560,280,395,280,1,1,34,1,0,3],[574,280,395,280,1,1,34,1,0,3],[589,280,395,280,1,1,34,1,0,3],[604,280,395,280,1,1,34,1,0,3],[618,280,395,280,1,1,34,1,0,3],[633,280,395,280,1,1,34,1,0,3],[648,280,395,280,1,1,34,1,0,3],[662,280,395,280,1,1,34,1,0,3],[677,280,395,280,1,1,34,1,0,3],[692,280,395,280,1,1,34,1,0,3],[706,280,395,280,1,1,34,1,0,3],[721,280,395,280,1,1,34,1,0,3],[721,280,395,280,1,1,18,1,0,3],[721,280,410,280,1,1,18,1,0,3],[721,280,425,280,1,1,18,1,0,3],[721,280,439,280,1,1,18,1,0,3],[721,280,454,280,1,1,18,1,0,3],[721,280,469,280,1,1,18,1,0,3],[721,280,483,280,1,1,18,1,0,3],[721,280,498,280,1,1,18,1,0,3],[721,280,513,280,1,1,18,1,0,3],[721,280,527,280,1,1,18,1,0,3],[721,280,542,280,1,1,18,1,0,3],[721,280,557,280,1,1,18,1,0,3],[721,280,571,280,1,1,18,1,0,3],[721,280,586,280,1,1,18,1,0,3],[721,280,601,280,1,1,18,1,0,3],[721,280,615,280,1,1,18,1,0,3],[721,280,630,280,1,1,18,1,0,3],[721,280,645,280,1,1,18,1,0,3],[721,280,660,280,1,1,18,1,0,3],[721,280,674,280,1,1,18,1,0,3],[721,280,689,280,1,1,18,1,0,3],[721,280,702,280,1,1,18,1,0,3]],
    [[95,280,174,280,0,0,0,1,0,0],[95,280,174,280,0,0,17,1,0,0],[95,280,189,280,0,0,17,1,0,0],[95,280,203,280,0,0,17,1,0,0],[95,280,218,280,0,0,17,1,0,0],[95,280,233,280,0,0,17,1,0,0],[95,280,247,280,0,0,17,1,0,0],[95,280,262,280,0,0,17,1,0,0],[95,280,277,280,0,0,17,1,0,0],[95,280,291,280,0,0,17,1,0,0],[95,280,306,280,0,0,17,1,0,0],[95,280,321,280,0,0,17,1,0,0],[95,280,335,280,0,0,17,1,0,0],[95,280,350,280,0,0,17,1,0,0],[95,280,365,280,0,0,17,1,0,1],[95,280,379,280,0,0,17,1,0,1],[95,280,381,280,0,0,34,1,0,1],[108,280,381,280,0,0,34,1,0,1],[122,280,381,280,0,0,34,1,0,1],[137,280,381,280,0,0,34,1,0,1],[152,280,381,280,0,0,34,1,0,1],[167,280,381,280,0,0,34,1,0,1],[181,280,381,280,0,0,34,1,0,1],[196,280,381,280,0,0,34,1,0,1],[211,280,381,280,0,0,34,1,0,1],[222,280,381,280,0,0,38,1,0,1],[223,276,381,280,0,0,34,1,0,1],[225,273,381,280,0,0,34,1,0,1],[240,248,381,280,0,0,34,1,0,1],[255,228,381,280,0,0,34,1,0,1],[269,212,381,280,0,0,34,1,0,1],[284,202,381,280,0,0,34,1,0,1],[299,195,381,280,0,0,34,1,0,1],[313,194,381,280,0,0,34,1,0,1],[328,197,381,280,0,0,34,1,0,1],[342,205,381,280,0,0,34,1,0,1],[357,217,381,280,0,0,34,1,0,1],[372,220,381,280,0,0,34,1,0,2],[381,220,381,280,0,0,0,1,0,2],[381,220,381,280,0,1,33,1,0,2],[377,220,381,280,0,1,33,1,0,2],[363,220,381,280,0,1,33,1,0,2],[348,220,381,280,0,1,33,1,0,2],[333,220,381,280,0,1,33,1,0,2],[319,220,381,280,0,1,33,1,0,2],[304,220,381,280,0,1,33,1,0,2],[289,220,381,280,0,1,33,1,0,2],[275,220,381,280,0,1,33,1,0,2],[260,220,381,280,0,1,33,1,0,2],[245,224,381,280,0,1,33,1,0,2],[242,226,381,280,0,1,0,1,0,2],[242,232,381,280,0,1,0,1,0,2],[242,246,381,280,0,1,0,1,0,2],[242,263,381,280,0,1,0,1,0,2],[242,280,381,280,0,1,17,1,0,2],[242,280,379,280,0,1,17,1,0,2],[242,280,365,280,0,1,17,1,0,2],[242,280,350,280,0,1,17,1,0,2],[242,280,335,280,0,1,17,1,0,2],[242,280,321,280,0,1,17,1,0,2],[242,280,306,280,0,1,17,1,0,2],[242,280,291,280,0,1,17,1,0,2],[242,280,277,280,0,1,17,1,0,2],[242,280,262,280,0,1,17,1,0,2],[242,280,247,280,0,1,17,1,0,2],[242,280,233,280,0,1,17,1,0,2],[242,280,218,280,0,1,17,1,0,2],[242,280,203,280,0,1,17,1,0,2],[242,280,189,280,0,1,17,1,0,2],[242,280,174,280,0,1,17,1,0,3],[242,280,174,280,0,1,38,1,0,3],[244,276,174,280,0,1,34,1,0,3],[256,254,174,280,0,1,34,1,0,3],[263,233,174,280,0,1,34,1,0,3],[267,216,174,280,0,1,34,1,0,3],[281,204,174,280,0,1,34,1,0,3],[296,196,174,280,0,1,34,1,0,3],[311,194,174,280,0,1,34,1,0,3],[325,196,174,280,0,1,34,1,0,3],[340,202,174,280,0,1,34,1,0,3],[355,214,174,280,0,1,34,1,0,3],[369,220,174,280,1,1,34,1,0,4],[384,220,174,280,1,1,34,1,0,4],[399,220,174,280,1,1,34,1,0,4],[413,220,174,280,1,1,34,1,0,4],[428,220,174,280,1,1,34,1,0,4],[443,220,174,280,1,1,34,1,0,4],[457,220,174,280,1,1,34,1,0,4],[472,220,174,280,1,1,34,1,0,4],[487,222,174,280,1,1,34,1,0,4],[501,229,174,280,1,1,34,1,0,4],[516,240,174,280,1,1,34,1,0,4],[531,256,174,280,1,1,34,1,0,4],[545,277,174,280,1,1,34,1,0,4],[560,280,174,280,1,1,34,1,0,4],[575,280,174,280,1,1,34,1,0,4],[589,280,174,280,1,1,34,1,0,4],[604,280,174,280,1,1,34,1,0,4],[619,280,174,280,1,1,34,1,0,4],[633,280,174,280,1,1,34,1,0,4],[648,280,174,280,1,1,34,1,0,4],[663,280,174,280,1,1,34,1,0,4],[677,280,174,280,1,1,34,1,0,4],[692,280,174,280,1,1,34,1,0,4],[707,280,174,280,1,1,34,1,0,4],[721,280,174,280,1,1,34,1,0,4],[734,280,174,280,1,1,18,1,0,4],[734,280,176,280,1,1,18,1,0,4],[734,280,191,280,1,1,18,1,0,4],[734,280,205,280,1,1,18,1,0,4],[734,280,220,280,1,1,18,1,0,4],[734,280,235,280,1,1,18,1,0,4],[734,280,249,280,1,1,18,1,0,4],[734,280,264,280,1,1,18,1,0,4],[734,280,279,280,1,1,18,1,0,4],[734,280,293,280,1,1,18,1,0,4],[734,280,308,280,1,1,18,1,0,4],[734,280,322,280,1,1,18,1,0,4],[734,280,337,280,1,1,18,1,0,4],[734,280,352,280,1,1,18,1,0,4],[734,280,366,280,1,1,18,1,0,4],[734,280,381,280,1,1,18,1,0,4],[734,280,396,280,1,1,18,1,0,4],[734,280,410,280,1,1,18,1,0,4],[734,280,425,280,1,1,18,1,0,4],[734,280,440,280,1,1,18,1,0,4],[734,280,454,280,1,1,18,1,0,4],[734,280,469,280,1,1,18,1,0,4],[734,280,484,280,1,1,18,1,0,4],[734,280,498,280,1,1,18,1,0,4],[734,280,513,280,1,1,18,1,0,4],[734,280,528,280,1,1,18,1,0,4],[734,280,542,280,1,1,18,1,0,4],[734,280,557,280,1,1,18,1,0,4],[734,280,572,280,1,1,18,1,0,4],[734,280,586,280,1,1,18,1,0,4],[734,280,601,280,1,1,18,1,0,4],[734,280,616,280,1,1,18,1,0,4],[734,280,631,280,1,1,18,1,0,4],[734,280,645,280,1,1,18,1,0,4],[734,280,660,280,1,1,18,1,0,4],[734,280,675,280,1,1,18,1,0,4],[734,280,689,280,1,1,18,1,0,4],[734,280,704,280,1,1,18,1,0,4],[734,280,717,280,1,1,18,1,0,4]],
    [[102,280,169,280,0,0,0,1,0,0],[102,280,169,280,0,0,34,1,0,0],[117,280,169,280,0,0,34,1,0,0],[131,280,169,280,0,0,34,1,0,0],[133,280,169,280,0,0,17,1,0,0],[133,280,182,280,0,0,17,1,0,0],[133,280,197,280,0,0,17,1,0,0],[133,280,211,280,0,0,17,1,0,0],[133,280,226,280,0,0,17,1,0,0],[133,280,241,280,0,0,17,1,0,0],[133,280,255,280,0,0,17,1,0,0],[133,280,252,280,0,1,17,1,0,0],[133,280,237,280,0,1,17,1,0,0],[133,280,230,280,0,1,26,1,0,0],[133,280,231,276,0,1,18,1,0,0],[133,280,237,266,0,1,18,1,0,0],[133,280,252,243,0,1,18,1,0,0],[133,280,266,224,0,1,18,1,0,0],[133,280,281,209,0,1,18,1,0,0],[133,280,296,200,0,1,18,1,0,0],[133,280,310,195,0,1,18,1,0,0],[133,280,325,194,0,1,18,1,0,0],[133,280,339,198,0,1,18,1,0,0],[133,280,354,207,0,1,18,1,0,0],[133,280,369,220,0,1,18,1,0,0],[133,280,383,220,0,1,18,1,0,0],[133,280,398,220,0,1,18,1,0,0],[133,280,413,220,0,1,18,1,0,0],[133,280,416,220,0,1,64,1,0,0],[133,280,584,280,0,1,64,1,0,0],[133,280,584,280,0,1,18,1,0,0],[133,280,595,280,0,1,18,1,0,0],[133,280,610,280,0,1,18,1,0,1],[133,280,615,280,0,1,34,1,0,1],[142,280,615,280,0,1,34,1,0,1],[157,280,615,280,0,1,34,1,0,1],[172,280,615,280,0,1,34,1,0,1],[186,280,615,280,0,1,34,1,0,1],[201,280,615,280,0,1,34,1,0,1],[216,280,615,280,0,1,34,1,0,1],[230,280,615,280,0,1,34,1,0,2],[232,280,615,280,0,1,18,1,0,2],[232,280,628,280,0,1,18,1,0,2],[232,280,643,280,0,1,18,1,0,2],[232,280,657,280,0,1,18,1,0,2],[232,280,672,280,0,1,18,1,0,3],[232,280,676,280,0,1,17,1,0,3],[232,280,665,280,0,1,17,1,0,3],[232,280,650,280,0,1,17,1,0,3],[232,280,635,280,0,1,17,1,0,3],[232,280,621,280,1,1,17,1,0,4],[232,280,613,280,1,1,34,1,0,4],[240,280,613,280,1,1,34,1,0,4],[254,280,613,280,1,1,34,1,0,4],[269,280,613,280,1,1,34,1,0,4],[284,280,613,280,1,1,34,1,0,4],[298,280,613,280,1,1,34,1,0,4],[313,280,613,280,1,1,34,1,0,4],[327,280,613,280,1,1,34,1,0,4],[342,280,613,280,1,1,34,1,0,4],[357,280,613,280,1,1,34,1,0,4],[371,280,613,280,1,1,34,1,0,4],[386,280,613,280,1,1,34,1,0,4],[401,280,613,280,1,1,34,1,0,4],[415,280,613,280,1,1,34,1,0,4],[430,280,613,280,1,1,34,1,0,4],[445,280,613,280,1,1,34,1,0,4],[459,280,613,280,1,1,34,1,0,4],[474,280,613,280,1,1,34,1,0,4],[489,280,613,280,1,1,34,1,0,4],[503,280,613,280,1,1,34,1,0,4],[518,280,613,280,1,1,34,1,0,4],[533,280,613,280,1,1,34,1,0,4],[547,280,613,280,1,1,34,1,0,4],[562,280,613,280,1,1,34,1,0,4],[577,280,613,280,1,1,34,1,0,4],[591,280,613,280,1,1,34,1,0,4],[606,280,613,280,1,1,34,1,0,4],[621,280,613,280,1,1,34,1,0,4],[636,280,613,280,1,1,34,1,0,4],[650,280,613,280,1,1,34,1,0,4],[665,280,613,280,1,1,34,1,0,4],[680,280,613,280,1,1,34,1,0,4],[680,280,613,280,1,1,18,1,0,4],[680,280,628,280,1,1,18,1,0,4],[680,280,643,280,1,1,18,1,0,4],[680,280,657,280,1,1,18,1,0,4],[680,280,672,280,3,1,18,1,0,4],[680,280,679,280,3,1,34,1,0,4],[687,280,679,280,3,1,34,1,0,4],[702,280,679,280,3,1,34,1,0,4],[716,280,679,280,3,1,34,1,0,4],[731,280,679,280,3,1,34,1,0,4],[746,280,679,280,3,1,34,1,0,4],[760,280,679,280,3,1,34,1,0,4],[760,280,679,280,3,1,18,1,0,4],[760,280,694,280,3,1,18,1,0,4],[760,280,709,280,3,1,18,1,0,4],[760,280,723,280,3,1,18,1,0,4],[760,280,738,280,3,1,18,1,0,4],[760,280,745,280,3,1,18,1,0,4]]];

  // Independent practice scenes teach the controls without revealing the level route.
  const introductions = [
    ['Mirror step', 'One direction key controls two people at the same time, and Jin Yi will walk in the opposite direction of Qing Yi.', '→ Green clothes go to the right, gold clothes go to the left', 'opposite direction', 50, [18,35,44,0], [82,65,56,0], []],
    ['Steps and stone gates', 'Pressing your foot on the pedal will raise the gate. Release the pedal and the gate falls.', 'Have one person stand on the pedal', 'pedal pressure', 40, [16,28,39,0], [56,66,85,0], ['plate','gate']],
    ['Split key jump', 'Tsing Yi uses ↑ or W to jump, and Gold Yi uses ↓ or S. You can have two people jump separately.', '↑ Tsing Yi Dance ↓ Jin Yi Dance', 'footing platform', 67, [20,43,73,42], [28,48,82,32], ['platform']],
    ['Switch body method', 'Press X to switch movement methods. In Mirror Step, the two people walk in opposite directions, and in Unistep, they walk in the same direction.', 'X switch body method', 'In step', 48, [16,38,68,0], [25,47,77,0], []],
    ['double pedal', 'Some gates require two people each to hold down a pedal. The door will only open when both blocks are pressed down.', 'Have two people step on the pedals at the same time', 'Press both pieces at the same time', 49, [13,29,39,0], [73,67,58,0], ['plate','plate','gate']],
    ['selective stone gate', 'This kind of stone gate only blocks travelers marked on the screen. The other person will not be blocked when passing by, so the original distance between the two will change.', 'Watch who the gate blocks', 'Only block Tsing Yi', 54, [23,39,47,0], [78,64,36,0], ['gate']],
  ];

  function drawDemoFixtures(kinds, markerPosition) {
    const container = document.querySelector('#hint-demo-fixtures');
    container.replaceChildren();
    let gateCount = 0;
    let plateCount = 0;
    for (const kind of kinds) {
      const piece = document.createElement('span');
      piece.className = 'hint-feature ' + kind;
      if (kind === 'gate') Object.assign(piece.style, {left: (65 + gateCount++ * 12) + '%', width:'3%', height:'54px'});
      if (kind === 'plate') Object.assign(piece.style, {left: Math.min(85, markerPosition - 5 + plateCount++ * 17) + '%', width:'10%', height:'5px'});
      if (kind === 'thorn-cover') {
        piece.className = 'hint-feature hazard demo-thorn-cover';
        Object.assign(piece.style, {left:'57%', width:'17%', height:'12px'});
      }
      if (kind === 'passage') {
        for (const x of [32, 76]) {
          const arch = document.createElement('span');
          arch.className = 'hint-feature exit';
          Object.assign(arch.style, {left:x + '%', width:'7%', height:'31px'});
          container.append(arch);
        }
        continue;
      }
      if (kind === 'platform') Object.assign(piece.style, {left:'55%', width:'34%', height:'7px', bottom:'60px'});
      container.append(piece);
    }
  }
  introductions[6] = ['bridge pedal', 'After releasing the safety, step on the retracting pedal and the bridge plate will retract. Travelers standing on the bridge will fall to the lower level. Hold J to keep the Tsing Yi, and hold K to keep the Gold Yi.', 'When the bridge retracts, travelers fall to the lower level', 'bridge pedal', 62, [40,40,40,38], [52,62,68,0], ['platform','plate']];
  introductions[7] = ['Thorn cover', 'By stepping on the connected pedal, the cover will close and travelers can walk over the thorn slot. Release the pedal and the thorn grooves are revealed again.', 'Step on the pedal and look at the cover', 'control pedal', 36, [15,28,36,0], [50,66,85,0], ['plate','thorn-cover']];
  introductions[8] = ['One-way secret passage', 'Stand at the entrance and press E, and the traveler will come out from the other end. The companions remained where they were. You cannot return from the secret passage exit.', 'Press E after standing firm', 'Entrance', 35, [16,34,78,0], [26,26,26,0], ['passage']];
  introductions[10] = ['sequence pedal', 'The sequence gate only records the moment when the traveler first steps on the pedal. If the order is correct, the gate will remember one more step; if you step on it wrongly, it will be reset. To record the same pedal twice, you have to leave it first and then press it again.', 'Look at the count by the gate', 'Step on first, leave, step on again', 40, [16,39,68,0], [56,61,83,0], ['plate','gate']];
  let introTimer;
  let replayTimer;

  function paintPlateGuide(container, level) {
    container.replaceChildren();
    const group = new Map();
    for (const name of Object.keys(level.plates ?? {})) {
      for (const type of plateTypes(level, name)) {
        if (!group.has(type)) group.set(type, []);
        group.get(type).push(name);
      }
    }
    for (const [type, names] of group) {
      const [color, mark, title, description] = plateStyles[type];
      const entry = document.createElement('li');
      entry.style.setProperty('--plate-color', color);
      const badge = document.createElement('strong');
      badge.textContent = mark + ' ' + title;
      const details = document.createElement('span');
      details.textContent = description;
      const locations = document.createElement('small');
      locations.textContent = 'This level: ' + names.join(', ');
      details.append(locations);
      const toggle = document.createElement('button');
      toggle.type = 'button';
      toggle.className = 'plate-demo-toggle';
      toggle.textContent = '▶ Demo';
      toggle.setAttribute('aria-label', 'Demo' + title + 'Usage');
      toggle.setAttribute('aria-expanded', 'false');
      const demo = document.createElement('div');
      demo.className = 'plate-mini ' + type;
      demo.hidden = true;
      const picture = document.createElement('div');
      picture.className = 'plate-mini-picture';
      picture.setAttribute('aria-hidden', 'true');
      for (const part of ['floor','board','walker','partner','fixture']) {
        const shape = document.createElement('i');
        shape.className = 'plate-mini-' + part;
        picture.append(shape);
      }
      const caption = document.createElement('span');
      caption.textContent = {
        sequence: 'If you step on it, you will remember one step → If you leave, it will not count → If you step on it, you will remember the next step',
        switch: 'The two of them stand separately → press X to change steps',
        cover: 'Press and hold → the cover is closed → the thorn groove is exposed after releasing it',
        safety: 'Step on the safety board → unlock → the launch pad is valid',
        bridge: 'The insurance is released → step on the retracting bridge → release to reset',
        both: 'If one person stands first, the gate won\'t move → Open after the second person stands.',
        latch: 'The opening conditions are met → the gate rises → it remains open after leaving',
        hold: 'Step on the gate → leave the gate',
      }[type];
      demo.append(picture, caption);
      toggle.onclick = () => {
        demo.hidden = !demo.hidden;
        toggle.textContent = demo.hidden ? '▶ Demo' : 'close';
        toggle.setAttribute('aria-expanded', String(!demo.hidden));
      };
      entry.append(badge, details, toggle, demo);
      container.append(entry);
    }
    container.hidden = !group.size;
  }

  function startLevel(index) {
    reset(index);
    const introduction = introductions[index];
    if (!introduction && !game.level.plates) {
      canvas.focus({ preventScroll: true });
      return;
    }
    showHint(introduction ?? ['Pedal rules for this level', '', '', '', 0, [0,0,0,0], [0,0,0,0], []]);
    if (!game.level.plates) introTimer = setTimeout(() => hintDialog.close(), 8500);
  }

  function showHint(introduction) {
    hintDialog.classList.toggle('solution-view', !introduction);
    clearInterval(replayTimer);
    clearTimeout(introTimer);
    const [description, keysCaption, marker, markerPosition, solid, echo, fixtures] = introduction?.slice(1) ?? [];
    const mapSection = document.querySelector('#hint-map-section');
    const scene = document.querySelector('#hint-scene');
    mapSection.hidden = Boolean(introduction);
    scene.hidden = !introduction || !description;
    const guide = document.querySelector('#intro-plate-guide');
    paintPlateGuide(guide, game.level);
    guide.hidden ||= !introduction;
    document.querySelector('#hint-keys').hidden = !introduction || !keysCaption;
    document.querySelector('#hint-description').hidden = !introduction || !description;
    const rewatch = document.querySelector('#hint-rewatch');
    rewatch.hidden = Boolean(introduction) || !introductions[game.index];
    rewatch.onclick = () => showHint(introductions[game.index]);
    if (!introduction) {
      playSolution();
    } else {
      scene.classList.toggle('passage-demo', fixtures.includes('passage'));
      scene.classList.toggle('bridge-demo', introduction[0] === 'bridge pedal');
      drawDemoFixtures(fixtures, markerPosition);
    }
    stopCountdown();
    keys.clear();
    jump = false;
    dashJump = false;
    document.querySelector('#hint-title').textContent = introduction?.[0] ?? game.level.name + ' · hint';
    document.querySelector('#hint-close').textContent = introduction ? 'Start level' : 'Continue';
    if (introduction) {
      document.querySelector('#hint-description').textContent = description;
      document.querySelector('#hint-keys').textContent = keysCaption;
      const markerElement = document.querySelector('#hint-marker');
      markerElement.textContent = marker;
      markerElement.style.setProperty('--marker', markerPosition + '%');
      for (const [id, positions] of [['#hint-solid', solid], ['#hint-echo', echo]]) {
        const actor = document.querySelector(id);
        const [start, middle, end, lift] = positions;
        actor.style.setProperty('--from', start + '%');
        actor.style.setProperty('--mid', middle + '%');
        actor.style.setProperty('--to', end + '%');
        actor.style.setProperty('--lift', lift + 'px');
      }
    }
    if (!hintDialog.open) hintDialog.showModal();
  }

  function playSolution() {
    const steps = document.querySelector('#hint-solution');
    steps.replaceChildren();
    for (const instruction of solutionSteps[game.index]) {
      const item = document.createElement('li');
      item.textContent = instruction;
      steps.append(item);
    }
    const replayCanvas = document.querySelector('#hint-replay');
    const replayContext = replayCanvas.getContext('2d');
    const caption = document.querySelector('#hint-replay-caption');
    const replay = newGame(game.index);
    const frames = solutionFrames[game.index];
    const controls = ['←', '→', '↑ Tsing Yi Jump', '↓ Jinyi jumps', 'J stay in Tsing Yi', 'K Liujinyi', 'E Enter the secret passage'];
    let index = 0;
    function paint() {
      const [x, y, echoX, echoY, openGates, mode, action, bridgeVisible, coverClosed, sequenceIndex] = frames[Math.min(index, frames.length - 1)];
      replay.players[0].x = x;
      replay.players[0].y = y;
      replay.players[1].x = echoX;
      replay.players[1].y = echoY;
      replay.axis = mode ? 'Y' : 'X';
      replay.sequenceIndex = sequenceIndex;
      replay.won = index >= frames.length - 1;
      for (const player of replay.players) player.grounded = player.y === floor ||
        (replay.level.layers ?? (replay.level.layer ? [replay.level.layer] : [])).some(([, , surface]) => player.y === surface);
      draw(performance.now(), replayContext, replay, replayCanvas, openGates, action, Boolean(bridgeVisible), Boolean(coverClosed));
      const labels = controls.filter((_, bit) => action & (1 << bit));
      const message = replay.won ? (sealDimensions[game.index] ? 'The two of them arrived at the exit at the same time and opened the stone circle.' : 'Both of them arrived at the exit at the same time and cleared customs') : labels.join('　') || 'Stop and wait';
      if (caption.textContent !== message) caption.textContent = message;
      index = (index + 1) % (frames.length + 20);
    }
    paint();
    if (!reducedMotion.matches) replayTimer = setInterval(paint, 70);
  }

  document.querySelector('#hint-button').onclick = () => showHint();
  hintDialog.addEventListener('close', () => {
    clearTimeout(introTimer);
    clearInterval(replayTimer);
    lastX.fill(null);
    wasGrounded.fill(true);
    plateDepth.clear();
    gateTimes.clear();
    if (!game.won) canvas.focus({ preventScroll: true });
  });
  const welcome = document.querySelector('#welcome');
  const levelMenu = document.querySelector('#level-menu');
  const gameScreen = document.querySelector('#game-screen');
  const nickname = document.querySelector('#nickname');
  const menuTitle = document.querySelector('#menu-title');
  const greeting = document.querySelector('#player-greeting');
  const levelGrid = document.querySelector('#level-grid');
  let profile = {};
  try {
    profile = JSON.parse(localStorage.getItem('tongxing.profile') || '{}') || {};
  } catch {
    // Local storage may be unavailable for offline files.
  }
  let activePlayer = '';
  const previewPlayerKey = 'tongxing.unlockedPreviewPlayer';
  let previewPlayer = '';
  try { previewPlayer = localStorage.getItem(previewPlayerKey) || ''; } catch {}
  previewPlayer ||= typeof profile.name === 'string' ? profile.name.trim() : '';
  const savedPlayers = document.querySelector('#saved-players');
  const progressStatus = document.querySelector('#player-progress');
  const sessionProgress = new Map();
  let storedPlayers = [];
  try {
    const names = JSON.parse(localStorage.getItem('tongxing.players') || '[]');
    if (Array.isArray(names)) storedPlayers = names.filter(name => typeof name === 'string');
  } catch {
    // Nickname selection can still work in memory.
  }

  function closeSavedPlayers() {
    savedPlayers.hidden = true;
    nickname.setAttribute('aria-expanded', 'false');
  }

  function updateSavedPlayers() {
    savedPlayers.replaceChildren();
    for (const name of storedPlayers) {
      const option = document.createElement('button');
      option.type = 'button';
      option.textContent = name;
      option.onclick = () => {
        nickname.value = name;
        nickname.focus();
        closeSavedPlayers();
        saveProfile();
      };
      savedPlayers.append(option);
    }
    closeSavedPlayers();
  }

  function openSavedPlayers() {
    if (!storedPlayers.length) return;
    savedPlayers.hidden = false;
    nickname.setAttribute('aria-expanded', 'true');
  }

  nickname.addEventListener('focus', openSavedPlayers);
  nickname.addEventListener('click', openSavedPlayers);
  const nicknameField = document.querySelector('#nickname-field');
  nicknameField.addEventListener('focusout', event => {
    if (!nicknameField.contains(event.relatedTarget)) closeSavedPlayers();
  });
  nicknameField.addEventListener('keydown', event => {
    if (event.key === 'Escape' && !savedPlayers.hidden) {
      nickname.focus();
      closeSavedPlayers();
      event.preventDefault();
    }
    if (event.key === 'ArrowDown' && event.target === nickname && storedPlayers.length) {
      openSavedPlayers();
      savedPlayers.firstElementChild.focus();
      event.preventDefault();
    }
  });
  updateSavedPlayers();
  nickname.value = typeof profile.name === 'string' ? profile.name : '';
  musicEnabled.checked = profile.music !== false;
  soundEnabled.checked = profile.sound !== false;
  soundVolume.value = Number.isFinite(profile.soundVolume) ? profile.soundVolume : 80;
  function showSoundVolume() { soundVolumeValue.textContent = soundVolume.value + '%'; }
  showSoundVolume();
  soundVolume.oninput = () => { showSoundVolume(); saveProfile(); };
  async function previewSound() {
    await prepareEffectsAudio();
    playEffectSound('plate');
  }
  soundVolume.onchange = previewSound;
  document.querySelector('#sound-preview').onclick = previewSound;
  soundEnabled.onchange = () => { saveProfile(); prepareEffectsAudio(); };
  volume.value = Number.isFinite(profile.volume) ? profile.volume : 32;

  function saveProfile() {
    try {
      localStorage.setItem('tongxing.profile', JSON.stringify({
        name: nickname.value.trim(), music: musicEnabled.checked, sound: soundEnabled.checked, soundVolume: Number(soundVolume.value), volume: Number(volume.value),
      }));
    } catch {
      // Settings still apply for this session.
    }
  }

  const themedNames = [
    'Matsumatsuki', 'take photos', 'Tingsongke', 'fogwalker', 'Boating on mountains and moons', 'Shiyingke',
    'Qinglan', 'Evening star leads the way', 'Returning guests under the moon', 'Walking in the pine breeze', 'Traveler on Cloud Path', 'double shadow ferry',
    'Light Crossing Qingfeng', 'Picking up stars in the long night', 'distant mountain echo', 'Moonlight Stone Path',
  ];
  nickname.addEventListener('input', saveProfile);
  document.querySelector('#nickname-roll').onclick = () => {
    const candidates = themedNames.filter(name => name !== nickname.value.trim());
    nickname.value = candidates[Math.floor(Math.random() * candidates.length)];
    saveProfile();
    nickname.focus();
  };

  let duckMusicUntil = 0;
  let duckTimer;
  function applyVolume() {
    const base = Number(volume.value) / 100 * (selectedTrack === homeTrack ? 1 : .6);
    music.volume = base * (performance.now() < duckMusicUntil ? .28 : 1);
    volumeValue.textContent = volume.value + '%';
  }

  const homeMusicStatus = document.querySelector('#home-music-status');
  let musicAudible = false;
  function setMusicStatus(message) {
    musicStatus.textContent = message;
    homeMusicStatus.textContent = message;
    homeMusicStatus.hidden = !message;
  }
  music.addEventListener('playing', () => {
    musicAudible = true;
    setMusicStatus('');
  });
  music.addEventListener('pause', () => { musicAudible = false; });
  function syncMusic() {
    setMusicStatus('');
    if (!musicEnabled.checked) {
      music.pause();
      return;
    }
    music.play().catch(error => {
      if (!musicEnabled.checked || error.name === 'AbortError') return;
      setMusicStatus(error.name === 'NotAllowedError'
        ? 'Click on the page or press any key to play the soundtrack.'
        : 'The soundtrack cannot be loaded temporarily, please check the network.');
    });
  }

  applyVolume();
  syncMusic();
  function unlockAudio() {
    if (musicEnabled.checked && !musicAudible) syncMusic();
    if (soundEnabled.checked && audioContext?.state !== 'running') prepareEffectsAudio();
  }
  window.addEventListener('pointerdown', unlockAudio, { capture: true });
  window.addEventListener('keydown', unlockAudio, { capture: true });
  window.addEventListener('pointerup', unlockAudio, { capture: true });
  musicEnabled.onchange = () => { saveProfile(); syncMusic(); };
  volume.oninput = () => { applyVolume(); saveProfile(); };
  for (const id of ['welcome-settings', 'menu-settings', 'game-settings']) {
    document.querySelector('#' + id).onclick = () => {
      keys.clear();
      settings.showModal();
    };
  }

  settings.addEventListener('close', () => {
    if (!gameScreen.hidden && !game.won) canvas.focus({ preventScroll: true });
  });

  function showMenu() {
    keys.clear();
    welcome.hidden = true;
    gameScreen.hidden = true;
    levelMenu.hidden = false;
    greeting.textContent = nickname.value.trim() + ', where to start?';
    const index = isUnlocked(game.index) ? game.index : 0;
    menuButtons[index].closest('details').open = true;
    previewLevel(index);
    menuTitle.focus();
  }

  document.querySelector('#profile-form').onsubmit = event => {
    event.preventDefault();
    nickname.value = nickname.value.trim();
    if (!nickname.value) { nickname.focus(); return; }
    syncMusic();
    prepareEffectsAudio();
    activePlayer = nickname.value;
    previewPlayer ||= activePlayer;
    try { localStorage.setItem(previewPlayerKey, previewPlayer); } catch {}
    if (!storedPlayers.includes(activePlayer)) {
      storedPlayers = [...storedPlayers, activePlayer];
      updateSavedPlayers();
    }
    loadProgress();
    saveProfile();
    saveProgress();
    showMenu();
  };
  function showHome() {
    selectTrack(homeTrack);
    applyVolume();
    advanceAt = null;
    keys.clear();
    picker.open = false;
    gameScreen.hidden = true;
    levelMenu.hidden = true;
    welcome.hidden = false;
    nickname.select();
  }
  document.querySelector('#back-home').onclick = showHome;
  document.querySelector('#game-home').onclick = showHome;
  const keys = new Set();
  let game = newGame();
  let brambleNoticeUntil = 0;
  let dashJump = false;
  let jump = false;

  const cleared = new Set();

  function loadProgress() {
    cleared.clear();
    const wins = new Set(sessionProgress.get(activePlayer) ?? []);
    try {
      const saved = JSON.parse(localStorage.getItem('tongxing.progress.' + activePlayer) || '[]');
      if (Array.isArray(saved)) for (const index of saved) wins.add(index);
    } catch {
      // Retain this session's wins if saved progress cannot be read.
    }
    for (const index of wins) if (Number.isInteger(index) && index >= 0 && index < levels.length) cleared.add(index);
    updateLevelLocks();
  }

  function saveProgress() {
    sessionProgress.set(activePlayer, [...cleared]);
    let saved = true;
    try {
      const key = 'tongxing.progress.' + activePlayer;
      const previous = JSON.parse(localStorage.getItem(key) || '[]');
      const wins = new Set(Array.isArray(previous) ? previous : []);
      for (const index of cleared) wins.add(index);
      localStorage.setItem(key, JSON.stringify([...wins]));
      const previousNames = JSON.parse(localStorage.getItem('tongxing.players') || '[]');
      storedPlayers = [...new Set([...(Array.isArray(previousNames) ? previousNames.filter(name => typeof name === 'string') : []), ...storedPlayers])];
      localStorage.setItem('tongxing.players', JSON.stringify(storedPlayers));
      updateSavedPlayers();
    } catch {
      saved = false;
    }
    progressStatus.textContent = 'Completed ' + cleared.size + ' / ' + levels.length + '' +
      (saved ? '' : ' · This browser cannot be saved for next time');
  }

  function isUnlocked(index) {
    return (Boolean(activePlayer) && activePlayer === previewPlayer) || index === 0 || cleared.has(index - 1);
  }

  function updateLevelLocks() {
    for (const buttons of [levelButtons, menuButtons]) {
      buttons.forEach((button, index) => {
        const locked = !isUnlocked(index);
        button.disabled = locked;
        const label = levelLabel(index);
        if (buttons === menuButtons) {
          button.lastElementChild.textContent = locked ? 'Locked' : cleared.has(index) ? 'Completed' : '';
        } else {
          button.textContent = locked ? label + ' · Locked' : label;
        }
        button.setAttribute('aria-label', locked ? label + ', you need to clear the previous level first' : label);
        button.title = locked ? 'Customs clearance ' + index + ' Unlock after closing' : '';
      });
    }
  }
  function reset(index) {
    game = newGame(index);
    paintPlateGuide(document.querySelector('#level-plate-guide'), game.level);
    selectTrack(playTrack);
    effects.length = 0;
    victoryAt = null;
    sealSolved = !sealDimensions[index];
    applyVolume();
    document.querySelector('#solid-jump-control').hidden = !game.jumpControls[0];
    document.querySelector('#echo-jump-control').hidden = !game.jumpControls[1];
    document.querySelector('#axis-control').hidden = !game.level.switches;
    document.querySelector('#passage-controls').hidden = !game.level.passages;
    document.querySelector('#park-controls').hidden = !game.level.canPark;
    document.querySelector('#park-echo-controls').hidden = !game.level.canPark;
    for (const button of touchButtons) {
      const control = button.dataset.control;
      if (control) button.hidden = document.getElementById(control).hidden;
      delete button.dataset.held;
    }
    touchKeys.clear();
    landscape.src = levelScenery[index][0];
    brambleNoticeUntil = 0;
    keys.clear();
    result.hidden = true;
    advanceAt = null;
    countdown.hidden = true;
    next.disabled = true;
    playfield.hidden = false;
    picker.open = false;
    currentLevel.textContent = levelLabel(index);
    levelButtons.forEach((button, levelIndex) => {
      if (levelIndex === index) button.setAttribute('aria-current', 'true');
      else button.removeAttribute('aria-current');
    });
    lastX.fill(null);
    wasGrounded.fill(true);
    facing[0] = 1;
    facing[1] = index === 2 ? 1 : -1;
    strides.fill(0);
    dust.length = 0;
    plateDepth.clear();
    gateTimes.clear();
    dashJump = false;
    jump = false;
    canvas.focus({ preventScroll: true });
  }

  const picker = document.querySelector('#level-picker');
  const currentLevel = document.querySelector('#current-level');
  const levelOptions = document.querySelector('#level-options');
  const levelButtons = [];
  const menuButtons = [];
  const next = document.querySelector('#next');
  const restart = document.querySelector('#restart');
  const playfield = document.querySelector('#playfield');
  const result = document.querySelector('#result');
  const resultTitle = document.querySelector('#result-title');
  const resultMessage = document.querySelector('#result-message');
  const countdown = document.querySelector('#result-countdown');
  let advanceAt = null;
  const resultArt = document.querySelector('#result-art');
  const resultIllustrations = [
    ['victory-1.jpg', 'The two travelers met at the Shimen by Mirror Lake.'],
    ['victory-2.jpg', 'One traveler steps on the stone slab, another passes through the illuminated door'],
    ['victory-3.jpg', 'Two travelers jumped over the pumice stone and climbed to the high platform under the moon'],
    ['victory-4.jpg', 'Two mountain roads intersect and two travelers meet'],
    ['victory-5.jpg', 'The two travelers passed through the last stone door and came under the starry sky'],
  ];

  const levelScenery = [
    [resultIllustrations[0][0], .00, .52, '#19354738'],
    [resultIllustrations[1][0], .03, .54, '#2a2c214a'],
    [resultIllustrations[2][0], .08, .32, '#221e3a55'],
    [resultIllustrations[3][0], .06, .32, '#2c32294a'],
    [resultIllustrations[4][0], .11, .19, '#242b3b45'],
    [resultIllustrations[2][0], .00, .66, '#34275562'],
    [resultIllustrations[1][0], .11, .34, '#3b2a214a'],
    [resultIllustrations[0][0], .07, .82, '#14405738'],
    ['play-landscape.jpg', .02, .41, '#16463b45'],
    [resultIllustrations[4][0], .02, .05, '#14254738'],
    [resultIllustrations[1][0], .04, .67, '#29322d48'],
    [resultIllustrations[2][0], .08, .15, '#26294362'],
    [resultIllustrations[4][0], .09, .54, '#28304548'],
  ];

  function updateCountdown(now) {
    if (advanceAt === null) return;
    const seconds = Math.ceil((advanceAt - now) / 1000);
    if (seconds <= 0) {
      advanceLevel();
      return;
    }
    const message = seconds + ' Enter the next level in seconds';
    if (countdown.textContent !== message) countdown.textContent = message;
  }

  function stopCountdown() {
    if (advanceAt === null) return;
    advanceAt = null;
    countdown.textContent = 'Auto-advance paused';
  }

  function showResult(now = performance.now()) {
    const [image, description] = resultIllustrations[game.level.illustration ?? game.index];
    resultArt.src = image;
    resultArt.alt = description;
    cleared.add(game.index);
    saveProgress();
    updateLevelLocks();
    const allCleared = cleared.size === levels.length;
    resultTitle.textContent = allCleared ? 'All levels cleared' : 'Level ' + (game.index + 1) + ' cleared';
    resultMessage.textContent = 'Completed ' + cleared.size + ' / ' + levels.length + '';
    next.disabled = game.index === levels.length - 1;
    playfield.hidden = true;
    result.hidden = false;
    countdown.hidden = next.disabled;
    if (!next.disabled) {
      advanceAt = now + 3000;
      updateCountdown(now);
    }
    resultTitle.focus();
  }

  restart.onclick = () => reset(game.index);
  document.querySelector('#replay').onclick = () => startLevel(game.index);
  const axis = document.querySelector('#axis');
  const atlasArt = document.querySelector('#atlas-art');
  const atlasName = document.querySelector('#atlas-name');
  const chapters = [
    { title: 'Mirror Lake into the Mountain', end: 5 },
    { title: 'Looking for bridges and trails', end: 10 },
    { title: 'Deep mountain stone pass', end: levels.length },
  ];
  const chapterRows = chapters.map(({ title }) => {
    const chapter = document.createElement('details');
    chapter.className = 'atlas-chapter';
    chapter.setAttribute('name', 'atlas-chapters');
    const heading = document.createElement('summary');
    heading.textContent = title;
    const rows = document.createElement('div');
    rows.className = 'atlas-rows';
    const indicator = document.createElement('span');
    indicator.className = 'atlas-indicator';
    indicator.hidden = true;
    indicator.setAttribute('aria-hidden', 'true');
    rows.append(indicator);
    chapter.append(heading, rows);
    levelGrid.insertBefore(chapter, levelGrid.lastElementChild);
    return { chapter, rows, indicator };
  });
  let previewIndex = -1;
  function previewLevel(index) {
    const button = menuButtons[index];
    if (previewIndex !== index) {
      if (previewIndex >= 0) delete menuButtons[previewIndex].dataset.preview;
      previewIndex = index;
      atlasArt.src = levelScenery[index][0];
      atlasName.textContent = levels[index].name;
    }
    button.dataset.preview = 'true';
    for (const { rows, indicator } of chapterRows) {
      indicator.hidden = button.parentElement !== rows;
      if (!indicator.hidden) {
        rows.style.setProperty('--row-y', button.offsetTop + 'px');
        rows.style.setProperty('--row-height', button.offsetHeight + 'px');
      }
    }
  }
  levels.forEach((level, index) => {
    const label = levelLabel(index);
    const option = document.createElement('button');
    option.type = 'button';
    option.textContent = label;
    option.onclick = () => {
      if (!isUnlocked(index)) return;
      startLevel(index);
      picker.open = false;
      canvas.focus();
    };
    if (index === game.index) option.setAttribute('aria-current', 'true');
    levelButtons.push(option);
    levelOptions.insertBefore(option, levelOptions.lastElementChild);

    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'atlas-row';
    const number = document.createElement('span');
    number.className = 'atlas-number';
    number.textContent = String(index + 1).padStart(2, '0');
    const name = document.createElement('span');
    name.textContent = level.name;
    const state = document.createElement('span');
    state.className = 'atlas-state';
    button.append(number, name, state);
    button.addEventListener('focus', () => previewLevel(index));
    button.addEventListener('pointerenter', () => previewLevel(index));
    button.onclick = () => {
      if (!isUnlocked(index)) return;
      levelMenu.hidden = true;
      gameScreen.hidden = false;
      startLevel(index);
    };
    menuButtons.push(button);
    chapterRows[chapters.findIndex(({ end }) => index < end)].rows.append(button);
  });
  for (const { chapter, rows } of chapterRows) {
    chapter.addEventListener('toggle', () => {
      if (!chapter.open || levelMenu.hidden) return;
      const index = menuButtons.findIndex(button => button.parentElement === rows);
      if (index >= 0) previewLevel(menuButtons[previewIndex]?.parentElement === rows ? previewIndex : index);
    });
  }
  window.addEventListener('resize', () => {
    if (!levelMenu.hidden && previewIndex >= 0) previewLevel(previewIndex);
  });
  updateLevelLocks();
  axis.onclick = () => { switchAxis(game); canvas.focus({ preventScroll: true }); };
  function advanceLevel() {
    if (!game.won || game.index === levels.length - 1) return;
    startLevel(game.index + 1);
  }
  next.onclick = advanceLevel;
  function pressGameKey(code) {
    if (['ArrowUp', 'KeyW', 'Space'].includes(code)) jump = true;
    if (['ArrowDown', 'KeyS'].includes(code)) dashJump = true;
    if (code === 'KeyX') switchAxis(game);
    if (code !== 'KeyE') return;
    const before = game.players.map(player => ({ x: player.x, y: player.y }));
    enterPassage(game);
    const now = performance.now();
    game.players.forEach((player, index) => {
      if (player.x === before[index].x && player.y === before[index].y) return;
      addEffect('passage', before[index].x, before[index].y - 15, now);
      addEffect('passage', player.x, player.y - 15, now, false);
    });
  }
  window.addEventListener('pointerdown', stopCountdown, { capture: true });
  window.addEventListener('wheel', stopCountdown, { passive: true });
  window.addEventListener('keydown', event => {
    if (!event.repeat) stopCountdown();
    if (gameScreen.hidden || settings.open || hintDialog.open || sealDialog.open) return;
    if (event.code === 'Escape' && picker.open) {
      picker.open = false;
      picker.querySelector('summary').focus();
      return;
    }
    if (event.altKey || event.ctrlKey || event.metaKey) return;
    if (event.code === 'Space' && ['BUTTON', 'SUMMARY'].includes(event.target?.tagName)) return;
    if (event.code === 'KeyR') {
      if (!event.repeat) reset(game.index);
      return;
    }
    if (game.won) return;
    if (['ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown', 'Space'].includes(event.code)) event.preventDefault();
    keys.add(event.code);
    if (!event.repeat) pressGameKey(event.code);
  }, { capture: true });
  window.addEventListener('keyup', event => keys.delete(event.code));
  const touchKeys = new Map();
  const touchButtons = document.querySelectorAll('.touch-controls button');
  for (const button of touchButtons) {
    const code = button.dataset.key;
    button.addEventListener('pointerdown', event => {
      if (event.button !== 0 || game.won || touchKeys.has(code)) return;
      event.preventDefault();
      button.setPointerCapture(event.pointerId);
      touchKeys.set(code, event.pointerId);
      button.dataset.held = '';
      pressGameKey(code);
    });
    const release = event => {
      if (touchKeys.get(code) !== event.pointerId) return;
      touchKeys.delete(code);
      delete button.dataset.held;
    };
    for (const event of ['pointerup', 'pointercancel', 'lostpointercapture']) {
      button.addEventListener(event, release);
    }
    button.addEventListener('click', event => {
      if (event.detail === 0 && !game.won) pressGameKey(code);
    });
  }
  window.addEventListener('blur', () => {
    stopCountdown();
    keys.clear();
    touchKeys.clear();
    for (const button of touchButtons) delete button.dataset.held;
    jump = false;
    dashJump = false;
  });

  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const strides = [0, 0];
  const lastX = [null, null];
  const wasGrounded = [true, true];
  const facing = [1, -1];
  const dust = [];
  const plateDepth = new Map();
  const gateTimes = new Map();

  function drawDust(now, ctx) {
    ctx.save();
    for (let i = dust.length - 1; i >= 0; i--) {
      const mote = dust[i];
      const age = (now - mote.at) / 420;
      if (age >= 1) {
        dust.splice(i, 1);
        continue;
      }
      ctx.globalAlpha = (1 - age) * .45;
      ctx.fillStyle = '#d4bea1';
      ctx.beginPath();
      ctx.ellipse(mote.x + mote.dx * age, mote.y - age * 8, 1 + age * 2, 1 + age, 0, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
  }
  const sky = ctx.createLinearGradient(0, 0, 0, 320);
  sky.addColorStop(0, '#203747');
  sky.addColorStop(.7, '#52736a');
  sky.addColorStop(1, '#263f41');

  const brushFont = '"STXingkai", "Xingkai SC", "STKaiti", "KaiTi", serif';

  function drawModePlaque(ctx, game) {
    ctx.save();
    ctx.fillStyle = '#102832e8';
    ctx.strokeStyle = '#adac7b';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.roundRect(19, 18, 92, 39, 10);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#e6cc83';
    ctx.beginPath();
    ctx.moveTo(34, 29);
    ctx.lineTo(40, 36.5);
    ctx.lineTo(34, 44);
    ctx.lineTo(28, 36.5);
    ctx.closePath();
    ctx.fill();
    ctx.font = 'bold 23px ' + brushFont;
    ctx.textBaseline = 'middle';
    ctx.fillStyle = '#ffe9a9';
    ctx.fillText(game.axis === 'X' ? 'Mirror step' : 'In step', 49, 38, 50);
    ctx.restore();
  }

  function sizeCanvas(canvas, ctx) {
    const pixelRatio = window.devicePixelRatio || 1;
    const width = Math.max(1, Math.round((canvas.clientWidth || 800) * pixelRatio));
    const height = Math.max(1, Math.round((canvas.clientHeight || 320) * pixelRatio));
    if (canvas.width !== width) canvas.width = width;
    if (canvas.height !== height) canvas.height = height;
    ctx.setTransform(width / 800, 0, 0, height / 320, 0, 0);
  }

  function drawStoneCourse(ctx, x, y, width, height) {
    ctx.save();
    ctx.beginPath();
    ctx.rect(x, y, width, height);
    ctx.clip();
    ctx.fillStyle = '#1b2a2d';
    ctx.fillRect(x, y, width, height);
    const stone = material(ctx, x, y, x, y + height, ['#697775', '#40514f', '#233637']);
    for (let row = 3, band = 0; row < height; row += 12, band++) {
      for (let offset = band % 2 ? -15 : 0; offset < width; offset += 30) {
        ctx.fillStyle = stone;
        ctx.fillRect(x + offset + 1, y + row, 28, 10);
        ctx.fillStyle = ((offset + row) % 4 === 0) ? '#d8cfa135' : '#d9e7cb18';
        ctx.fillRect(x + offset + 2, y + row + 1, 25, 1);
        ctx.fillStyle = '#162c3066';
        ctx.fillRect(x + offset + 27, y + row + 2, 2, 8);
      }
    }
    ctx.fillStyle = material(ctx, x, y, x, y + 5, ['#c9c3a1', '#829185', '#344945']);
    ctx.fillRect(x, y, width, Math.min(4, height));
    ctx.restore();
    ctx.fillStyle = '#08161b70';
    ctx.fillRect(x + 2, y + height, width, 3);
  }

  function material(ctx, x, y, endX, endY, colors) {
    const gradient = ctx.createLinearGradient(x, y, endX, endY);
    colors.forEach((color, index) => gradient.addColorStop(index / (colors.length - 1), color));
    return gradient;
  }

  function drawExit(ctx, left, right, y, ready) {
    const width = right - left;
    const center = (left + right) / 2;
    const top = y - 65;
    function arch(inset, offset, upper) {
      ctx.beginPath();
      ctx.roundRect(left + inset + offset, top + upper, width - inset * 2, 65 - upper, [13, 13, 0, 0]);
    }
    ctx.save();
    ctx.fillStyle = '#081517b8';
    ctx.beginPath();
    ctx.ellipse(center + 4, y, width * .6, 5, 0, 0, Math.PI * 2);
    ctx.fill();
    arch(0, 4, 0);
    ctx.fillStyle = '#343a35';
    ctx.fill();
    arch(0, 0, 0);
    ctx.fillStyle = material(ctx, left, top, right, y, ['#e4d0a2', '#9c8e71', '#514f42']);
    ctx.fill();
    arch(5, 0, 6);
    ctx.fillStyle = material(ctx, left, top + 5, right, y, ['#655e4e', '#252e2b', '#aea17e']);
    ctx.fill();
    arch(9, 0, 10);
    ctx.fillStyle = material(ctx, center, top, center, y, ready ? ['#193b38', '#73c7a2', '#f8e9ac'] : ['#111e25', '#254340', '#6c967b']);
    ctx.fill();
    ctx.strokeStyle = '#e5d1a284';
    ctx.lineWidth = 1;
    for (const dy of [24, 42, 56]) {
      ctx.beginPath();
      ctx.moveTo(left + 1, top + dy);
      ctx.lineTo(left + 8, top + dy);
      ctx.moveTo(right - 8, top + dy + 1);
      ctx.lineTo(right - 1, top + dy + 1);
      ctx.stroke();
    }
    ctx.fillStyle = '#b8a781';
    ctx.fillRect(left + 1, y - 4, width - 2, 2);
    ctx.fillStyle = '#fff0bd';
    ctx.font = 'italic 600 15px "Cormorant Garamond", Georgia, serif';
    ctx.textAlign = 'center';
    ctx.fillText('Exit', center, y - 28, width - 21);
    ctx.restore();
  }

  const travelerSprites = [
    { image: new Image(), source: 'jade-traveler.png', foot: .78 },
    { image: new Image(), source: 'amber-porter.png', foot: 0.553, height: 42 },
  ];
  for (const sprite of travelerSprites) sprite.image.src = sprite.source;

  function drawTraveler(ctx, amber, swing) {
    const sprite = travelerSprites[Number(amber)];
    if (sprite.image.naturalWidth) {
      const height = sprite.height ?? 48;
      const width = height * sprite.image.naturalWidth / sprite.image.naturalHeight;
      ctx.save();
      ctx.rotate(swing * .012);
      ctx.imageSmoothingQuality = 'high';
      ctx.drawImage(sprite.image, -width * sprite.foot, -height, width, height);
      ctx.restore();
      return;
    }
    const shadow = amber ? '#3c261f' : '#17302f';
    const mid = amber ? '#a96d32' : '#2e7166';
    const light = amber ? '#efc884' : '#99d9b8';
    const ink = '#122525';
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    for (const side of [-1, 1]) {
      const foot = side * (4 + swing);
      ctx.beginPath();
      ctx.moveTo(side * 4, -13);
      ctx.quadraticCurveTo(foot, -6, foot, -2);
      ctx.lineTo(foot + 3, -2);
      ctx.strokeStyle = side === 1 ? shadow : ink;
      ctx.lineWidth = 3.7;
      ctx.stroke();
    }
    ctx.fillStyle = material(ctx, -9, -27, 11, -12, [light, mid, shadow]);
    ctx.strokeStyle = shadow;
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.moveTo(-5, -29);
    ctx.quadraticCurveTo(-11, -27, -12 - swing / 3, -9);
    ctx.quadraticCurveTo(-3, -4, 11, -9);
    ctx.quadraticCurveTo(9, -24, 5, -29);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.strokeStyle = light;
    ctx.beginPath();
    ctx.moveTo(-5, -22);
    ctx.quadraticCurveTo(-6, -13, -8 - swing / 4, -9);
    ctx.moveTo(4, -24);
    ctx.quadraticCurveTo(4, -16, 7, -10);
    ctx.stroke();
    ctx.fillStyle = '#e5b788';
    ctx.beginPath();
    ctx.ellipse(3, -34, 5.5, 6.5, .17, 0, Math.PI * 2);
    ctx.fill();
    if (amber) {
      ctx.fillStyle = material(ctx, -10, -43, 11, -35, ['#ffe6b0', '#bd8645', '#6c4224']);
      ctx.beginPath();
      ctx.moveTo(-14, -36);
      ctx.quadraticCurveTo(-6, -39, -1, -45);
      ctx.quadraticCurveTo(4, -42, 13, -36);
      ctx.quadraticCurveTo(0, -32, -14, -36);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#65432e';
      ctx.beginPath();
      ctx.roundRect(-12, -25, 7, 12, 2);
      ctx.fill();
      ctx.strokeStyle = '#e9b97b';
      ctx.stroke();
    } else {
      ctx.fillStyle = material(ctx, -10, -43, 9, -30, [light, mid, shadow]);
      ctx.beginPath();
      ctx.moveTo(-10, -30);
      ctx.quadraticCurveTo(-10, -46, 0, -45);
      ctx.quadraticCurveTo(7, -44, 10, -36);
      ctx.quadraticCurveTo(4, -41, 1, -33);
      ctx.lineTo(4, -29);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      ctx.strokeStyle = '#c5dc9e';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(4, -29);
      ctx.bezierCurveTo(-5, -26, -9, -30, -16 - swing / 2, -24);
      ctx.stroke();
    }
    ctx.fillStyle = ink;
    ctx.fillRect(5, -34, 1.4, 1.6);
  }

  function draw(now, context = ctx, state = game, target = canvas, replayGates = null, action = 0, bridgeVisible = null, replayCover = null) {
    const ctx = context;
    const game = state;
    sizeCanvas(target, ctx);
    ctx.fillStyle = sky;
    ctx.fillRect(0, 0, 800, 320);
    if (landscape.naturalWidth) {
      const [, offset, vertical, tint] = levelScenery[game.index];
      const cropWidth = landscape.naturalWidth * .57;
      const cropHeight = Math.min(landscape.naturalHeight, cropWidth * .4);
      ctx.drawImage(landscape, landscape.naturalWidth * offset, (landscape.naturalHeight - cropHeight) * vertical,
        cropWidth, cropHeight, 0, 0, 800, 320);
      ctx.fillStyle = tint;
      ctx.fillRect(0, 0, 800, 320);
    }
    for (let i = 0; i < 16; i++) {
      const time = reducedMotion.matches ? 0 : now / 75;
      const x = (i * 127 + time) % 800;
      const y = 60 + (i * 67 % 195) + Math.sin(time / 8 + i) * 7;
      ctx.fillStyle = i % 2 ? '#f6dd9b80' : '#d3facb66';
      ctx.beginPath();
      ctx.arc(x, y, i % 3 === 0 ? 2 : 1, 0, Math.PI * 2);
      ctx.fill();
    }

    drawModePlaque(ctx, game);
    ctx.font = '600 14px system-ui';
    const { level } = game;
    if (level.ceiling) drawStoneCourse(ctx, 0, level.ceiling - 6, 800, 6);
    for (const [left, right, y] of (bridgeVisible ?? platformPresent(game)) ? level.layers ?? (level.layer ? [level.layer] : []) : []) {
      drawStoneCourse(ctx, left, y, right - left, 6);
    }
    drawStoneCourse(ctx, 0, floor, 800, 40);
    const cover = level.thornCover;
    const covered = replayCover ?? thornCoverClosed(game);
    if (cover) {
      const [left, right] = cover.range;
      ctx.fillStyle = covered ? '#a79f81' : '#412d2b';
      ctx.fillRect(left, floor - 4, right - left, 5);
      if (covered) {
        ctx.fillStyle = '#e5cea1';
        ctx.fillRect(left, floor - 4, right - left, 1);
        ctx.fillStyle = '#5c574b';
        for (let x = left + 9; x < right; x += 12) ctx.fillRect(x, floor - 3, 1, 3);
      }
      ctx.fillStyle = '#f8d8a7';
      ctx.font = '600 12px system-ui';
      ctx.textAlign = 'center';
      ctx.fillText(covered ? 'Cover closed' : 'The thorn groove is open', (left + right) / 2, floor - 28);
      ctx.textAlign = 'start';
    }
    const visibleBrambles = replayCover === null ? activeBrambles(game) :
      [...(level.brambles ?? []), ...(cover && !covered ? [cover.range] : [])];
    for (const [from, to] of visibleBrambles) {
      ctx.fillStyle = '#e7a078';
      for (let x = from; x < to; x += 5) {
        const near = game.players.find(player => Math.abs(player.x - x) < 27 && player.y > floor - 46);
        const bend = !reducedMotion.matches && near ? Math.sign(x - near.x) * 4 + Math.sin(now / 85 + x) * 2 : 0;
        const height = 9 + (x - from) % 8;
        ctx.strokeStyle = '#a66e58';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(x, floor);
        ctx.quadraticCurveTo(x - 2 + bend, floor - 8, x + bend, floor - height);
        ctx.stroke();
        ctx.fillStyle = '#f3b386';
        ctx.beginPath();
        ctx.moveTo(x + bend, floor - height - 2);
        ctx.lineTo(x + bend - 2, floor - height + 4);
        ctx.lineTo(x + bend + 2, floor - height + 4);
        ctx.fill();
      }
    }
    const [left, right, y] = level.exit;
    drawExit(ctx, left, right, y, game.won);
    const doorCenter = (left + right) / 2;
    const plateLabelLanes = new Map();
    for (const [name, [from, to, surface = floor]] of Object.entries(level.plates ?? {}).sort((a, b) => a[1][0] - b[1][0])) {
      const occupied = game.players.some(player => onPlate(game, player, name));
      const types = plateTypes(level, name);
      const symbols = types.map(type => plateStyles[type][1]);
      const target = occupied ? 1 : 0;
      const contact = plateDepth.get(name) ?? target;
      const depth = reducedMotion.matches ? target : contact + (target - contact) * .36;
      plateDepth.set(name, depth);
      const plateTop = surface - 8 + depth * 5;
      ctx.fillStyle = '#132424';
      ctx.beginPath();
      ctx.roundRect(from - 3, surface - 4, to - from + 6, 5, 2);
      ctx.fill();
      ctx.fillStyle = plateStyles[types[0]][0];
      types.forEach((type, index) => {
        const width = (to - from) / types.length;
        ctx.fillStyle = material(ctx, from, plateTop, from, surface, [plateStyles[type][0], '#755e4d', '#313a38']);
        ctx.fillRect(from + index * width, plateTop + 1, width, surface - plateTop);
        ctx.fillStyle = plateStyles[type][0];
        ctx.beginPath();
        ctx.moveTo(from + index * width + 2, plateTop - 2);
        ctx.lineTo(from + (index + 1) * width, plateTop - 2);
        ctx.lineTo(from + (index + 1) * width - 2, plateTop + 1);
        ctx.lineTo(from + index * width, plateTop + 1);
        ctx.fill();
      });
      ctx.save();
      ctx.strokeStyle = '#1d3035';
      ctx.lineWidth = 1;
      ctx.strokeRect(from, plateTop, to - from, surface - plateTop);
      ctx.fillStyle = occupied ? '#def2c4' : '#d2be92';
      ctx.fillRect(from + 1, plateTop + 1, to - from - 2, 1);
      ctx.restore();
      const center = (from + to) / 2;
      ctx.font = '600 12px system-ui';
      const displayName = symbols.join('') + ' ' + name;
      const textWidth = ctx.measureText(displayName).width;
      const x = Math.min(795 - textWidth / 2, Math.max(5 + textWidth / 2, center));
      const lanes = plateLabelLanes.get(surface) ?? [0, 0];
      const leftEdge = x - textWidth / 2;
      const lane = lanes.findIndex(edge => leftEdge >= edge + 4);
      const row = lane < 0 ? 1 : lane;
      lanes[row] = x + textWidth / 2;
      plateLabelLanes.set(surface, lanes);
      const label = { x, y: surface === floor ? 301 + row * 14 : surface - 15 - row * 14 };
      ctx.save();
      ctx.strokeStyle = ctx.fillStyle;
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(center, surface + 3);
      ctx.lineTo(label.x, surface === floor ? label.y - 13 : label.y + 3);
      ctx.stroke();
      ctx.font = '600 12px system-ui';
      ctx.textAlign = 'center';
      ctx.fillStyle = plateStyles[types[0]][0];
      ctx.fillText(displayName, label.x, label.y);
      ctx.restore();
    }
    for (const [slot, [from, to, name, axis, blocks]] of (level.gates ?? []).entries()) {
      const open = replayGates === null ? (axis && axis !== game.axis) || openGate(game, name) : Boolean(replayGates & (1 << slot));
      const top = level.ceiling ?? 90;
      ctx.fillStyle = open ? '#8de2ab' : '#eead72';
      if (!open) gateTimes.delete(from);
      if (open && !gateTimes.has(from)) gateTimes.set(from, now);
      const liftProgress = open ? (reducedMotion.matches ? 1 : Math.min(1, (now - gateTimes.get(from)) / 140)) : 0;
      const raisedBottom = floor - (floor - top - 5) * liftProgress;
      if (liftProgress < 1) {
        ctx.save();
        ctx.beginPath();
        ctx.rect(from, top, to - from + 4, raisedBottom - top);
        ctx.clip();
        ctx.fillStyle = material(ctx, from, top, to, top, ['#d0bc90', blocks === 0 ? '#49776d' : blocks === 1 ? '#98734e' : '#7d7465', '#333f3b']);
        ctx.fillRect(from, top, to - from, floor - top);
        ctx.fillStyle = '#c3ad8b';
        ctx.fillRect(from + 2, top, 2, floor - top);
        ctx.fillStyle = '#4d4c43';
        ctx.fillRect(to - 4, top, 4, floor - top);
        ctx.fillStyle = '#101d2570';
        ctx.fillRect(to, top + 3, 3, floor - top - 3);
        for (let seam = top + 18; seam < floor; seam += 18) {
          ctx.fillStyle = '#504b44';
          ctx.fillRect(from, seam, to - from, 1);
        }
        ctx.restore();
      }
      ctx.fillStyle = '#34312c';
      ctx.fillRect(from - 4, top, to - from + 8, 5);
      ctx.fillStyle = '#a99775';
      ctx.fillRect(from - 4, top, to - from + 8, 1);
      ctx.fillStyle = open ? '#aee7c6' : '#ffe0a2';
      ctx.save();
      ctx.font = 'bold 14px ' + brushFont;
      ctx.textAlign = 'center';
      const remaining = game.gateTimers.get(name) ?? 0;
      const restriction = blocks === 0 ? ' · Block Tsing Yi' : blocks === 1 ? ' · Gold-blocking clothing' : '';
      const secured = level.interlocks?.[name] && !level.interlocks[name].release && !open && !game.armedInterlocks.has(name);
      const title = remaining > 0 ? name + ' · ' + remaining.toFixed(1) + ' Second' : name + (secured && replayGates === null ? ' · Insurance lockout' : restriction);
      const count = level.sequence?.gate === name ? ' · ' + game.sequenceIndex + '/' + level.sequence.steps.length : '';
      ctx.fillText(title + count, (from + to) / 2, top - 7);
      ctx.restore();
    }
    for (const [from, entranceY, to, destinationY] of level.passages ?? []) {
      for (const [x, surface, label] of [[from, entranceY, 'Secret passage·E'], [to, destinationY, 'secret passage exit']]) {
        ctx.save();
        ctx.fillStyle = '#2c414b';
        ctx.strokeStyle = '#a8cfdb';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.roundRect(x - 12, surface - 32, 24, 32, [9, 9, 0, 0]);
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = '#e0f6fc';
        ctx.font = 'bold 12px system-ui';
        ctx.textAlign = 'center';
        const nearDoor = Math.abs(x - doorCenter) < 68 && Math.abs(surface - y) < 60;
        const labelX = nearDoor ? Math.max(55, Math.min(745, x + (x < doorCenter ? -60 : 60))) : x;
        const labelY = surface - (nearDoor ? 53 : 39);
        if (nearDoor) {
          ctx.strokeStyle = '#a8cfdbb0';
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.moveTo(x, surface - 33);
          ctx.lineTo(labelX, labelY + 5);
          ctx.stroke();
        }
        const labelWidth = ctx.measureText(label).width + 10;
        ctx.fillStyle = '#14262eea';
        ctx.fillRect(labelX - labelWidth / 2, labelY - 11, labelWidth, 15);
        ctx.fillStyle = '#e0f6fc';
        ctx.fillText(label, labelX, labelY);
        ctx.restore();
      }
    }
    if (replayGates === null) drawDust(now, ctx);
    game.players.forEach(({ x, y, grounded }, index) => {
      const delta = lastX[index] === null ? 0 : Math.abs(x - lastX[index]);
      if (delta > .05) facing[index] = Math.sign(x - lastX[index]);
      const wasLanding = grounded && !wasGrounded[index];
      const print = (Math.floor((strides[index] + delta * .23) / Math.PI) !== Math.floor(strides[index] / Math.PI));
      if (replayGates === null && grounded && (wasLanding || (delta > .05 && print))) {
        playEffectSound(wasLanding ? 'land' : y < floor ? 'bridgeStep' : 'footstep');
      }
      if (replayGates === null && !reducedMotion.matches && grounded && (wasLanding || (delta > .05 && print))) {
        for (let i = 0; i < (wasLanding ? 5 : 2); i++) {
          dust.push({ x: x + i * 2 - 3, y: y - 2, dx: (i - 2) * 5, at: now });
        }
      }
      wasGrounded[index] = grounded;
      lastX[index] = x;
      strides[index] += delta * .23;
      const swing = reducedMotion.matches || delta < .05 ? 0 : Math.sin(strides[index]) * 7;
      const lift = grounded ? Math.abs(swing) * .25 : 3;
      const shadow = ctx.createRadialGradient(x, y, 0, x, y, 17);
      shadow.addColorStop(0, '#071416b8');
      shadow.addColorStop(1, '#07141600');
      ctx.fillStyle = shadow;
      ctx.beginPath();
      ctx.ellipse(x + 2, y, 17, grounded ? 3.5 : 2.4, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.save();
      const staying = level.canPark && (replayGates === null ? keys.has(index === 0 ? 'KeyJ' : 'KeyK') : Boolean(action & (index === 0 ? 16 : 32)));
      if (staying) {
        ctx.fillStyle = '#ffebba';
        ctx.fillRect(x - 4, y - 55, 2, 6);
        ctx.fillRect(x + 2, y - 55, 2, 6);
      }
      ctx.translate(x, y - lift);
      ctx.scale(facing[index], 1);
      drawTraveler(ctx, index === 1, swing);
      ctx.restore();
    });
    if (replayGates !== null) return;
    paintEffects(ctx, now);
    axis.hidden = !level.switches;
    axis.disabled = !game.switches || game.won || !maySwitch(game);
    axis.textContent = game.switches && !maySwitch(game) ? 'Step change has not been unlocked yet' : Number.isFinite(game.switches) ? 'Cut axis · Remaining ' + game.switches + ' Second-rate' : 'Switch movement';

    const hints = [
      'Have both people arrive at the exit at the same time.',
      'When the dotted character steps on the pedal, the solid character can pass through the door.',
      'Press ↑/W to jump for solid lines and ↓/S for dotted lines. Jump onto the platform from the left.',
      'The two are at different distances from the exit. Press X to toggle the reverse axis.',
      'Press the near pedal in a solid line, or two people step on the inside pedal and outside pedal respectively to open the outer gate. The two stepped on the bridge head pedal and the pedal on the other side respectively to open the bridge gate.',
    ];
    const hint = level.hint ?? hints[game.index];
    const message = now < brambleNoticeUntil ? 'Encountered thorns and returned to the starting point.' : level.canPark ? hint + ' Hold J to keep the Tsing Yi, and hold K to keep the Gold Yi.' : hint;
    if (status.textContent !== message) status.textContent = message;
  }

  const sealDialog = document.querySelector('#seal-dialog');
  const sealBoard = document.querySelector('#seal-board');
  const sealStatus = document.querySelector('#seal-status');
  let sealSolved = false;
  let seal;
  let board;
  let turns;
  let pendingSealMoves;
  const sealHint = document.querySelector('#seal-hint');
  const sealHintText = document.querySelector('#seal-hint-text');
  function openSeal() {
    seal = newSeal(game.index);
    sealBoard.style.setProperty('--columns', seal.width);
    resetSeal();
    sealDialog.showModal();
  }

  function renderSeal() {
    const remaining = seal.limit - turns;
    sealStatus.textContent = 'Remaining ' + remaining + ' step' + (remaining === 0 && !sealSolved ? ' · You can reset the stone circle and try again' : '');
    sealHintText.textContent = '';
    [...sealBoard.children].forEach((button, cell) => {
      button.classList.remove('seal-hint-cell', 'seal-hint-neighbor');
      button.setAttribute('aria-pressed', String(board[cell]));
      button.disabled = sealSolved || remaining === 0;
      button.textContent = board[cell] ? '◆' : '·';
    });
  }

  function resetSeal() {
    board = [...seal.initial];
    turns = 0;
    pendingSealMoves = new Set(seal.required);
    sealBoard.replaceChildren();
    board.forEach((_, cell) => {
      const button = document.createElement('button');
      button.type = 'button';
      button.setAttribute('aria-label', 'Level ' + (Math.floor(cell / seal.width) + 1) + ' line of work ' + (cell % seal.width + 1) + ' List');
      button.onclick = () => {
        if (turns >= seal.limit || sealSolved) return;
        turnSeal(seal, board, cell);
        if (pendingSealMoves.has(cell)) pendingSealMoves.delete(cell);
        else pendingSealMoves.add(cell);
        turns++;
        sealSolved = board.every(lit => !lit);
        renderSeal();
        if (sealSolved) sealDialog.close();
      };
      sealBoard.append(button);
    });
    renderSeal();
  }

  sealHint.onclick = () => {
    renderSeal();
    if (pendingSealMoves.size > seal.limit - turns) {
      sealHintText.textContent = 'There are not enough steps left. You can reset the stone circle and click the prompt again.';
      return;
    }
    const cell = pendingSealMoves.values().next().value;
    if (cell === undefined) return;
    for (const neighbor of seal.links[cell]) {
      sealBoard.children[neighbor].classList.add(neighbor === cell ? 'seal-hint-cell' : 'seal-hint-neighbor');
    }
    sealHintText.textContent = 'point number ' + (Math.floor(cell / seal.width) + 1) + ' line of work ' + (cell % seal.width + 1) + ' List. The gold frame is a grid with key points, and the light frame is a grid that is flipped together.';
  };

  document.querySelector('#seal-reset').onclick = resetSeal;
  document.querySelector('#seal-return').onclick = () => {
    sealDialog.close();
    reset(game.index);
  };
  sealDialog.addEventListener('cancel', event => event.preventDefault());

  const effects = [];
  let victoryAt = null;
  let audioContext;
  let lastBumpAt = -1000;
  const effectStyles = {
    plate: ['#ffe0a0', 380],
    passage: ['#a4edff', 580],
    brambles: ['#ff967d', 500],
    wall: ['#d8bea0', 250],
    victory: ['#ffe8a6', 850],
    footstep: ['#c5b597', 150],
    bridgeStep: ['#c5b597', 150],
    jump: ['#ebd4a6', 200],
    land: ['#c5b597', 220],
    gate: ['#d7d0ab', 350],
  };

  function prepareEffectsAudio() {
    if (!soundEnabled.checked || !window.AudioContext) return;
    try {
      audioContext ??= new window.AudioContext();
      return audioContext.resume().catch(() => {});
    } catch {
      // Visual effects still work without audio.
    }
  }

  function addEffect(kind, x, y, now, audible = true) {
    const [color, duration] = effectStyles[kind];
    effects.push({ kind, x, y, now, color, duration });
    if (audible) playEffectSound(kind);
  }

  const soundDesign = {
    footstep: { noise: [1180, .09, .33] },
    bridgeStep: { wave: 'triangle', tones: [[320, 198, 0, .075, .28]] },
    land: { noise: [610, .16, .42], wave: 'triangle', tones: [[139, 78, 0, .11, .16]] },
    jump: { wave: 'sine', tones: [[265, 550, 0, .16, .29]] },
    plate: { noise: [2250, .04, .22], wave: 'triangle', tones: [[490, 320, 0, .06, .32], [620, 420, .048, .065, .2]] },
    gate: { noise: [420, .31, .35], wave: 'triangle', tones: [[122, 72, 0, .23, .15]] },
    wall: { noise: [830, .1, .35], wave: 'triangle', tones: [[147, 65, 0, .115, .21]] },
    brambles: { noise: [2700, .18, .4], wave: 'sawtooth', tones: [[300, 126, .02, .1, .075]] },
    passage: { wave: 'sine', tones: [[260, 660, 0, .27, .23], [840, 495, .12, .29, .16]] },
    victory: { wave: 'sine', tones: [[523, 523, 0, .35, .23], [659, 659, .09, .38, .2], [784, 784, .18, .45, .18], [1047, 1047, .29, .56, .14]] },
  };
  let noiseBuffer;

  function playEffectSound(kind) {
    const loudness = Number(soundVolume.value) / 100;
    if (!soundEnabled.checked || !loudness || audioContext?.state !== 'running') return;
    const hold = kind === 'victory' ? 850 : kind.endsWith('Step') || kind === 'footstep' ? 145 : 310;
    duckMusicUntil = Math.max(duckMusicUntil, performance.now() + hold);
    applyVolume();
    clearTimeout(duckTimer);
    duckTimer = setTimeout(applyVolume, Math.ceil(duckMusicUntil - performance.now()) + 12);
    const recipe = soundDesign[kind];
    const now = audioContext.currentTime;
    function envelope(start, duration, peak) {
      const gain = audioContext.createGain();
      gain.gain.setValueAtTime(.001, start);
      gain.gain.linearRampToValueAtTime(peak * loudness, start + .008);
      gain.gain.exponentialRampToValueAtTime(.001, start + duration);
      gain.connect(audioContext.destination);
      return gain;
    }
    if (recipe.noise) {
      if (!noiseBuffer) {
        noiseBuffer = audioContext.createBuffer(1, audioContext.sampleRate, audioContext.sampleRate);
        const samples = noiseBuffer.getChannelData(0);
        for (let index = 0; index < samples.length; index++) samples[index] = Math.random() * 2 - 1;
      }
      const [frequency, duration, peak] = recipe.noise;
      const noise = audioContext.createBufferSource();
      const filter = audioContext.createBiquadFilter();
      filter.type = 'bandpass';
      filter.frequency.setValueAtTime(frequency, now);
      filter.Q.value = .85;
      noise.buffer = noiseBuffer;
      noise.connect(filter);
      filter.connect(envelope(now, duration, peak));
      noise.start(now, Math.random() * .45);
      noise.stop(now + duration);
    }
    for (const [from, to, delay, duration, peak] of recipe.tones ?? []) {
      const start = now + delay;
      const oscillator = audioContext.createOscillator();
      oscillator.type = recipe.wave;
      oscillator.frequency.setValueAtTime(from, start);
      oscillator.frequency.exponentialRampToValueAtTime(to, start + duration);
      oscillator.connect(envelope(start, duration, peak));
      oscillator.start(start);
      oscillator.stop(start + duration);
    }
  }

  function paintEffects(ctx, now) {
    ctx.save();
    for (let index = effects.length - 1; index >= 0; index--) {
      const effect = effects[index];
      const progress = (now - effect.now) / effect.duration;
      if (progress >= 1) {
        effects.splice(index, 1);
        continue;
      }
      const spread = reducedMotion.matches ? .3 : progress;
      ctx.globalAlpha = (1 - progress) * .8;
      ctx.strokeStyle = effect.color;
      ctx.fillStyle = effect.color;
      ctx.lineWidth = 2;
      const ring = effect.kind === 'passage' || effect.kind === 'victory';
      if (ring) {
        ctx.beginPath();
        ctx.ellipse(effect.x, effect.y, 6 + spread * 27, 8 + spread * 38, 0, 0, Math.PI * 2);
        ctx.stroke();
      }
      for (let ray = 0; ray < (ring ? 10 : 6); ray++) {
        const angle = ray * 2.4;
        const distance = 4 + spread * (18 + ray % 3 * 7);
        ctx.fillRect(effect.x + Math.cos(angle) * distance, effect.y + Math.sin(angle) * distance, 2.5, 2.5);
      }
    }
    ctx.restore();
  }

  let previous = performance.now();
  function frame(now) {
    const dt = Math.min((now - previous) / 1000, 1 / 30);
    previous = now;
    if (gameScreen.hidden || settings.open || hintDialog.open || sealDialog.open) {
      requestAnimationFrame(frame);
      return;
    }
    const held = code => keys.has(code) || touchKeys.has(code);
    const direction = Number(held('ArrowRight')) - Number(held('ArrowLeft'));
    const parked = held('KeyJ') ? 0 : held('KeyK') ? 1 : -1;
    if (!game.won) {
      const plates = Object.entries(game.level.plates ?? {});
      const previouslyPressed = plates.map(([name]) => game.players.some(player => onPlate(game, player, name)));
      const positions = game.players.map(player => player.x);
      const previousGround = game.players.map(player => player.grounded);
      const gates = game.level.gates ?? [];
      const previouslyOpen = gates.map(([, , name, axis]) => Boolean((axis && axis !== game.axis) || openGate(game, name)));
      step(game, direction, jump, dt, dashJump, parked);
      if (game.players.some((player, index) => previousGround[index] && player.vy < 0)) playEffectSound('jump');
      if (gates.some(([, , name, axis], index) => !previouslyOpen[index] && ((axis && axis !== game.axis) || openGate(game, name)))) {
        playEffectSound('gate');
      }
      plates.forEach(([name, [left, right, surface = floor]], index) => {
        if (!previouslyPressed[index] && game.players.some(player => onPlate(game, player, name))) {
          addEffect('plate', (left + right) / 2, surface - 4, now);
        }
      });
      if (direction && dt > 0 && now - lastBumpAt >= 450) {
        const blocked = game.players.findIndex((player, index) =>
          (!game.level.canPark || index !== parked) && Math.abs(player.x - positions[index]) < .01);
        if (blocked >= 0) {
          const player = game.players[blocked];
          const facing = blocked === 1 && game.axis === 'X' ? -direction : direction;
          lastBumpAt = now;
          addEffect('wall', player.x + facing * 12, player.y - 18, now);
        }
      }
    }
    jump = false;
    dashJump = false;
    if (game.hitBrambles) {
      const hit = game.players.find(player => activeBrambles(game).some(([left, right]) =>
        player.x >= left - 4 && player.x <= right + 4 && player.y >= floor - 15));
      reset(game.index);
      if (hit) addEffect('brambles', hit.x, hit.y - 10, now);
      brambleNoticeUntil = now + 1800;
    }
    if (game.won && result.hidden) {
      if (victoryAt === null) {
        victoryAt = now;
        const [left, right, surface] = game.level.exit;
        addEffect('victory', (left + right) / 2, surface - 28, now);
      }
      if (now - victoryAt >= 720 && !sealSolved) {
        openSeal();
      }
      if (now - victoryAt >= 720 && sealSolved) {
        showResult(now);
        axis.hidden = true;
      }
    }
    updateCountdown(now);
    if (result.hidden) draw(now);
    requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);
}

