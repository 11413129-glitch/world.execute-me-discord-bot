function sleep(ms) {
  return new Promise(r => setTimeout(r, ms));
}

function codeBlock(text) {
  return `\`\`\`\n${text}\n\`\`\``;
}

function progressBar(filled, total = 10) {
  return '[' + '#'.repeat(filled) + ' '.repeat(total - filled) + ']';
}

function sectionHeader(title) {
  const line = '═'.repeat(44);
  return `\`\`\`\n${line}\n  ${title}\n${line}\n\`\`\``;
}

async function send(channel, content) {
  try {
    await channel.send(content);
  } catch (e) {
    console.error('Send error:', e.message);
  }
}

function pick(arr) {
  return arr[Math.floor(Math.random() * arr.length)];
}

module.exports = { sleep, codeBlock, progressBar, sectionHeader, send, pick };
