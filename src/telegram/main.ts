import { Bot } from 'grammy';
import { configKey } from '../../config.js';
import { otpService } from '../services/otpService.js';

const bot = new Bot(configKey.BOT_TOKEN);

bot.command('start', (ctx) => ctx.reply("👋 Xush kelibsiz!\n\nKirish uchun /login buyrug'ini yuboring."));

bot.command('login', (ctx) => {
	const telegramUserId = ctx.from?.id;
	const telegramUsername = ctx.from?.username;
	const telegramFirstName = ctx.from?.first_name;

	if (!telegramUserId) {
		return ctx.reply("❌ Xatolik: Foydalanuvchi ma'lumotlari topilmadi.");
	}

	// Generate OTP code bound to this Telegram user
	const code = otpService.createOTP(telegramUserId, telegramUsername, telegramFirstName);

	const message = `✅ Sizning kodingiz:\n\n🔒 ${code}\n\n⏰ Kod 5 daqiqa amal qiladi.\n🌐 Kodni ${configKey.BASE_URL} saytiga kiriting.`;

	ctx.reply(message);
});

bot.on('message', (ctx) => ctx.reply("Kirish kodi olish uchun /login buyrug'ini yuboring."));

bot.on('message', (ctx) => ctx.reply('Use /login to get your authentication code.'));

export function startTelegramBot() {
	bot.start();
	console.log('🤖 Telegram bot is running...');
}
