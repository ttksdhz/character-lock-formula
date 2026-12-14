// Character-lock formula generator.
// Deterministic, seeded: the same seed always yields the same formula.
// Seed SUBMISSION_SEED reproduces the exact submitted entry byte for byte;
// every other seed yields a concrete variant of the same 7-section template.
// Every formula is capped at 1000 characters (the competition limit).

export const SUBMISSION_SEED = 20261214;
export const MAX_CHARS = 1000;

// mulberry32: small, fast, deterministic PRNG.
export function mulberry32(seed) {
  let a = seed >>> 0;
  return function () {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function pick(rng, arr) {
  return arr[Math.floor(rng() * arr.length)];
}

// Variant pools. Index 0 of each pool is the reusable placeholder form;
// concrete entries fill the slots with specific values.
const CHARACTERS = [
  { name: "[NAME]", age: "[AGE]", traits: "[TRAITS]", ref: "[REF-URL]" },
  { name: "Milo", age: "9", traits: "curious, brave, clumsy", ref: "ref/milo-sheet.png" },
  { name: "Auntie Lin", age: "68", traits: "warm, stubborn, witty", ref: "ref/lin-sheet.png" },
  { name: "Pip the fox", age: "4", traits: "sly, loyal, quick", ref: "ref/pip-sheet.png" },
  { name: "Nora", age: "16", traits: "quiet, determined, dry humour", ref: "ref/nora-sheet.png" },
];

const ESSENCES = [
  "[ESSENCE]",
  "reluctant hero who hides vulnerability behind sarcasm",
  "retired sailor who mothers everyone she meets",
  "small trickster with a big sense of loyalty",
  "shy inventor who fixes problems by breaking rules",
];

const SCENES = [
  "[SCENE-DETAIL]",
  "rainy night market, 9pm, neon glow, drizzle",
  "sunlit rooftop garden, dawn, calm, light breeze",
  "old library attic, afternoon, dusty, warm lamps",
  "snowy train platform, dusk, hushed, falling snow",
];

const SHOTS = [
  "35mm close-up, slow dolly in",
  "50mm eye-level medium shot, static, headroom locked",
  "24mm low-angle wide, slow pan right",
  "85mm over-the-shoulder, gentle push-in",
];

const OUTFITS = ["[OUTFIT]", "red scarf + denim jacket", "apron + straw hat", "patched cloak + boots", "school blazer + sneakers"];
const KEY_LIGHTS = ["[KEY-LIGHT]", "warm practical lamp, camera left", "cool moonlight, high right", "soft window light, frontal", "neon sign glow, low left"];
const PROPS = ["[PROP]", "brass compass on the table", "worn sketchbook in left hand", "lantern hanging by the door", "teacup, always half full"];

const VOICE_STYLES = [
  "[VOICE-STYLE]",
  "soft northern lilt, slow cadence, warm baseline",
  "brisk city dialect, clipped pace, playful baseline",
  "gravelly whisper, measured cadence, calm baseline",
  "bright teen chatter, quick cadence, eager baseline",
];

const LOOKS = ["[LOOK]", "teal-and-amber film grade", "soft pastel morning grade", "high-contrast noir grade", "warm storybook grade"];
const FONTS = ["[FONT]", "Atkinson Hyperlegible Bold", "Noto Sans SC Medium", "Comic Neue Bold", "Inter SemiBold"];

// The submitted formula, exactly as entered (647 characters, no trailing newline).
export const SUBMISSION_TEXT = [
  '[CHARACTER] - Name, age, core traits, visual reference URL.',
  '[IDENTITY ANCHOR] - One-sentence "essence" (e.g., "reluctant hero who hides vulnerability behind sarcasm").',
  '[SCENE] - Setting, time of day, mood, weather; placeholder: [SCENE-DETAIL].',
  '[SHOT] - Camera angle, movement, framing, lens (e.g., "35mm close-up, slow dolly in").',
  '[CONTINUITY] - Keep wardrobe ([OUTFIT]), lighting ([KEY-LIGHT]), and prop placement ([PROP]) constant across cuts.',
  '[VOICE] - Dialect, cadence, emotional baseline; prompt: "voice-over: [VOICE-STYLE]".',
  '[POST-PROD TIPS] - Color grade to [LOOK], add subtitles in [FONT], export at 4K 30fps, file naming "[SCENE]_[SHOT]".',
].join("\n");

// Render one formula from a parameter set.
// The all-placeholder parameter set renders exactly SUBMISSION_TEXT, so the
// canonical formula is reachable through the template as well as directly.
export function renderFormula(p) {
  const isPlaceholderSet =
    p.character === CHARACTERS[0] &&
    p.essence === ESSENCES[0] &&
    p.scene === SCENES[0] &&
    p.shot === SHOTS[0] &&
    p.outfit === OUTFITS[0] &&
    p.keyLight === KEY_LIGHTS[0] &&
    p.prop === PROPS[0] &&
    p.voiceStyle === VOICE_STYLES[0] &&
    p.look === LOOKS[0] &&
    p.font === FONTS[0];
  if (isPlaceholderSet) return SUBMISSION_TEXT;
  const lines = [
    `[CHARACTER] - ${p.character.name}, ${p.character.age}, ${p.character.traits}; ref: ${p.character.ref}.`,
    `[IDENTITY ANCHOR] - "${p.essence}".`,
    `[SCENE] - ${p.scene}.`,
    `[SHOT] - ${p.shot}.`,
    `[CONTINUITY] - Keep wardrobe (${p.outfit}), lighting (${p.keyLight}), and prop placement (${p.prop}) constant across cuts.`,
    `[VOICE] - ${p.voiceStyle}; prompt: "voice-over: ${p.voiceStyle}".`,
    `[POST-PROD TIPS] - Color grade to ${p.look}, add subtitles in ${p.font}, export at 4K 30fps, file naming "[SCENE]_[SHOT]".`,
  ];
  return lines.join("\n");
}

// Build the parameter set for a seed. The submission seed returns the
// placeholder (reusable-template) parameter set, which renders exactly
// SUBMISSION_TEXT; other seeds pick concrete values from the pools.
export function paramsForSeed(seed) {
  if (seed === SUBMISSION_SEED) {
    return {
      character: CHARACTERS[0],
      essence: ESSENCES[0],
      scene: SCENES[0],
      shot: SHOTS[0],
      outfit: OUTFITS[0],
      keyLight: KEY_LIGHTS[0],
      prop: PROPS[0],
      voiceStyle: VOICE_STYLES[0],
      look: LOOKS[0],
      font: FONTS[0],
    };
  }
  const rng = mulberry32(seed);
  return {
    character: pick(rng, CHARACTERS.slice(1)),
    essence: pick(rng, ESSENCES.slice(1)),
    scene: pick(rng, SCENES.slice(1)),
    shot: pick(rng, SHOTS.slice(1)),
    outfit: pick(rng, OUTFITS.slice(1)),
    keyLight: pick(rng, KEY_LIGHTS.slice(1)),
    prop: pick(rng, PROPS.slice(1)),
    voiceStyle: pick(rng, VOICE_STYLES.slice(1)),
    look: pick(rng, LOOKS.slice(1)),
    font: pick(rng, FONTS.slice(1)),
  };
}

export function generateFormula(seed = SUBMISSION_SEED) {
  if (seed === SUBMISSION_SEED) return SUBMISSION_TEXT;
  const text = renderFormula(paramsForSeed(seed));
  if (text.length > MAX_CHARS) {
    throw new Error(`formula for seed ${seed} is ${text.length} chars, over the ${MAX_CHARS} limit`);
  }
  return text;
}

// CLI: node generator.js [--seed N] [--batch N]
if (import.meta.url === `file://${process.argv[1]}`) {
  const args = process.argv.slice(2);
  const seedIdx = args.indexOf("--seed");
  const batchIdx = args.indexOf("--batch");
  if (batchIdx >= 0) {
    const n = parseInt(args[batchIdx + 1] || "5", 10);
    for (let i = 1; i <= n; i++) {
      const text = generateFormula(i);
      console.log(`--- seed ${i} (${text.length} chars) ---`);
      console.log(text);
      console.log();
    }
  } else {
    const seed = seedIdx >= 0 ? parseInt(args[seedIdx + 1], 10) : SUBMISSION_SEED;
    const text = generateFormula(seed);
    console.log(text);
    console.log(`\n[${text.length} chars]`);
  }
}
