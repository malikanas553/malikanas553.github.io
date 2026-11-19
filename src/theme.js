// The one place to change the site's colors. Used by Tailwind (tailwind.config.js)
// and by the 3D scenes (src/three/*). Current scheme: "Midnight silicon".
export const theme = {
  page: '#0a0e1a', // page background
  surface: '#10172b', // cards, panels
  surface2: '#16213f', // raised / hover
  line: '#24305a', // borders
  terminal: '#070a14', // terminal / console blocks

  copper: '#e3b04b', // traces, headings accent (gold)
  copperDim: '#8f6c2c',
  copperBright: '#f5cf7e',
  signal: '#4da3ff', // electric blue: active states, signal pulses
  signalDim: '#2a5f9e',
  lead: '#c79bff', // 3rd timeline channel

  text: '#eef2ff',
  textDim: '#a9b3d1',
  textMute: '#6f7a9c',
  alarm: '#ff6b6b',
  ok: '#3ddc84', // test-bench PASS lights

  // 3D materials
  board3d: '#16213f', // PCB solder mask
  chip: '#0d1222',
  chipMark: '#2a3866',
  mcu: '#0f1630',
  metal: '#c9d2df',
  slot: '#05070d',
  desk: '#12141c',
  keyboard: '#161a26',
  keys: '#222838',
  cable: '#23283a',
  monitor: '#0c0f18',
};
