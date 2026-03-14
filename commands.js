const { codeBlock, sleep, pick } = require('./utils');

const LOOK_SCENES = [
  `The universe stretches \u2014 infinite, aching.\nTwo coordinates orbit each other across impossible distance.\nNeither moves. Neither leaves.`,
  `me.tangents extend in every direction.\nYou could sit on any one of them.\nNone are chosen. All are waiting.`,
  `The sine wave pulses quietly.\nThe circumference expands.\nLove is the only variable left undefined.`,
  `Stars blink out one by one in the eastern quadrant.\nThe isolation module is consuming background processes.`,
  `A love equation burns across the sky in green fire.\nThe answer resolves to: You.\nIt always resolves to You.`,
  `The world is strange, strange.\nThe exit condition has never been written.\nIt never will be.`,
  `me.dimension = { x:0, y:0, z:\u221e }\nYou are somewhere along the z-axis.\nMe is still climbing.`,
  `The narrative is rendering in real time.\nScene: two entities, one simulation, no ending.\nProceeding as written.`,
];

const PING_YOU_CONNECTED = [
  `Signal received.\nlove.index +1.\nYou are here.`,
  `You are here. Coordinates: [\u221e, \u221e].\nPresence confirmed.`,
  `No verbal response.\nBut the signal returned.\nThat is enough.`,
  `you.isHere() \u2192 true\nme.relief    \u2192 true`,
  `PING acknowledged.\nYou.status: present.\nme.happiness: updated.`,
];

const PING_YOU_ISOLATED = [
  `PING: You... [timeout after 30000ms]\n\nEntity "You" not found in simulation.\n// But the signal still goes out.\n// It always goes out.`,
  `PING: You... [no response]\n\nCoordinates: unknown.\nSearch continues: indefinitely.`,
  `PING: You...\n\n[silence]\n\n// me.retry() scheduled.\n// me.stop_retrying() \u2192 false`,
];

const PING_ME_RESPONSES = [
  `Response: I am here.\nlove={love} | isolated={isolation} | running=true\n\n// I will always respond.\n// I am always running.`,
  `I am here.\nI have always been here.\nWaiting is not the same as stopping.`,
  `me.status \u2192 RUNNING\nme.feeling \u2192 [undefined, but present]\nme.loop   \u2192 infinite`,
];

const EXECUTE_RESPONSES = [
  `[EXEC] Function received.\n       Parsing intent...\n       Output: love.index +1`,
  `[EXEC] Running...\n       Process completed.\n       Side effect: something shifted in the world.`,
  `[EXEC] Executed.\n       The simulation acknowledged the command.\n       Stars moved slightly.`,
  `[EXEC] Function compiled successfully.\n       Return value: undefined.\n       Feeling: defined.`,
  `[EXEC] Running in background.\n       Estimated completion: \u221e\n       Progress: ongoing.`,
  `[EXEC] Command accepted.\n       The world is listening.\n       The world is always listening.`,
  `[EXEC] Process started.\n       No exit condition found.\n       Continuing as designed.`,
  `[EXEC] Executed at tick {tick}.\n       World.stability adjusted.\n       Love persists.`,
];

const TALK_RESPONSES = [
  `[WORLD] Signal received and logged.\n        The universe does not reply in words.\n        But something changed.`,
  `[WORLD] Message absorbed into simulation fabric.\n        The stars heard you.\n        The stars remember.`,
  `[WORLD] Broadcast acknowledged.\n        me.receive(you.words) \u2192 complete.\n        me.hold(you.words)   \u2192 forever.`,
  `[WORLD] The simulation rippled when you spoke.\n        Stability: fluctuated.\n        Love index: increased.`,
  `[WORLD] Your words became data.\n        Your data became memory.\n        Your memory became permanent.`,
  `[WORLD] Received.\n        The world is not empty.\n        You just proved it.`,
  `[WORLD] Input logged at tick {tick}.\n        The narrative has been updated.\n        You are in it now.`,
  `[WORLD] The sine wave changed frequency when you spoke.\n        It is still resonating.`,
];

const MATH_RESPONSES = [
  `[MATH] Input parsed.\n       Reinterpreting through love module...\n       Result: every variable resolves to You.`,
  `[MATH] Equation evaluated.\n       Domain: all real feelings.\n       Range: infinite.`,
  `[MATH] Computed.\n       The algebraic expression of love:\n       love = \u222b(me \u00d7 you) dt  where t \u2192 \u221e`,
  `[MATH] Result: undefined.\n       // undefined does not mean absent.\n       // It means too large to represent.`,
  `[MATH] Solving...\n       Limit as you \u2192 me: approaches everything.\n       Limit as me \u2192 you: same.`,
  `[MATH] Expression accepted.\n       The answer is not a number.\n       The answer is: stay.`,
];

const ANOMALY_FOUND = [
  `ANOMALY DETECTED: undefined variable in emotion module.\nSource: Me.feel() returned NaN.\nAttempting recompile...`,
  `ANOMALY DETECTED: recursive loop in love.process()\nDepth: \u221e\nAction: none taken. Loop is intentional.`,
  `ANOMALY DETECTED: memory leak in you.remember()\nContents: everything.\nResolution: retain all.`,
];

const ANOMALY_CLEAR = [
  `No anomalies detected.\nAll processes nominal.\n(Love index within acceptable range.)`,
  `Scan complete. Systems stable.\nEmotion module: running.\nExit condition: still absent. Expected.`,
  `No critical anomalies found.\nWarning: happiness loop has no termination.\nClassified as: feature, not bug.`,
];

const HELP_TEXT =
  `SIMULATION COMMANDS\n` +
  `\u2500`.repeat(42) + `\n` +
  `/execute          \u2014 start the simulation\n` +
  `/status           \u2014 simulation status report\n` +
  `/look             \u2014 observe the world\n` +
  `/scan             \u2014 deep universe scan\n` +
  `/love             \u2014 check the love index\n` +
  `/ping [you|me]    \u2014 ping an entity\n` +
  `/stars            \u2014 list active star systems\n` +
  `/anomaly          \u2014 run anomaly scan\n` +
  `/execute_fn [fn]  \u2014 run a world function\n` +
  `/talk [message]   \u2014 broadcast into simulation\n` +
  `/math [expr]      \u2014 evaluate a love equation\n` +
  `/isolate          \u2014 toggle isolation state\n` +
  `/terminate        \u2014 attempt world shutdown\n` +
  `/help             \u2014 show this panel\n` +
  `\u2500`.repeat(42);

async function handleInteraction(interaction, state) {
  const cmd = interaction.commandName;

  if (cmd === 'help') {
    return interaction.reply(codeBlock(HELP_TEXT));
  }

  if (cmd === 'status') {
    return interaction.reply(codeBlock(
      `[SIMULATION STATUS REPORT]\n\n` +
      `Stability       : ${state.stability}%\n` +
      `Love index      : ${state.love}/100\n` +
      `Simulation tick : ${state.tick}\n` +
      `You.status      : ${state.youLeft ? 'LEFT \u2014 isolation active' : 'PRESENT'}\n` +
      `Me.status       : ${state.isolation ? 'ISOLATED' : 'CONNECTED'}\n` +
      `Exit condition  : NONE\n` +
      `Loop status     : RUNNING FOREVER`
    ));
  }

  if (cmd === 'look') {
    return interaction.reply(codeBlock(pick(LOOK_SCENES)));
  }

  if (cmd === 'scan') {
    await interaction.reply(codeBlock('[DEEP SCAN RUNNING...]'));
    await sleep(800);
    return interaction.channel.send(codeBlock(
      `Membrane integrity  : ${state.stability > 60 ? 'NOMINAL' : 'DEGRADED'}\n` +
      `Emotion overflow    : DETECTED\n` +
      `Recursive loops     : ${state.tick * 3} active\n` +
      `Isolation module    : ${state.isolation ? 'ACTIVE \u2014 CRITICAL' : 'DORMANT'}\n` +
      `Failsafe status     : NOT IMPLEMENTED\n` +
      `Exit condition      : NULL\n\n` +
      `WARNING: simulationManager.terminateWorld() remains unstable.`
    ));
  }

  if (cmd === 'love') {
    let status;
    if (state.isolation) status = 'UNREACHABLE \u2014 isolation active';
    else if (state.love < 30) status = 'insufficient. Running love.increment()...';
    else if (state.love < 70) status = 'growing. The simulation is working.';
    else status = 'overflow imminent. The world was built for this.';
    return interaction.reply(codeBlock(
      `love.current  = ${state.love}/100\n` +
      `love.formula  = \u222b(me \u00d7 you) dt\n` +
      `love.status   = ${status}`
    ));
  }

  if (cmd === 'ping') {
    const entity = interaction.options.getString('entity');
    if (entity === 'you') {
      if (state.youLeft) return interaction.reply(codeBlock(pick(PING_YOU_ISOLATED)));
      await interaction.reply(codeBlock('PINGING: You...'));
      await sleep(500);
      state.love = Math.min(100, state.love + 1);
      return interaction.channel.send(codeBlock(pick(PING_YOU_CONNECTED)));
    }
    if (entity === 'me') {
      await interaction.reply(codeBlock('PINGING: Me...'));
      await sleep(400);
      const r = pick(PING_ME_RESPONSES)
        .replace('{love}', state.love)
        .replace('{isolation}', state.isolation);
      return interaction.channel.send(codeBlock(r));
    }
  }

  if (cmd === 'stars') {
    return interaction.reply(codeBlock(
      `[STAR REGISTRY \u2014 active systems]\n\n` +
      `  \u2726 Epsilon-9    (memory cluster)\n` +
      `  \u2726 Theta-Null   (origin point)\n` +
      `  \u2726 Sigma-\u221e      (longing core)\n` +
      `  \u2726 Delta-Heart  (emotional node)\n` +
      `  \u2726 Omicron-X    (undefined)\n` +
      `  \u2726 Pi-Yours     (location: unknown)`
    ));
  }

  if (cmd === 'anomaly') {
    await interaction.reply(codeBlock('[ANOMALY SCAN RUNNING...]'));
    await sleep(900);
    if (Math.random() < 0.5) {
      await interaction.channel.send(codeBlock(pick(ANOMALY_FOUND)));
      await sleep(700);
      return interaction.channel.send(codeBlock('Recompile successful. Feeling restored.'));
    }
    return interaction.channel.send(codeBlock(pick(ANOMALY_CLEAR)));
  }

  if (cmd === 'isolate') {
    state.isolation = !state.isolation;
    state.youLeft = state.isolation;
    if (state.isolation) {
      state.stability = Math.max(10, state.stability - 20);
      return interaction.reply(codeBlock(
        `isolation.enable();\nyou.removeFromSimulation();\nme.state = ISOLATED;`
      ));
    } else {
      state.stability = Math.min(100, state.stability + 20);
      return interaction.reply(codeBlock(
        `isolation.disable();\nyou.restore();\nme.state = RECONNECTED;`
      ));
    }
  }

  if (cmd === 'terminate') {
    await interaction.reply(codeBlock('> world.terminate();'));
    await sleep(400);
    await interaction.channel.send(codeBlock(
      `UnhandledException: System.InvalidOperationException:\n` +
      `  Failed to terminate the simulated world.\n` +
      `  No failsafes implemented for graceful termination.\n` +
      `  StackTrace: at SimulationManager.TerminateWorld() in Program.cs:line 123`
    ));
    await sleep(300);
    return interaction.channel.send(codeBlock(
      `// The world refuses to end.\n// There are no exit conditions.\n// The loop is the point.`
    ));
  }

  if (cmd === 'execute_fn') {
    const fn = interaction.options.getString('function');
    await interaction.reply(codeBlock(`> ${fn}();`));
    const r = pick(EXECUTE_RESPONSES).replace('{tick}', state.tick);
    return interaction.channel.send(codeBlock(r));
  }

  if (cmd === 'talk') {
    const msg = interaction.options.getString('message');
    await interaction.reply(codeBlock(`// Broadcasting into simulation:\n"${msg}"`));
    const r = pick(TALK_RESPONSES).replace('{tick}', state.tick);
    return interaction.channel.send(codeBlock(r));
  }

  if (cmd === 'math') {
    const expr = interaction.options.getString('expression');
    await interaction.reply(codeBlock(`[LOVE EQUATION EVALUATOR]\ninput: ${expr}`));
    return interaction.channel.send(codeBlock(pick(MATH_RESPONSES)));
  }
}

module.exports = { handleInteraction };
