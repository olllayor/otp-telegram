import { startTelegramBot } from './telegram/main.js';
import { startWebServer } from './web/server.js';

console.log('🚀 Starting application...\n');

// Start web server
startWebServer();

// Start Telegram bot
startTelegramBot();

console.log('\n✅ All services started successfully!');
