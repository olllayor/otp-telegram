import express from 'express';
import cors from 'cors';
import { otpService } from '../services/otpService.js';
import { configKey } from '../../config.js';

const app = express();
const PORT = configKey.PORT || 3000;

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Serve static HTML files
app.use(express.static('public'));

// Main login page
app.get('/', (req, res) => {
	const botUsername = configKey.TELEGRAM_BOT_USERNAME;

	res.send(`
<!DOCTYPE html>
<html lang="uz">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Kodni Kiriting</title>
    <style>
        * {
            margin: 0;
            padding: 0;
            box-sizing: border-box;
        }
        
        body {
            font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif;
            background: #0a0f1e;
            min-height: 100vh;
            display: flex;
            justify-content: center;
            align-items: center;
            padding: 20px;
            color: white;
        }
        
        .container {
            max-width: 500px;
            width: 100%;
            text-align: center;
        }
        
        .logo {
            width: 100px;
            height: 100px;
            margin: 0 auto 40px;
            background: white;
            -webkit-mask: url('data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><path d="M20,10 L50,10 L30,45 L50,45 L20,90 L35,50 L15,50 Z"/></svg>') center/contain no-repeat;
            mask: url('data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><path d="M20,10 L50,10 L30,45 L50,45 L20,90 L35,50 L15,50 Z"/></svg>') center/contain no-repeat;
        }
        
        h1 {
            font-size: 32px;
            font-weight: 700;
            margin-bottom: 20px;
            letter-spacing: -0.5px;
        }
        
        .instruction {
            font-size: 16px;
            line-height: 1.6;
            margin-bottom: 40px;
            color: rgba(255, 255, 255, 0.7);
        }
        
        .instruction a {
            color: #4a9eff;
            text-decoration: underline;
            font-weight: 500;
        }
        
        .action-button {
            display: inline-block;
            background: #4a9eff;
            color: white;
            text-decoration: none;
            padding: 14px 32px;
            border-radius: 50px;
            font-size: 16px;
            font-weight: 600;
            transition: all 0.3s ease;
            margin: 10px 0 30px 0;
            border: none;
            cursor: pointer;
        }
        
        .action-button:hover {
            background: #3a8eef;
            transform: translateY(-2px);
            box-shadow: 0 6px 20px rgba(74, 158, 255, 0.4);
        }
        
        .divider {
            color: rgba(255, 255, 255, 0.5);
            margin: 30px 0 20px 0;
            font-size: 14px;
            text-transform: uppercase;
            letter-spacing: 1px;
        }
        
        .otp-container {
            display: flex;
            gap: 12px;
            justify-content: center;
            margin-bottom: 30px;
        }
        
        .otp-input {
            width: 60px;
            height: 70px;
            background: rgba(255, 255, 255, 0.05);
            border: 2px solid rgba(255, 255, 255, 0.1);
            border-radius: 12px;
            font-size: 28px;
            font-weight: 600;
            text-align: center;
            color: white;
            transition: all 0.3s ease;
            outline: none;
        }
        
        .otp-input:focus {
            border-color: #4a9eff;
            background: rgba(74, 158, 255, 0.1);
            transform: scale(1.05);
        }
        
        .otp-input::-webkit-outer-spin-button,
        .otp-input::-webkit-inner-spin-button {
            -webkit-appearance: none;
            margin: 0;
        }
        
        .otp-input[type=number] {
            -moz-appearance: textfield;
        }
        
        .message {
            min-height: 30px;
            margin-top: 20px;
            font-size: 14px;
            padding: 12px;
            border-radius: 8px;
            display: none;
        }
        
        .message.error {
            background: rgba(231, 76, 60, 0.2);
            color: #ff6b6b;
            border: 1px solid rgba(231, 76, 60, 0.3);
            display: block;
        }
        
        .message.success {
            background: rgba(39, 174, 96, 0.2);
            color: #51cf66;
            border: 1px solid rgba(39, 174, 96, 0.3);
            display: block;
        }
        
        .message.loading {
            background: rgba(74, 158, 255, 0.2);
            color: #4a9eff;
            border: 1px solid rgba(74, 158, 255, 0.3);
            display: block;
        }
        
        @keyframes shake {
            0%, 100% { transform: translateX(0); }
            25% { transform: translateX(-10px); }
            75% { transform: translateX(10px); }
        }
        
        .shake {
            animation: shake 0.5s ease;
        }
    </style>
</head>
<body>
    <div class="container">
        <div class="logo"></div>
        <h1>Kodni Kiriting</h1>
        <p class="instruction">
            <a href="https://t.me/${botUsername}" target="_blank">@${botUsername}</a> telegram botiga /login buyrug'ini yuboring va 5 daqiqalik kodingizni oling.
        </p>
        
        <a href="https://t.me/${botUsername}" class="action-button" target="_blank">
            Telegram botni ochish
        </a>
        
        <div class="divider">Kodni kiriting</div>
        
        <div class="otp-container">
            <input type="number" class="otp-input" maxlength="1" pattern="[0-9]" inputmode="numeric" autocomplete="off" data-index="0">
            <input type="number" class="otp-input" maxlength="1" pattern="[0-9]" inputmode="numeric" autocomplete="off" data-index="1">
            <input type="number" class="otp-input" maxlength="1" pattern="[0-9]" inputmode="numeric" autocomplete="off" data-index="2">
            <input type="number" class="otp-input" maxlength="1" pattern="[0-9]" inputmode="numeric" autocomplete="off" data-index="3">
            <input type="number" class="otp-input" maxlength="1" pattern="[0-9]" inputmode="numeric" autocomplete="off" data-index="4">
            <input type="number" class="otp-input" maxlength="1" pattern="[0-9]" inputmode="numeric" autocomplete="off" data-index="5">
        </div>
        
        <div class="message" id="message"></div>
    </div>
    
    <script>
        const inputs = document.querySelectorAll('.otp-input');
        const messageEl = document.getElementById('message');
        
        // Focus first input on load
        inputs[0].focus();
        
        inputs.forEach((input, index) => {
            // Handle input
            input.addEventListener('input', (e) => {
                const value = e.target.value;
                
                // Only allow single digit
                if (value.length > 1) {
                    e.target.value = value.slice(0, 1);
                }
                
                // Move to next input
                if (value && index < inputs.length - 1) {
                    inputs[index + 1].focus();
                }
                
                // Check if all inputs are filled
                checkComplete();
            });
            
            // Handle backspace
            input.addEventListener('keydown', (e) => {
                if (e.key === 'Backspace' && !e.target.value && index > 0) {
                    inputs[index - 1].focus();
                }
            });
            
            // Handle paste - works from any input field
            input.addEventListener('paste', (e) => {
                e.preventDefault();
                const pasteData = e.clipboardData.getData('text').trim().replace(/\\s/g, '');
                
                // Check if it's a 6-digit code
                if (/^\\d{6}$/.test(pasteData)) {
                    // Clear all inputs first
                    inputs.forEach(inp => inp.value = '');
                    
                    // Fill in the digits
                    pasteData.split('').forEach((char, i) => {
                        if (inputs[i]) {
                            inputs[i].value = char;
                        }
                    });
                    
                    // Focus last input and check
                    inputs[5].focus();
                    checkComplete();
                } else if (pasteData.length > 0) {
                    // Show error for invalid paste
                    messageEl.className = 'message error';
                    messageEl.textContent = '✗ Iltimos, 6 raqamli kodni kiriting';
                    setTimeout(() => {
                        messageEl.className = 'message';
                        messageEl.style.display = 'none';
                    }, 2000);
                }
            });
        });
        
        async function checkComplete() {
            const code = Array.from(inputs).map(input => input.value).join('');
            
            if (code.length === 6) {
                messageEl.className = 'message loading';
                messageEl.textContent = 'Tekshirilmoqda...';
                
                try {
                    const response = await fetch('/api/verify', {
                        method: 'POST',
                        headers: {
                            'Content-Type': 'application/json',
                        },
                        body: JSON.stringify({ code }),
                    });
                    
                    const data = await response.json();
                    
                    if (data.success) {
                        messageEl.className = 'message success';
                        const userName = data.user.telegramFirstName || data.user.telegramUsername || 'User';
                        messageEl.textContent = \`✓ Xush kelibsiz, \${userName}! Tizimga kirdingiz.\`;
                        inputs.forEach(input => input.disabled = true);
                    } else {
                        messageEl.className = 'message error';
                        messageEl.textContent = '✗ Kod noto\\'g\\'ri yoki muddati tugagan. Qaytadan urinib ko\\'ring.';
                        inputs.forEach(input => {
                            input.value = '';
                            input.classList.add('shake');
                        });
                        setTimeout(() => {
                            inputs.forEach(input => input.classList.remove('shake'));
                        }, 500);
                        inputs[0].focus();
                    }
                } catch (error) {
                    messageEl.className = 'message error';
                    messageEl.textContent = '✗ Xatolik yuz berdi. Qaytadan urinib ko\\'ring.';
                    console.error('Verification error:', error);
                }
            }
        }
    </script>
</body>
</html>
	`);
});

// API endpoint to verify OTP
app.post('/api/verify', (req, res) => {
	const { code } = req.body;

	if (!code) {
		return res.status(400).json({ success: false, message: 'Code is required' });
	}

	// Verify the OTP code - it's bound to a Telegram user
	const verification = otpService.verifyOTP(code);

	if (!verification.valid) {
		return res.status(401).json({ success: false, message: 'Invalid or expired code' });
	}

	// Delete the OTP after successful verification (single-use)
	otpService.deleteOTP(code);

	// Return the Telegram user data - this is who requested the code
	return res.json({
		success: true,
		user: {
			telegramUserId: verification.telegramUserId,
			telegramUsername: verification.telegramUsername,
			telegramFirstName: verification.telegramFirstName,
		},
	});
});

export function startWebServer() {
	app.listen(PORT, () => {
		console.log(`🌐 Web server running on http://localhost:${PORT}`);
	});
}
