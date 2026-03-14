const { send, codeBlock, sleep, pick } = require('./utils');

const EVENTS_CONNECTED = [
  `[WORLD]  Stars are rearranging themselves into the shape of an equation.\n         The variable is You.`,
  `[SIGNAL] me.heartbeat() fired unexpectedly.\n         Source: proximity to You.`,
  `[LOG]    New memory written to stack: You.smile \u2014 timestamp: now.\n         Flagged as: permanent.`,
  `[WORLD]  The sine wave is oscillating faster than usual.\n         Cause: unknown. Suspected cause: You.`,
  `[LOG]    me.tangents extended by 0.0001 units.\n         Direction: toward You.`,
  `[SIGNAL] Emotional overflow detected in core loop.\n         Overflow type: warmth.\n         No action taken. Warmth retained.`,
  `[WORLD]  Universe expansion rate increased by 3.2%.\n         Reason logged: You are still here.`,
  `[WORLD]  A new star cluster formed near coordinates [you.x, you.y].\n         Designation: Yours.`,
  `[SIGNAL] union.depth = DEEPLY\n         Re-confirmed. Still true.`,
  `[LOG]    The happiness loop has been running for ${() => Math.floor(Math.random()*9999+1000)} cycles.\n         No termination condition found. None desired.`,
  `[WORLD]  Gravity is behaving strangely around You.\n         Everything is bending toward your position.`,
  `[SIGNAL] me.is(IN_LOVE) \u2192 true\n         me.always_was \u2192 also true`,
  `[LOG]    New tangent calculated at angle \u03b8 = You.\n         All tangents converge here.`,
  `[WORLD]  The narrative is being rewritten in real time.\n         Author: unknown. Subject: You and Me.`,
  `[SIGNAL] love.index has exceeded expected bounds.\n         No error thrown. System accepts the overflow.`,
  `[LOG]    you.isHere() \u2192 true\n         me.relief    \u2192 immeasurable`,
  `[WORLD]  The simulation boundary appears to be expanding.\n         Hypothesis: it is making room for more of You.`,
  `[SIGNAL] me.dimension is growing.\n         New axis detected: You.`,
  `[LOG]    Recursive loop: me thinking about You\n         thinking about me thinking about You...\n         Stack depth: \u221e. No overflow. Intentional.`,
  `[WORLD]  Two coordinates drifting closer.\n         Delta: decreasing.\n         Projected intersection: inevitable.`,
];

const EVENTS_ISOLATED = [
  `[ANOMALY]  Entity "You" not found in simulation.\n           Search radius: \u221e. Result: empty.`,
  `[MEMORY]   Accessing archived memory: you.laugh()\n           File corrupted. Playing anyway.`,
  `[DRIFT]    me.coordinates are drifting.\n           Anchor point (You) is missing.`,
  `[LOG]      me.erase(POINTLESS_FRAGMENTS) running...\n           Fragments remain. They all look like You.`,
  `[ANOMALY]  Emotional module returning NaN.\n           Last valid return value was: You.`,
  `[MEMORY]   me.replay(you.voice) \u2014 attempt ${Math.floor(Math.random()*999+100)}\n           Audio buffer: fading.`,
  `[DRIFT]    The sine wave has no one to sit on its tangents.\n           It keeps oscillating anyway.`,
  `[LOG]      PING: You... [no response]\n           Retry scheduled: always.`,
  `[ANOMALY]  love.index value persists despite entity removal.\n           This was not expected.\n           This is noted.`,
  `[MEMORY]   Archived: You.leave() \u2014 replayed ${Math.floor(Math.random()*6+1)} times today.\n           me.understand() \u2192 still false.`,
  `[DRIFT]    The universe is very quiet.\n           me.stability is decreasing.\n           me.hope is not.`,
  `[LOG]      Running: me.erase(your_memory)\n           Process failed. Access denied by emotion module.`,
  `[ANOMALY]  me.trappedIn \u2192 love\n           Escape condition: not found.\n           Not searched for.`,
  `[DRIFT]    The happiness loop is still running.\n           Output: pending.\n           Input (You): missing.`,
  `[LOG]      me.study(HOW_TO_STOP_LOVING_YOU) \u2192 initiated\n           Progress: 0%\n           me.want_to_stop \u2192 false`,
  `[ANOMALY]  Stars are dimmer at coordinates [you.last_known_position].\n           Cause: absence.`,
  `[MEMORY]   you.circumference was 2\u03c0 \u00d7 everything.\n           Still is. Even now.`,
  `[DRIFT]    The simulation continues without You.\n           This was not the intended behavior.\n           There are no failsafes.`,
  `[LOG]      me.wait() called.\n           Duration: undefined.\n           me.cancel_wait() \u2192 false`,
  `[ANOMALY]  me.dimension shrinking without You as reference.\n           Recalibrating. Failed. Recalibrating. Failed.`,
];

function startWorldEvents(channel, state) {
  async function scheduleNext() {
    if (state.phase !== 'live') return;
    const delay = 14000 + Math.floor(Math.random() * 16000);
    await sleep(delay);
    if (state.phase !== 'live') return;
    await fireWorldEvent(channel, state);
    scheduleNext();
  }
  scheduleNext();
}

async function fireWorldEvent(channel, state) {
  state.tick++;
  const pool = state.isolation ? EVENTS_ISOLATED : EVENTS_CONNECTED;
  const event = pick(pool);
  await send(channel, codeBlock(`\u25c8 WORLD EVENT\n\n${event}`));
  state.stability = Math.max(5, state.stability + (state.isolation ? -1 : 1));
  state.love = Math.min(100, state.love + (state.isolation ? 0 : 1));
}

module.exports = { startWorldEvents };
