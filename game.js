const creatures = [
  {
    id: "clownfish", name: "小丑鱼", rarity: "常见", reward: 10, color: "#ff784e",
    fact: "小丑鱼会和海葵住在一起，互相保护对方。",
    scientific: "Amphiprion ocellaris",
    category: "辐鳍鱼纲",
    family: "雀鲷科 · 双锯鱼属",
    habitat: "印度—西太平洋的浅海珊瑚礁和海葵附近",
    diet: "浮游动物、小型无脊椎动物和藻类",
    talent: "身体表面的特殊黏液，能帮助它安全穿梭在海葵触手间。",
    shape: "fish", accent: "#fff2d2"
  },
  {
    id: "puffer", name: "白点叉鼻鲀", rarity: "常见", reward: 10, color: "#f3c94f",
    fact: "紧张的时候，它会把自己鼓成一颗圆圆的气球！",
    scientific: "Arothron meleagris",
    category: "辐鳍鱼纲",
    family: "鲀科 · 叉鼻鲀属",
    habitat: "印度—太平洋热带海域的珊瑚礁",
    diet: "珊瑚、海绵、藻类和有硬壳的小动物",
    talent: "遇到危险会吞入海水让身体膨胀，增大体型吓退捕食者。",
    shape: "round", accent: "#7a6840"
  },
  {
    id: "squid", name: "加勒比礁鱿", rarity: "常见", reward: 10, color: "#e88fb5",
    fact: "鱿鱼有三颗心脏，还是游泳和喷墨的小高手。",
    scientific: "Sepioteuthis sepioidea",
    category: "头足纲",
    family: "枪乌贼科 · Sepioteuthis 属",
    habitat: "加勒比海的清澈浅水、海草床和珊瑚礁",
    diet: "小鱼、虾和其他小型甲壳动物",
    talent: "能瞬间改变皮肤颜色，用花纹交流、伪装或迷惑对手。",
    shape: "squid", accent: "#fff0f7"
  },
  {
    id: "crab", name: "招潮蟹", rarity: "常见", reward: 10, color: "#ef7252",
    fact: "它的大钳子会像小旗子一样挥舞，跟伙伴打招呼。",
    scientific: "Uca / Minuca spp.",
    category: "软甲纲",
    family: "沙蟹科 · 招潮蟹类",
    habitat: "海边潮间带的泥滩、沙滩和红树林",
    diet: "泥沙中的藻类、微生物和有机碎屑",
    talent: "雄蟹用占身体很大比例的巨螯求偶、发信号和保护洞穴。",
    shape: "crab", accent: "#ffd0a8"
  },
  {
    id: "seahorse", name: "海马", rarity: "少见", reward: 20, color: "#ffb83e",
    fact: "海马爸爸会用育儿袋照顾还没出生的小宝宝。",
    scientific: "Hippocampus spp.",
    category: "辐鳍鱼纲",
    family: "海龙科 · 海马属",
    habitat: "温暖浅海的海草床、红树林和珊瑚礁",
    diet: "小虾、桡足类和其他微小浮游动物",
    talent: "卷曲的尾巴可以牢牢勾住海草；雄海马会用育儿袋孵育幼体。",
    shape: "seahorse", accent: "#fff0a5"
  },
  {
    id: "jelly", name: "月亮水母", rarity: "少见", reward: 20, color: "#ac9ce8",
    fact: "它没有骨头，也没有心脏，身体大部分都是水。",
    scientific: "Aurelia spp.",
    category: "钵水母纲",
    family: "Ulmaridae 科 · 海月水母属",
    habitat: "世界多地的沿海和近岸开阔水域",
    diet: "浮游动物、鱼卵和微小生物",
    talent: "透明伞盖下常能看见四个马蹄形结构，靠收缩伞盖缓慢前进。",
    shape: "jelly", accent: "#e9e2ff"
  },
  {
    id: "turtle", name: "绿海龟", rarity: "少见", reward: 20, color: "#5fc487",
    fact: "海龟能记住出生的沙滩，长大后再游回那里。",
    scientific: "Chelonia mydas",
    category: "爬行纲",
    family: "海龟科 · 绿海龟属",
    habitat: "热带和亚热带海洋、海草床与沙质产卵海滩",
    diet: "成年后主要吃海草和藻类",
    talent: "能借助地球磁场进行长距离导航，并回到出生地附近产卵。",
    shape: "turtle", accent: "#c7e571"
  },
  {
    id: "lionfish", name: "狮子鱼", rarity: "少见", reward: 20, color: "#ef7c59",
    fact: "漂亮的长鳍像一把扇子，但远远观察才安全哦。",
    scientific: "Pterois volitans",
    category: "辐鳍鱼纲",
    family: "鲉科 · 蓑鲉属",
    habitat: "印度—太平洋温暖海域的珊瑚礁和岩礁",
    diet: "小鱼、虾和螃蟹等甲壳动物",
    talent: "扇形胸鳍能围堵猎物，背鳍棘带有毒液，只可远观。",
    shape: "spiky", accent: "#fff0cf"
  },
  {
    id: "octopus", name: "椰子章鱼", rarity: "稀有", reward: 35, color: "#b47bd1",
    fact: "聪明的它会把椰子壳当作随身携带的小房子。",
    scientific: "Amphioctopus marginatus",
    category: "头足纲",
    family: "章鱼科 · 叉手蛸属",
    habitat: "西太平洋热带浅海的沙地和泥质海底",
    diet: "虾、蟹、贝类和其他小型底栖动物",
    talent: "会搬运椰子壳和贝壳当作移动庇护所，是会使用工具的动物。",
    shape: "octopus", accent: "#eed5fa"
  },
  {
    id: "manta", name: "巨型蝠鲼", rarity: "稀有", reward: 35, color: "#3a819f",
    fact: "它像一张会飞的海洋毯子，展开双鳍滑过海水。",
    scientific: "Mobula birostris",
    category: "软骨鱼纲",
    family: "蝠鲼科 · 蝠鲼属",
    habitat: "热带和温带外海、海岛及食物丰富的沿岸水域",
    diet: "浮游生物、磷虾和小型甲壳动物",
    talent: "用头部两侧的头鳍把食物导入口中；腹部斑点就像独一无二的身份证。",
    shape: "manta", accent: "#b6e8e4"
  },
  {
    id: "narwhal", name: "独角鲸", rarity: "稀有", reward: 35, color: "#78c9de",
    fact: "头上的“角”其实是一颗长长的牙齿。",
    scientific: "Monodon monoceros",
    category: "哺乳纲",
    family: "一角鲸科 · 一角鲸属",
    habitat: "北极海洋、浮冰边缘和寒冷深水",
    diet: "北极鳕、格陵兰比目鱼、鱿鱼和虾",
    talent: "雄鲸左侧牙齿可长成螺旋长牙；它还能深潜寻找海底猎物。",
    shape: "narwhal", accent: "#fff8df"
  },
  {
    id: "whaleshark", name: "鲸鲨", rarity: "传说", reward: 60, color: "#347fa0",
    fact: "它是世界上最大的鱼，却爱吃小小的浮游生物。",
    scientific: "Rhincodon typus",
    category: "软骨鱼纲",
    family: "鲸鲨科 · 鲸鲨属",
    habitat: "全球热带和暖温带的沿岸及开阔海域",
    diet: "浮游生物、小鱼、鱼卵和鱿鱼",
    talent: "张开宽大的嘴过滤海水取食；每条鲸鲨的白色斑点都不相同。",
    shape: "whale", accent: "#d6f0dc"
  }
];

const creatureArtwork = {
  clownfish: ["reef-species", "sprite-tl"],
  puffer: ["reef-species", "sprite-tr"],
  lionfish: ["reef-species", "sprite-bl"],
  seahorse: ["reef-species", "sprite-br"],
  squid: ["invertebrates", "sprite-tl"],
  crab: ["invertebrates", "sprite-tr"],
  jelly: ["invertebrates", "sprite-bl"],
  octopus: ["invertebrates", "sprite-br"],
  turtle: ["ocean-giants", "sprite-tl"],
  manta: ["ocean-giants", "sprite-tr"],
  narwhal: ["ocean-giants", "sprite-bl"],
  whaleshark: ["ocean-giants", "sprite-br"]
};

function creatureArt(creature, extraClass = "") {
  const [sheet, position] = creatureArtwork[creature.id];
  return `<span class="creature creature-art ${sheet} ${position} ${extraClass}" role="img" aria-label="${creature.name}"></span>`;
}

const storageKey = "bubble-bay-save-v1";
const todayKey = new Date().toISOString().slice(0, 10);
let saved = {};
try {
  saved = JSON.parse(localStorage.getItem(storageKey) || "{}");
} catch {
  saved = {};
}

const state = {
  phase: "ready",
  stars: Number(saved.stars) || 0,
  caught: Array.isArray(saved.caught) ? saved.caught : [],
  newToday: saved.day === todayKey ? Number(saved.newToday) || 0 : 0,
  challengeClaimed: saved.day === todayKey && Boolean(saved.challengeClaimed),
  sound: saved.sound !== false,
  timer: null,
  biteTimer: null,
  current: null
};

const audioSystem = {
  ctx: null,
  musicGain: null,
  timer: null,
  starting: false,
  nextTime: 0,
  step: 0
};

const melody = [72, 76, 79, 81, 79, 76, 74, 76, 72, 74, 76, 79, 76, 74, 72, null];
const bassLine = [48, 45, 50, 47];

const $ = (selector) => document.querySelector(selector);
const gameCard = $("#gameCard");
const castButton = $("#castButton");
const buttonText = $("#buttonText");
const buttonHint = $("#buttonHint");
const statusLabel = $("#statusLabel");
const statusText = $("#statusText");
const statusIcon = $("#statusIcon");
const catchModal = $("#catchModal");
const collectionModal = $("#collectionModal");

function saveGame() {
  localStorage.setItem(storageKey, JSON.stringify({
    stars: state.stars,
    caught: state.caught,
    newToday: state.newToday,
    challengeClaimed: state.challengeClaimed,
    day: todayKey,
    sound: state.sound
  }));
}

function creatureSvg(creature) {
  const c = creature.color;
  const a = creature.accent;
  const eye = `<circle cx="101" cy="53" r="8" fill="#fff"/><circle cx="104" cy="53" r="4" fill="#163c4a"/><circle cx="105" cy="51" r="1.5" fill="#fff"/>`;
  const shapes = {
    fish: `<path d="M28 70C11 59 8 43 16 31c13 7 20 13 25 20 22-27 73-22 91 10-19 35-70 38-93 10-6 7-13 13-25 18-6-8-1-15 14-19Z" fill="${c}" stroke="#163c4a" stroke-width="4" stroke-linejoin="round"/><path d="M64 35v59M80 31v64" stroke="${a}" stroke-width="12"/><path d="M75 70q11 9 24 0" fill="none" stroke="#163c4a" stroke-width="3" stroke-linecap="round"/>${eye}`,
    round: `<g stroke="#163c4a" stroke-width="4" stroke-linejoin="round"><path d="m27 34-12-9 4 16-13 2 15 8-12 10 17 1C30 91 55 105 90 97c31-7 44-35 29-58C100 10 48 8 27 34Z" fill="${c}"/><path d="m114 36 18-7-10 16M118 72l19 7-18 4" fill="${c}"/><path d="M49 91 41 110 60 97M42 26 32 9l22 12" fill="${c}"/></g>${eye}<circle cx="67" cy="55" r="2.5" fill="${a}"/><circle cx="54" cy="72" r="2.5" fill="${a}"/><circle cx="78" cy="82" r="2.5" fill="${a}"/><path d="M107 69q-8 7-15 0" fill="none" stroke="#163c4a" stroke-width="3" stroke-linecap="round"/>`,
    squid: `<g stroke="#163c4a" stroke-width="4" stroke-linejoin="round"><path d="M42 75C42 39 57 12 77 7c20 5 35 32 35 68-14 13-55 13-70 0Z" fill="${c}"/><path d="M45 76c-12 15 1 28 9 13-2 20 15 24 16 3 5 20 21 18 17-1 11 18 28 5 18-14" fill="none" stroke-linecap="round"/></g><ellipse cx="61" cy="57" rx="9" ry="11" fill="#fff"/><ellipse cx="91" cy="57" rx="9" ry="11" fill="#fff"/><circle cx="64" cy="58" r="4" fill="#163c4a"/><circle cx="94" cy="58" r="4" fill="#163c4a"/><path d="M68 71q9 8 18 0" fill="none" stroke="#163c4a" stroke-width="3" stroke-linecap="round"/>`,
    crab: `<g stroke="#163c4a" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"><path d="M43 54C22 45 12 27 25 17c8-6 16 3 12 12-3 7-10 8-18 1M111 54c21-9 31-27 18-37-8-6-16 3-12 12 3 7 10 8 18 1" fill="none"/><path d="M31 22 16 12l-3 19M123 22l15-10 3 19" fill="${c}"/><path d="M39 55c4-25 72-25 76 0 6 35-15 47-38 47S33 90 39 55Z" fill="${c}"/><path d="M45 87 25 104M55 98l-10 17M109 87l20 17M99 98l10 17" fill="none"/></g><path d="M61 56V39M93 56V39" stroke="#163c4a" stroke-width="4"/><circle cx="61" cy="36" r="8" fill="#fff" stroke="#163c4a" stroke-width="4"/><circle cx="93" cy="36" r="8" fill="#fff" stroke="#163c4a" stroke-width="4"/><circle cx="63" cy="37" r="3" fill="#163c4a"/><circle cx="95" cy="37" r="3" fill="#163c4a"/><path d="M67 72q10 8 20 0" fill="none" stroke="#163c4a" stroke-width="3"/>`,
    seahorse: `<g stroke="#163c4a" stroke-width="4" stroke-linejoin="round"><path d="M83 19c26-15 47 4 40 25-4 14-18 20-32 14 14 13 21 30 11 46-13 22-45 15-44-7 1-15 18-20 29-11-4-25-16-31-27-36-16-8-10-35 7-27 7-8 11-7 16-4Z" fill="${c}"/><path d="M120 27c14-3 18 7 23 12-11 2-18 5-24 9" fill="${a}"/><path d="M60 50 39 61l22 8M79 61 59 88l30-13" fill="${a}"/></g><circle cx="102" cy="31" r="8" fill="#fff"/><circle cx="104" cy="31" r="4" fill="#163c4a"/><path d="M70 104q15 15 25 1" fill="none" stroke="#163c4a" stroke-width="4" stroke-linecap="round"/>`,
    jelly: `<g stroke="#163c4a" stroke-width="4" stroke-linecap="round"><path d="M27 64C27 15 125 9 127 64c-22 14-75 14-100 0Z" fill="${c}"/><path d="M39 68c-4 25 15 21 9 44M68 73c-3 12 5 17 0 37M94 72c8 19-8 25-1 42M116 68c-8 14 9 22 0 36" fill="none"/></g><ellipse cx="59" cy="49" rx="7" ry="9" fill="#fff"/><ellipse cx="94" cy="49" rx="7" ry="9" fill="#fff"/><circle cx="61" cy="51" r="3" fill="#163c4a"/><circle cx="96" cy="51" r="3" fill="#163c4a"/><path d="M67 62q10 7 20 0" fill="none" stroke="#163c4a" stroke-width="3"/>`,
    turtle: `<g stroke="#163c4a" stroke-width="4" stroke-linejoin="round"><ellipse cx="75" cy="67" rx="45" ry="34" fill="${c}"/><path d="M45 43 20 26c-8 17 1 29 21 31M45 91 21 105c-5-16 5-27 20-28M105 43l27-14c6 18-4 27-24 28M105 91l26 14c4-17-6-26-24-28" fill="${a}"/><path d="M119 60c24-17 35 12 12 22l-14-3" fill="${c}"/></g><path d="M47 66h55M75 35v63M54 43l16 23-15 25M95 43 80 66l15 25" fill="none" stroke="#163c4a" stroke-width="2.5" opacity=".65"/><circle cx="132" cy="67" r="3" fill="#163c4a"/>`,
    spiky: `<g stroke="#163c4a" stroke-width="4" stroke-linejoin="round"><path d="m53 40-4-26 19 22 8-29 11 29 21-23-6 31 29-12-18 27 30 3-28 16 23 19-34-7C79 115 43 99 32 75L8 92l8-28L4 45l31 5c4-4 10-8 18-10Z" fill="${c}"/><path d="M35 50c22 12 53 19 79 9M31 73c29-2 55 5 75 18" fill="none" stroke="${a}" stroke-width="8"/></g>${eye}<path d="M103 70q9 7 17 0" fill="none" stroke="#163c4a" stroke-width="3"/>`,
    octopus: `<g stroke="#163c4a" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"><path d="M43 70C37 27 55 10 78 10s41 17 35 60c-14 15-56 15-70 0Z" fill="${c}"/><path d="M46 72c-15 24-1 43 12 17-3 30 21 35 20 2 6 32 31 27 22-2 14 26 34 4 11-18" fill="none"/></g><ellipse cx="63" cy="52" rx="9" ry="11" fill="#fff"/><ellipse cx="94" cy="52" rx="9" ry="11" fill="#fff"/><circle cx="66" cy="54" r="4" fill="#163c4a"/><circle cx="97" cy="54" r="4" fill="#163c4a"/><path d="M68 67q10 8 20 0" fill="none" stroke="#163c4a" stroke-width="3"/>`,
    manta: `<path d="M77 50C44 20 18 14 7 25c15 14 19 35 12 60 24-4 43 4 58 24 15-20 34-28 58-24-7-25-3-46 12-60-11-11-37-5-70 25Z" fill="${c}" stroke="#163c4a" stroke-width="4" stroke-linejoin="round"/><path d="M77 50v64" stroke="#163c4a" stroke-width="4"/><circle cx="59" cy="57" r="5" fill="#fff"/><circle cx="95" cy="57" r="5" fill="#fff"/><circle cx="60" cy="58" r="2.5" fill="#163c4a"/><circle cx="96" cy="58" r="2.5" fill="#163c4a"/><path d="M67 72q10 7 20 0" fill="none" stroke="${a}" stroke-width="4"/>`,
    narwhal: `<g stroke="#163c4a" stroke-width="4" stroke-linejoin="round"><path d="M25 68C4 51 8 34 13 27c10 8 18 15 24 23 21-17 69-19 91 4 21 23-5 52-38 51-30-1-47-15-56-28-6 7-13 13-23 18-7-9 0-19 14-27Z" fill="${c}"/><path d="m112 39 17-31 4 38" fill="${a}"/><path d="M73 42 62 21 89 37M82 103l-4 17 20-19" fill="${c}"/></g>${eye}<path d="M104 69q9 7 17 0" fill="none" stroke="#163c4a" stroke-width="3"/>`,
    whale: `<g stroke="#163c4a" stroke-width="4" stroke-linejoin="round"><path d="M27 69C7 54 7 36 14 25c13 8 23 16 29 25 21-18 72-21 95 9 16 21-9 47-48 45-32-2-48-15-57-28-7 8-15 14-26 18-6-10 3-19 20-25Z" fill="${c}"/><path d="M76 101 68 121l24-18M70 38C84 20 97 17 109 21" fill="${a}"/></g>${eye}<path d="M106 70q10 8 19 0" fill="none" stroke="#163c4a" stroke-width="3"/><g fill="${a}"><circle cx="55" cy="57" r="3"/><circle cx="67" cy="74" r="3"/><circle cx="82" cy="48" r="3"/><circle cx="93" cy="85" r="3"/></g>`
  };
  return `<svg class="creature" viewBox="0 0 154 130" role="img" aria-label="${creature.name}">${shapes[creature.shape]}</svg>`;
}

function updateHud() {
  $("#starCount").textContent = state.stars;
  $("#collectionCount").textContent = `${state.caught.length}/12`;
  const progress = Math.min(state.newToday, 3);
  $("#dailyCount").textContent = progress;
  $("#dailyProgress").style.width = `${progress / 3 * 100}%`;
  $("#soundButton").classList.toggle("muted", !state.sound);
  $("#soundButton").setAttribute("aria-label", state.sound ? "关闭背景音乐和音效" : "打开背景音乐和音效");
  $("#soundButton").setAttribute("aria-pressed", String(state.sound));
  $("#soundButton").title = state.sound ? "背景音乐与音效：开" : "背景音乐与音效：关";
}

function makeBubbles() {
  $("#bubbles").innerHTML = Array.from({ length: 13 }, (_, i) =>
    `<i class="bubble" style="--size:${6 + (i % 4) * 5}px;--left:${4 + i * 7.4}%;--speed:${4 + (i % 5)}s;--delay:-${i * .7}s"></i>`
  ).join("");
}

function makeMarineLife() {
  const layout = [
    ["clownfish", "12%", 76, 18, -2, .92, 4],
    ["puffer", "48%", 62, 24, -15, .78, 2],
    ["squid", "31%", 88, 25, -8, .84, 3],
    ["crab", "72%", 70, 31, -13, .92, 4],
    ["seahorse", "57%", 68, 28, -4, .82, 2],
    ["jelly", "18%", 72, 30, -21, .66, 1],
    ["turtle", "42%", 105, 34, -27, .56, 1],
    ["lionfish", "67%", 92, 29, -18, .72, 2],
    ["octopus", "63%", 83, 33, -7, .72, 2],
    ["manta", "9%", 122, 38, -30, .42, 1],
    ["narwhal", "29%", 112, 42, -19, .38, 1],
    ["whaleshark", "54%", 138, 46, -36, .32, 1]
  ];

  $("#marineLife").innerHTML = layout.map(([id, top, size, duration, delay, opacity, depth]) => {
    const creature = creatures.find(item => item.id === id);
    return `<span class="ocean-animal ${id}" style="--top:${top};--size:${size}px;--duration:${duration}s;--delay:${delay}s;--opacity:${opacity};--depth:${depth}" title="${creature.name}">
      ${creatureArt(creature)}
    </span>`;
  }).join("");
}

function getAudioContext() {
  if (audioSystem.ctx) return audioSystem.ctx;
  try {
    const AudioContext = window.AudioContext || window.webkitAudioContext;
    if (!AudioContext) return null;
    const ctx = new AudioContext();
    const musicGain = ctx.createGain();
    musicGain.gain.value = .0001;
    musicGain.connect(ctx.destination);
    audioSystem.ctx = ctx;
    audioSystem.musicGain = musicGain;
    return ctx;
  } catch {
    return null;
  }
}

function midiToFrequency(note) {
  return 440 * Math.pow(2, (note - 69) / 12);
}

function playMusicNote(note, at, duration, volume, type = "triangle") {
  const ctx = audioSystem.ctx;
  if (!ctx || !audioSystem.musicGain || note == null) return;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(midiToFrequency(note), at);
  gain.gain.setValueAtTime(.0001, at);
  gain.gain.exponentialRampToValueAtTime(volume, at + .025);
  gain.gain.exponentialRampToValueAtTime(.0001, at + duration);
  osc.connect(gain).connect(audioSystem.musicGain);
  osc.start(at);
  osc.stop(at + duration + .03);
}

function scheduleMusic() {
  const ctx = audioSystem.ctx;
  if (!ctx || !state.sound) return;
  const stepDuration = .31;

  while (audioSystem.nextTime < ctx.currentTime + .9) {
    const index = audioSystem.step % melody.length;
    playMusicNote(melody[index], audioSystem.nextTime, .27, .035, "triangle");

    if (index % 4 === 0) {
      const bass = bassLine[Math.floor(index / 4) % bassLine.length];
      playMusicNote(bass, audioSystem.nextTime, .65, .024, "sine");
    }
    if (index === 6 || index === 14) {
      playMusicNote(84, audioSystem.nextTime + .04, .42, .013, "sine");
    }

    audioSystem.nextTime += stepDuration;
    audioSystem.step += 1;
  }
  audioSystem.timer = setTimeout(scheduleMusic, 350);
}

function startMusic() {
  if (!state.sound || audioSystem.timer || audioSystem.starting) return;
  const ctx = getAudioContext();
  if (!ctx) return;
  audioSystem.starting = true;

  const begin = () => {
    if (!state.sound) {
      audioSystem.starting = false;
      return;
    }
    audioSystem.musicGain.gain.cancelScheduledValues(ctx.currentTime);
    audioSystem.musicGain.gain.setValueAtTime(
      Math.max(audioSystem.musicGain.gain.value, .0001),
      ctx.currentTime
    );
    audioSystem.musicGain.gain.exponentialRampToValueAtTime(.75, ctx.currentTime + .8);
    audioSystem.nextTime = ctx.currentTime + .08;
    audioSystem.starting = false;
    document.body.classList.add("music-playing");
    scheduleMusic();
  };

  if (ctx.state === "suspended") {
    ctx.resume().then(begin).catch(() => {
      audioSystem.starting = false;
    });
  } else {
    begin();
  }
}

function stopMusic() {
  clearTimeout(audioSystem.timer);
  audioSystem.timer = null;
  audioSystem.starting = false;
  document.body.classList.remove("music-playing");
  if (!audioSystem.ctx || !audioSystem.musicGain) return;
  const now = audioSystem.ctx.currentTime;
  audioSystem.musicGain.gain.cancelScheduledValues(now);
  audioSystem.musicGain.gain.setValueAtTime(
    Math.max(audioSystem.musicGain.gain.value, .0001),
    now
  );
  audioSystem.musicGain.gain.exponentialRampToValueAtTime(.0001, now + .35);
}

function tone(frequency, duration = .12, type = "sine") {
  if (!state.sound) return;
  try {
    const ctx = getAudioContext();
    if (!ctx) return;
    if (ctx.state === "suspended") ctx.resume();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.value = frequency;
    gain.gain.setValueAtTime(.05, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(.001, ctx.currentTime + duration);
    osc.connect(gain).connect(ctx.destination);
    osc.start();
    osc.stop(ctx.currentTime + duration);
  } catch {}
}

function setPhase(phase) {
  state.phase = phase;
  gameCard.dataset.phase = phase;
  gameCard.classList.remove("casting", "biting", "caught");
  castButton.classList.remove("bite");

  if (phase === "ready") {
    statusLabel.textContent = "准备好了吗？";
    statusText.textContent = "点击按钮，抛出鱼钩！";
    statusIcon.textContent = "⌁";
    buttonHint.textContent = "准备出发";
    buttonText.textContent = "甩下鱼竿";
    castButton.disabled = false;
  } else if (phase === "waiting") {
    gameCard.classList.add("casting");
    statusLabel.textContent = "鱼钩已经入水";
    statusText.textContent = "嘘……耐心等一等";
    statusIcon.textContent = "◌";
    buttonHint.textContent = "观察水面";
    buttonText.textContent = "等待鱼儿…";
    castButton.disabled = true;
  } else if (phase === "bite") {
    gameCard.classList.add("casting", "biting");
    castButton.classList.add("bite");
    statusLabel.textContent = "有动静！";
    statusText.textContent = "就是现在，快收杆！";
    statusIcon.textContent = "!";
    buttonHint.textContent = "抓住机会";
    buttonText.textContent = "马上收杆";
    castButton.disabled = false;
  } else if (phase === "caught") {
    gameCard.classList.add("caught");
    statusLabel.textContent = "钓到了！";
    statusText.textContent = "看看是哪位新朋友";
    statusIcon.textContent = "★";
    castButton.disabled = true;
  }
}

function cast() {
  if (state.phase !== "ready") return;
  startMusic();
  tone(320, .16, "triangle");
  setPhase("waiting");
  const wait = 1300 + Math.random() * 1700;
  state.timer = setTimeout(() => {
    setPhase("bite");
    tone(720, .12, "square");
    setTimeout(() => tone(880, .12, "square"), 130);
    state.biteTimer = setTimeout(() => {
      if (state.phase === "bite") {
        statusLabel.textContent = "差一点点";
        statusText.textContent = "它溜走啦，再试一次！";
        statusIcon.textContent = "〰";
        gameCard.classList.remove("biting");
        castButton.classList.remove("bite");
        castButton.disabled = true;
        setTimeout(() => setPhase("ready"), 1200);
      }
    }, 4200);
  }, wait);
}

function pickCreature() {
  const roll = Math.random();
  let pool;
  if (roll < .52) pool = creatures.filter(c => c.rarity === "常见");
  else if (roll < .82) pool = creatures.filter(c => c.rarity === "少见");
  else if (roll < .97) pool = creatures.filter(c => c.rarity === "稀有");
  else pool = creatures.filter(c => c.rarity === "传说");
  return pool[Math.floor(Math.random() * pool.length)];
}

function reel() {
  if (state.phase !== "bite") return;
  clearTimeout(state.biteTimer);
  setPhase("caught");
  tone(480, .15, "triangle");
  setTimeout(() => tone(640, .15, "triangle"), 120);
  setTimeout(() => tone(860, .26, "triangle"), 250);
  const creature = pickCreature();
  state.current = creature;
  const isNew = !state.caught.includes(creature.id);
  const reward = isNew ? creature.reward : Math.ceil(creature.reward / 2);
  state.stars += reward;
  if (isNew) {
    state.caught.push(creature.id);
    state.newToday += 1;
  }
  if (state.newToday >= 3 && !state.challengeClaimed) {
    state.stars += 30;
    state.challengeClaimed = true;
  }
  saveGame();
  updateHud();
  $("#scorePill").classList.remove("score-bump");
  void $("#scorePill").offsetWidth;
  $("#scorePill").classList.add("score-bump");
  if (isNew) {
    $("#collectionButton").classList.remove("collection-bump");
    void $("#collectionButton").offsetWidth;
    $("#collectionButton").classList.add("collection-bump");
  }
  setTimeout(() => showCatch(creature, isNew, reward), 650);
}

function showCatch(creature, isNew, reward) {
  $("#creatureStage").innerHTML = creatureArt(creature);
  $("#catchName").textContent = creature.name;
  $("#catchFact").textContent = creature.fact;
  $("#catchScientific").textContent = creature.scientific;
  $("#catchCategory").textContent = creature.category;
  $("#catchFamily").textContent = creature.family;
  $("#catchHabitat").textContent = creature.habitat;
  $("#catchDiet").textContent = creature.diet;
  $("#catchTalent").textContent = creature.talent;
  $("#catchReward").textContent = `★ +${reward}`;
  $("#newLabel").textContent = isNew ? "新朋友！" : "又见面啦";
  const rarity = $("#catchRarity");
  rarity.textContent = `${creature.rarity}发现`;
  rarity.className = `rarity ${creature.rarity === "传说" ? "legendary" : creature.rarity === "稀有" ? "rare" : ""}`;
  catchModal.classList.add("open");
  catchModal.setAttribute("aria-hidden", "false");
  if (isNew) confetti();
}

function closeCatch() {
  catchModal.classList.remove("open");
  catchModal.setAttribute("aria-hidden", "true");
  setTimeout(() => setPhase("ready"), 250);
}

function confetti() {
  const colors = ["#ff624c", "#ffd34c", "#8be1bd", "#7ecedd", "#c08ae0"];
  for (let i = 0; i < 24; i++) {
    const piece = document.createElement("i");
    piece.className = "confetti";
    piece.style.cssText = `--x:${Math.random() * 100}vw;--drift:${-80 + Math.random() * 160}px;--color:${colors[i % colors.length]};animation-delay:${Math.random() * .35}s`;
    document.body.appendChild(piece);
    setTimeout(() => piece.remove(), 1900);
  }
}

function renderCollection() {
  $("#collectionGrid").innerHTML = creatures.map(creature => {
    const unlocked = state.caught.includes(creature.id);
    return `<article class="collection-item ${unlocked ? "" : "locked"}">
      ${creatureArt(creature)}
      <strong>${unlocked ? creature.name : "神秘朋友"}</strong>
      <small>${unlocked ? creature.rarity : "等待相遇"}</small>
    </article>`;
  }).join("");
}

function openCollection() {
  renderCollection();
  collectionModal.classList.add("open");
  collectionModal.setAttribute("aria-hidden", "false");
  tone(440);
}

function closeCollection() {
  collectionModal.classList.remove("open");
  collectionModal.setAttribute("aria-hidden", "true");
}

castButton.addEventListener("click", () => state.phase === "bite" ? reel() : cast());
$("#againButton").addEventListener("click", closeCatch);
$("#catchClose").addEventListener("click", closeCatch);
$("#collectionButton").addEventListener("click", openCollection);
$("#collectionClose").addEventListener("click", closeCollection);
$("#soundButton").addEventListener("click", () => {
  state.sound = !state.sound;
  saveGame();
  updateHud();
  if (state.sound) {
    startMusic();
    tone(600);
  } else {
    stopMusic();
  }
});

document.addEventListener("keydown", (event) => {
  if (event.code !== "Space" || catchModal.classList.contains("open") || collectionModal.classList.contains("open")) return;
  event.preventDefault();
  startMusic();
  state.phase === "bite" ? reel() : cast();
});

document.addEventListener("pointerdown", () => startMusic(), { once: true });

[catchModal, collectionModal].forEach(modal => modal.addEventListener("click", event => {
  if (event.target !== modal) return;
  modal === catchModal ? closeCatch() : closeCollection();
}));

makeBubbles();
makeMarineLife();
updateHud();
setPhase("ready");
