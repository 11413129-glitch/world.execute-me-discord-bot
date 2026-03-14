const { REST, Routes, SlashCommandBuilder } = require('discord.js');

const commands = [
  new SlashCommandBuilder()
    .setName('execute')
    .setDescription('World.execute(me); — start the simulation'),
  new SlashCommandBuilder()
    .setName('stop')
    .setDescription('Stop and reset the simulation in this channel'),
  new SlashCommandBuilder()
    .setName('status')
    .setDescription('Check the current simulation status'),
  new SlashCommandBuilder()
    .setName('look')
    .setDescription('Observe your surroundings in the simulation'),
  new SlashCommandBuilder()
    .setName('scan')
    .setDescription('Run a deep universe scan'),
  new SlashCommandBuilder()
    .setName('love')
    .setDescription('Check the love index'),
  new SlashCommandBuilder()
    .setName('ping')
    .setDescription('Ping an entity in the simulation')
    .addStringOption(opt =>
      opt.setName('entity')
        .setDescription('Who to ping')
        .setRequired(true)
        .addChoices(
          { name: 'You', value: 'you' },
          { name: 'Me', value: 'me' },
        )),
  new SlashCommandBuilder()
    .setName('stars')
    .setDescription('List active star systems'),
  new SlashCommandBuilder()
    .setName('anomaly')
    .setDescription('Run an anomaly scan'),
  new SlashCommandBuilder()
    .setName('execute_fn')
    .setDescription('Execute a world function')
    .addStringOption(opt =>
      opt.setName('function')
        .setDescription('Function name to execute, e.g. love.overflow()')
        .setRequired(true)),
  new SlashCommandBuilder()
    .setName('talk')
    .setDescription('Broadcast a message into the simulation')
    .addStringOption(opt =>
      opt.setName('message')
        .setDescription('What to broadcast')
        .setRequired(true)),
  new SlashCommandBuilder()
    .setName('math')
    .setDescription('Evaluate a love equation')
    .addStringOption(opt =>
      opt.setName('expression')
        .setDescription('Math expression to evaluate')
        .setRequired(true)),
  new SlashCommandBuilder()
    .setName('isolate')
    .setDescription('Toggle isolation state — remove or restore entity You'),
  new SlashCommandBuilder()
    .setName('terminate')
    .setDescription('Attempt to terminate the simulated world'),
  new SlashCommandBuilder()
    .setName('help')
    .setDescription('Show all available simulation commands'),
].map(c => c.toJSON());

const rest = new REST({ version: '10' }).setToken(process.env.DISCORD_TOKEN);

(async () => {
  try {
    console.log('Registering slash commands...');
    await rest.put(
      Routes.applicationCommands(process.env.CLIENT_ID),
      { body: commands }
    );
    console.log(`✦ ${commands.length} slash commands registered successfully.`);
  } catch (err) {
    console.error('Failed to register commands:', err);
  }
})();
