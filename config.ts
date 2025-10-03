import dotenv from 'dotenv';

dotenv.config();

export const configKey = {
	BOT_TOKEN: process.env.BOT_TOKEN as string,
	TELEGRAM_BOT_USERNAME: process.env.TELEGRAM_BOT_USERNAME || 'your_bot',
	PORT: parseInt(process.env.PORT || '3000'),
	BASE_URL: process.env.BASE_URL || 'http://localhost:3000',
};
