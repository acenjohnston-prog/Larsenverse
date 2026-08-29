const bedrock = require('bedrock-protocol');

const OPTIONS = {
  host: 'javazjs.falixsrv.me', // Put your single Falix numeric IP or Node domain here
  port: 21364,                          // Put your assigned 5-digit Falix port here
  username: 'your-bot-email@outlook.com', // Your extra Microsoft account email address
  offline: false                        // MUST be false to register on Xbox Live
};

console.log('[Cloud Worker] Launching bot bridge proxy...');
const bot = bedrock.createClient(OPTIONS);

bot.on('spawn', () => {
  console.log('[Cloud Worker] Success! Bot account is standing by in your Falix core.');
  
  // Anti-AFK engine loop to prevent Falix from sleeping your process
  setInterval(() => {
    bot.queue('player_auth_input', {
      position: { x: 0, y: 64, z: 0 }, velocity: { x: 0, y: 0, z: 0 },
      yaw: 0, pitch: 0, buttons: 0, input_data: 0
    });
  }, 10000);
});

bot.on('error', (err) => { console.error('[Cloud Worker] Error:', err); });
bot.on('close', () => { process.exit(1); });

