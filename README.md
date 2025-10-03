# Telegram OTP Authentication System

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
[![Node.js Version](https://img.shields.io/badge/node-%3E%3D18.0.0-brightgreen)](https://nodejs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.9.3-blue)](https://www.typescriptlang.org/)

A secure, production-ready authentication system that uses Telegram bots for one-time password (OTP) verification. Users authenticate via Telegram and verify codes on a beautiful web interface.

## ✨ Features

- 🔐 **Secure OTP Authentication** - One-time passwords bound directly to Telegram users
- ⏰ **5-minute expiry** - OTP codes expire after 5 minutes for security
- 🌐 **Beautiful UI** - Dark-themed web interface with 6 individual input boxes
- 📋 **Paste Support** - Copy and paste 6-digit codes directly into input fields
- 🤖 **Grammy Framework** - Modern Telegram bot framework
- 🚀 **Express Server** - Fast web server with CORS support
- 🔒 **Single-use tokens** - Each OTP can only be used once
- 🛡️ **Production Security** - No session confusion, direct user binding

## 🚀 Quick Start

### Prerequisites

- Node.js 18.0.0 or higher
- A Telegram account
- pnpm (recommended) or npm

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/yourusername/telegram-otp-auth.git
   cd telegram-otp-auth
   ```

2. **Install dependencies**
   ```bash
   pnpm install
   # or
   npm install
   ```

3. **Set up environment variables**
   ```bash
   cp .env.example .env
   ```

   Edit `.env` with your bot credentials:
   ```env
   BOT_TOKEN="your_bot_token_from_botfather"
   TELEGRAM_BOT_USERNAME="your_bot_username"
   PORT=3000
   BASE_URL="http://localhost:3000"
   ```

4. **Create your Telegram bot**
   - Message [@BotFather](https://t.me/BotFather) on Telegram
   - Send `/newbot` and follow the instructions
   - Copy the bot token and username to your `.env` file

5. **Start the application**
   ```bash
   pnpm start
   # or
   npm start
   ```

The application will start on `http://localhost:3000`

## 📖 Usage

### For Users

1. **Visit the website** at `http://localhost:3000`
2. **Open Telegram** and message your bot with `/login`
3. **Receive your 6-digit OTP code**
4. **Enter the code** in the web interface (or paste it directly)
5. **Get authenticated!** 🎉

### For Developers

```typescript
import { otpService } from './services/otpService.js';

// Generate OTP for a Telegram user
const otpCode = otpService.createOTP(telegramUserId, username, firstName);

// Verify OTP
const result = otpService.verifyOTP(code);
if (result.valid) {
  console.log('User authenticated:', result.telegramUsername);
}
```

## 🔄 How It Works

### User Flow

1. **User visits the login page** (`http://localhost:3000`)
2. **User opens Telegram** and sends `/login` to the bot
3. **Bot generates a 6-digit OTP** bound directly to the user's Telegram ID
4. **User receives the code** in Telegram chat
5. **User enters the code** on the website (supports paste functionality)
6. **System verifies** the code is valid and belongs to the requesting user
7. **User gets authenticated** and sees success message

### Security Architecture

- **Direct User Binding**: OTP codes are bound directly to Telegram user IDs (no session confusion)
- **Single-use Tokens**: Each code can only be used once
- **Time-limited**: Codes expire after 5 minutes
- **No Session Management**: Simpler and more secure than session-based approaches

### API Flow

```mermaid
sequenceDiagram
    participant U as User
    participant W as Website
    participant B as Telegram Bot
    participant S as Server

    U->>W: Visit login page
    U->>B: Send /login
    B->>S: Request OTP for user
    S->>B: Return 6-digit code
    B->>U: Send code via Telegram
    U->>W: Enter/paste code
    W->>S: Verify code
    S->>W: Return user data
    W->>U: Show success
```
   - Page shows the Session ID and a button to open Telegram
   - Example Session ID: `a7f3d892-4c1e-4b9a-8f3d-2e5c6d8f9a1b`

2. **User clicks "Botga yuborish" button**
   - Opens Telegram with pre-filled command: `/login <sessionID>`
   - Or user can manually copy the command from the webpage

3. **User sends command to bot**
   - Bot receives: `/login a7f3d892-4c1e-4b9a-8f3d-2e5c6d8f9a1b`
   - Bot validates the Session ID
   - Bot links the Session ID to user's Telegram Chat ID
   - Bot generates a 6-digit OTP code
   - Bot sends message:
     ```
     ✅ Sizning kodingiz:
     
     🔒 478170
     
     ⏰ Kod 1 daqiqa amal qiladi.
     ```

4. **User enters code on website**
   - Types the 6 digits into individual input boxes
   - System automatically verifies when all 6 digits are entered
   - Verification checks:
     - ✅ Is the code valid?
     - ✅ Does the code belong to THIS session?
     - ✅ Is the code not expired?

5. **Success!**
   - User is logged in
   - Shows success message with their Chat ID

### 🔐 Security Features

#### Session-Based Security
Each website visitor gets a unique Session ID that must match the code generated in Telegram. This prevents:

- **Code Confusion**: With 100k users, each has their own Session ID
- **Code Stealing**: User A cannot use User B's code (different sessions)
- **Replay Attacks**: Codes are deleted after first use

#### Three-Way Binding
```
SessionID ← → ChatID ← → OTP Code
```
All three must match for login to succeed.

#### Expiration
- Sessions expire after 10 minutes
- OTP codes expire after 60 seconds
- Automatic cleanup of expired data

## Project Structure

```
otp-telegram/
├── src/
│   ├── index.ts                 # Main entry point
│   ├── telegram/
│   │   └── main.ts              # Telegram bot logic
│   ├── web/
│   │   └── server.ts            # Express web server
│   └── services/
│       └── otpService.ts        # OTP generation and validation
├── config.ts                    # Configuration management
├── .env                         # Environment variables
└── package.json                 # Dependencies
```

## 🔌 API Reference

### Web Interface

- `GET /` - Main login page with OTP input form

### API Endpoints

#### Verify OTP
```http
POST /api/verify
Content-Type: application/json

{
  "code": "123456"
}
```

**Success Response (200):**
```json
{
  "success": true,
  "user": {
    "telegramUserId": 123456789,
    "telegramUsername": "username",
    "telegramFirstName": "John"
  }
}
```

**Error Response (401):**
```json
{
  "success": false,
  "message": "Invalid or expired code"
}
```

### Telegram Bot Commands

- `/start` - Welcome message with instructions
- `/login` - Generate a 6-digit OTP code for the user

## 🚀 Deployment

### Environment Variables

Create a `.env` file with:

```env
BOT_TOKEN="your_bot_token_from_botfather"
TELEGRAM_BOT_USERNAME="your_bot_username"
PORT=3000
BASE_URL="https://yourdomain.com"
```

### Production Considerations

- **HTTPS Required**: Use HTTPS in production for security
- **Rate Limiting**: Consider adding rate limiting for the verification endpoint
- **Redis Storage**: For production, replace in-memory storage with Redis
- **Monitoring**: Add logging and monitoring for production deployments
- **Load Balancing**: Ensure sticky sessions if using multiple instances

### Docker Deployment

```dockerfile
FROM node:18-alpine
WORKDIR /app
COPY package*.json ./
RUN npm ci --only=production
COPY . .
EXPOSE 3000
CMD ["npm", "start"]
```

## 🤝 Contributing

We welcome contributions! Please see our [Contributing Guide](CONTRIBUTING.md) for details.

### Development Setup

```bash
git clone https://github.com/yourusername/telegram-otp-auth.git
cd telegram-otp-auth
pnpm install
cp .env.example .env
# Edit .env with your bot credentials
pnpm start
```

### Code Style

- TypeScript with strict mode enabled
- ESLint configuration
- Prettier for code formatting
- Comprehensive error handling

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- [Grammy](https://grammy.dev/) - Modern Telegram Bot Framework
- [Express.js](https://expressjs.com/) - Web application framework
- [TypeScript](https://www.typescriptlang.org/) - Typed JavaScript

## 📞 Support

- 📧 Create an [issue](https://github.com/yourusername/telegram-otp-auth/issues) on GitHub
- 💬 Join our [discussions](https://github.com/yourusername/telegram-otp-auth/discussions)

---

Made with ❤️ for secure Telegram authentication

- **Grammy** - Telegram bot framework
- **Express** - Web server
- **TypeScript** - Type-safe development
- **dotenv** - Environment variable management

## Development

The application runs both services simultaneously:
- The web server listens on the configured PORT (default: 3000)
- The Telegram bot polls for updates from Telegram

## Security Notes

- OTP codes expire after 60 seconds
- Each code is single-use
- Codes are stored in memory (use Redis for production)
- Always use HTTPS in production
- Keep your BOT_TOKEN secret

## Future Enhancements

- [ ] Add Redis for distributed OTP storage
- [ ] Implement user session management
- [ ] Add rate limiting
- [ ] Support multiple languages
- [ ] Add logging system
- [ ] Deploy to production server

## License

MIT
