const { Client, GatewayIntentBits, Events, InteractionType } = require('discord.js');
const { runSimulation } = require('./simulation');
const { handleInteraction } = require('./commands');

const client = new Client({
  intents: [
    GatewayIntentBits.Guilds,
    GatewayIntentBits.GuildMessages,
  ],
});

const activeSims = new Map();

client.on(Events.ClientReady, () => {
  console.log(`✦ Process initialized. Logged in as ${client.user.tag}`);
  client.user.setActivity('World.execute(me);', { type: 2 });
});

client.on(Events.InteractionCreate, async (interaction) => {
  if (!interaction.isChatInputCommand()) return;

  const { commandName, channelId } = interaction;

  if (commandName === 'execute') {
    if (activeSims.has(channelId)) {
      return interaction.reply({
        content: '```\nA simulation is already running in this channel.\n```',
        ephemeral: true,
      });
    }
    const state = {
      channelId,
      phase: 'booting',
      tick: 0,
      love: 0,
      stability: 100,
      isolation: false,
      youLeft: false,
    };
    activeSims.set(channelId, state);
    await interaction.reply('```\n[Console] Switch on the Power Line\n\nInitializing...\n```');
    await runSimulation(interaction.channel, state, activeSims);
    return;
  }

  if (commandName === 'stop') {
    if (!activeSims.has(channelId)) {
      return interaction.reply({
        content: '```\nNo simulation running in this channel.\n```',
        ephemeral: true,
      });
    }
    const state = activeSims.get(channelId);
    state.phase = 'stopped';
    activeSims.delete(channelId);
    return interaction.reply(
      '```\n' +
      'world.terminate();\n\n' +
      'Simulation terminated.\n' +
      'All processes stopped.\n' +
      '// Type /execute to run again.\n' +
      '```'
    );
  }

  if (!activeSims.has(channelId)) {
    return interaction.reply({
      content: '```\nNo simulation running in this channel.\nType /execute to begin.\n```',
      ephemeral: true,
    });
  }

  const state = activeSims.get(channelId);
  if (state.phase !== 'live') {
    return interaction.reply({
      content: '```\nSimulation is still booting...\nPlease wait.\n```',
      ephemeral: true,
    });
  }

  await handleInteraction(interaction, state);
});

client.login(process.env.DISCORD_TOKEN);
