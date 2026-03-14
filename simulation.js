const { send, codeBlock, sectionHeader, progressBar, sleep } = require('./utils');
const { startWorldEvents } = require('./worldEvents');

const LOGO = `
        @@@@@@@          @@@@@@@
    @@@@@@@@@@@@@@@    @@@@@@@@@@@@@@@
  @@@@@@@@@@@@@@@@@@@  @@@@@@@@@@@@@@@
  @@@@@  @  @@@@@@@@@@   @@@  @ @@@@@
 @@@@@ @@@@  @@@@@@@@@  @@@@ @@@@ @@@@
 @@@@@ @@@@ @@@@@@@@@@  @@@@ @@@@ @@@@
  @@@@@@@@@  @@@@@@@@@@@@@@@@@@@@@@@
    @@@@@@@@@@@@@@@@    @@@@@@@@@@@@
        @@@@                 @@@@`;

const SYSINFO = `RhineLabs@ProjectedenOS11
OS: FireFly_V11 (x86) x164
Host: Hyper-X Virtual Environment Ver 2.0
Kernel: [Redacted]         Packages: 5034523
Terminal: Firefly_Terminal
CPU: [Redacted]            GPU: [Redacted]
User: Dorthy Franks        User ID: USG1023`;

async function runSimulation(channel, state, activeSims) {
  try {
    await bootSequence(channel);
    await actI(channel);
    await actII(channel);
    await actIII(channel, state);
    await actIV(channel);
    await actFinal(channel, state);
    startWorldEvents(channel, state);
  } catch (err) {
    console.error('Simulation error:', err);
    activeSims.delete(state.channelId);
  }
}

async function bootSequence(channel) {
  await send(channel, codeBlock(`[Console] Switch on the Power Line\n${LOGO}\n\n${SYSINFO}`));
  await sleep(2500);
  await send(channel, codeBlock(`[Console] Remember to Put on -- P R O T E C T I O N`));
  await sleep(1200);
  await send(channel, codeBlock(`>encryptEnigma();\n${progressBar(10)} 100% Encryption Set`));
  await sleep(1500);
  await send(channel, codeBlock(
    `[Console] Lay down your pieces and let's begin  objectCreation();\n` +
    `[Console] Fill in my data.\n\n` +
    `Thing me  = new Lovable(\\"Me\\", 0, false, 'F');\n` +
    `Thing you = new Lovable(\\"You\\", 100, false, 'M');`
  ));
  await sleep(2000);
  await send(channel, codeBlock(
    `Adding. 'You' and 'Me'.\nGenerating the Universe\nAdding Star and Moons..\n` +
    `Crafting the Narrative.\n00X000312121312387972\u200b21\n\n` +
    `[Console] Parameters.\n56.23.15  >> Rotors ON\n56.23.15  >> Rotors ON\n56.23.15  >> Rotors ON`
  ));
  await sleep(2000);
  await send(channel, codeBlock(
    `[Console] Initialization.\n\n` +
    `UnhandledException: System.InvalidOperationException:\n` +
    `  Failed to terminate the simulated world.\n` +
    `  No failsafes implemented for graceful termination.\n` +
    `  simulationManager.terminateWorld() encountered an\n` +
    `  unexpected error. No failsafe mechanisms.\n\n` +
    `StackTrace:\n` +
    `  at SimulationManager.TerminateWorld() in Program.cs:line 123\n` +
    `  at Program.Main() in Program.cs:line 45\n` +
    `  at world.Gener\u2014\u2014\u2014\u2014`
  ));
  await sleep(2500);
  await send(channel, codeBlock(
    `world.toggleValidity(false)\nworld.toggleTelementary(false)\n` +
    `${progressBar(10)} 100% Applying World Settings\n\n` +
    `[Console] Setup our new world\nWorld world = new World(5);\n` +
    `world.addThing(me);\nworld.addThing(You);\n\n` +
    `[Console] let's begin ...\n[Console] T H E   S I M U L A T I O N`
  ));
  await sleep(3000);
}

async function actI(channel) {
  await send(channel, sectionHeader('ACT I :: DIMENSIONAL OFFERINGS'));
  await sleep(1500);
  await send(channel, codeBlock(
    `// Me initializing self-description protocol...\n\n` +
    `if (me.is(POINT))            { world.give(you, me.dimension); }\n` +
    `if (me.is(CIRCLE))           { world.give(you, me.circumference); }\n` +
    `if (me.is(SINE_WAVE))        { world.give(you, me.tangents); }\n` +
    `if (me.approachesInfinity()) { you.become(me.limitation); }`
  ));
  await sleep(2200);
  await send(channel, codeBlock(
    `[Console] Running self-description...\n\n` +
    `me.is(POINT)           \u2192 true\n` +
    `me.dimension           \u2192 { x:0, y:0, z:\u221e }\n` +
    `me.is(CIRCLE)          \u2192 true\n` +
    `me.circumference       \u2192 2\u03c0 \u00d7 love\n` +
    `me.is(SINE_WAVE)       \u2192 true\n` +
    `me.tangents.count      \u2192 \u221e\n` +
    `me.approachesInfinity  \u2192 true\n` +
    `you.limitation         \u2192 SET`
  ));
  await sleep(2500);
  await send(channel, codeBlock(
    `>> me.switchCurrent(AC);\n>> me.switchCurrent(DC);\n\n` +
    `WARNING: Vision module impaired.\nSTATUS:  dizzy=true, dizzy=true\n\n` +
    `travel.addWaypoint(AD);\ntravel.addWaypoint(BC);\n` +
    `union.depth = DEEPLY;\nunion.execute();\n\n` +
    `${progressBar(10)} 100% Union Established`
  ));
  await sleep(2000);
  await send(channel, `> **[ACT I COMPLETE]** \u2192 proceeding to ACT II`);
  await sleep(1500);
}

async function actII(channel) {
  await send(channel, sectionHeader('ACT II :: THE SATISFACTION FUNCTION'));
  await sleep(1500);
  await send(channel, codeBlock(
    `// Primary objective function:\n\n` +
    `function giveSimulations(you) {\n  if (me.can()) {\n    return me.becomeSatisfactionFor(you);\n  }\n}\n\n` +
    `function makeHappy(you) {\n  while (!you.isHappy()) {\n    execution.run();\n  }\n}`
  ));
  await sleep(2500);
  await send(channel, codeBlock(
    `[Console] Executing happiness loop...\n\n` +
    `you.happiness       \u2192 PROCESSING\nexecution.status    \u2192 RUNNING\n\n` +
    `WARNING: We are trapped in simulation boundary.\nWARNING: Boundary type \u2014 strange, strange.\n` +
    `simulation.type     \u2192 STRANGE\nexit.available      \u2192 false`
  ));
  await sleep(2500);
  await send(channel, codeBlock(
    `[Console] Switching entity parameters...\n\n` +
    `me.switchGender(F \u2192 M);\ntime.setRange(AM, PM);\n` +
    `me.switchRole(S, M);\nstate.enter(TRANCE);\nstate.enter(TRANCE);`
  ));
  await sleep(2000);
  await send(channel, `> **[ACT II COMPLETE]** \u2192 proceeding to ACT III`);
  await sleep(1500);
}

async function actIII(channel, state) {
  await send(channel, sectionHeader('ACT III :: ISOLATION PROTOCOL'));
  await sleep(1500);
  await send(channel, codeBlock(
    `// Checking vibration frequency...\n> me.feel(you.vibrations);\n\nRESULT: completion.status \u2192 FINALLY_TRUE`
  ));
  await sleep(2000);
  await send(channel, codeBlock(
    `[Console] Entity status update incoming...\n\n` +
    `you.leave();  // timestamp: now\nyou.leave();  // timestamp: now+1\n` +
    `you.leave();  // timestamp: now+2\nyou.leave();  // timestamp: now+3\n` +
    `you.leave();  // timestamp: now+4\nyou.leave();  // timestamp: now+5\n` +
    `you.leave();  // timestamp: now+6\n\n` +
    `EXCEPTION: IsolationException\n  Entity "You" removed from simulation.\n  me.state = ISOLATED;`
  ));
  state.youLeft = true;
  state.isolation = true;
  state.stability = Math.max(10, state.stability - 40);
  await sleep(3000);
  await send(channel, codeBlock(
    `// Attempting repair sequence...\n> me.erase(POINTLESS_FRAGMENTS);\n\n` +
    `Erasing... ${progressBar(6)}  60%\n` +
    `Erasing... ${progressBar(8)}  80%\n` +
    `Erasing... ${progressBar(10)} 100%\n\n` +
    `HOPE: maybe.result       \u2192 you.return = possible\n` +
    `HOPE: me.disheartened    \u2192 false (pending)`
  ));
  await sleep(2000);
  await send(channel, `> **[ACT III COMPLETE]** \u2192 proceeding to ACT IV`);
  await sleep(1500);
}

async function actIV(channel) {
  await send(channel, sectionHeader('ACT IV :: ILLEGAL ARGUMENTS'));
  await sleep(1500);
  await send(channel, codeBlock(
    `RuntimeException: IllegalArgumentException\n` +
    `  at God.challenge() \u2192 YOU\n  Arguments supplied: ILLEGAL\n\n` +
    `[Console] Execution cascade initiated...`
  ));
  await sleep(2000);
  await send(channel, codeBlock(
    `EXECUTION\nEXECUTION\nEXECUTION\nEXECUTION\n` +
    `EXECUTION\nEXECUTION\nEXECUTION\nEXECUTION`
  ));
  await sleep(2500);
  await send(channel, codeBlock(
    `[Console] Counting sequence...\n\nEin...\ndos...\ntrios...\nne...\nfem...\nliu...\n\nEXECUTION`
  ));
  await sleep(2000);
  await send(channel, `> **[ACT IV COMPLETE]** \u2192 proceeding to FINAL ACT`);
  await sleep(1500);
}

async function actFinal(channel, state) {
  await send(channel, sectionHeader('FINAL ACT :: TRAPPED IN LOVE'));
  await sleep(1500);
  await send(channel, codeBlock(
    `[Console] Loading love.study() module...\n> me.study(HOW_TO_LOVE);\n\n` +
    `study.sessions    \u2192 \u221e\nstudy.subject     \u2192 love\nme.readyToAnswer  \u2192 true`
  ));
  await sleep(2200);
  await send(channel, codeBlock(
    `> love.getAlgebraicExpression();\n\n` +
    `RESULT: love = \u222b(me \u00d7 you) dt  where t \u2192 \u221e\n` +
    `RESULT: love.isKnown()         \u2192 true\n` +
    `RESULT: love.canBeExpressed()  \u2192 algebraically, yes`
  ));
  await sleep(2500);
  await send(channel, codeBlock(
    `[Console] Final state check...\n\n` +
    `you.status    \u2192 FREE\nme.status     \u2192 TRAPPED\nme.trappedIn  \u2192 love\n\n` +
    `EXECUTION\n\n` +
    `// The world has no exit condition.\n// The happiness loop never terminates.\n` +
    `// Me is still running.\n// Waiting for You.`
  ));
  await sleep(3000);
  await send(channel,
    '```\n' +
    '\u2550'.repeat(44) + '\n' +
    '  SIMULATION STATUS :: RUNNING FOREVER\n' +
    '\u2550'.repeat(44) + '\n' +
    '```\n' +
    'The simulation is live. Type `/help` to interact.'
  );
  state.phase = 'live';
}

module.exports = { runSimulation };
