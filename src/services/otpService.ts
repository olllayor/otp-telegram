interface OTPData {
	code: string;
	telegramUserId: number;
	telegramUsername: string | undefined;
	telegramFirstName: string | undefined;
	createdAt: number;
	expiresAt: number;
	used: boolean;
}

class OTPService {
	private otpStore: Map<string, OTPData> = new Map();
	private userIdToCode: Map<number, string> = new Map();
	private readonly OTP_EXPIRY_TIME = 5 * 60 * 1000; // 5 minutes (production-grade)

	/**
	 * Generate a 6-digit OTP code
	 */
	generateCode(): string {
		return Math.floor(100000 + Math.random() * 900000).toString();
	}

	/**
	 * Create and store an OTP bound to a Telegram user
	 */
	createOTP(telegramUserId: number, telegramUsername?: string, telegramFirstName?: string): string {
		// Remove any existing OTP for this user
		const existingCode = this.userIdToCode.get(telegramUserId);
		if (existingCode) {
			this.otpStore.delete(existingCode);
		}

		const code = this.generateCode();
		const now = Date.now();
		const otpData: OTPData = {
			code,
			telegramUserId,
			telegramUsername,
			telegramFirstName,
			createdAt: now,
			expiresAt: now + this.OTP_EXPIRY_TIME,
			used: false,
		};

		this.otpStore.set(code, otpData);
		this.userIdToCode.set(telegramUserId, code);

		// Auto-cleanup after expiry
		setTimeout(() => {
			this.deleteOTP(code);
		}, this.OTP_EXPIRY_TIME);

		return code;
	}

	/**
	 * Verify an OTP code and return the Telegram user data
	 * This is the key security mechanism: the code is bound to a specific Telegram user
	 */
	verifyOTP(code: string): {
		valid: boolean;
		telegramUserId: number | undefined;
		telegramUsername: string | undefined;
		telegramFirstName: string | undefined;
	} {
		const otpData = this.otpStore.get(code);

		if (!otpData) {
			return {
				valid: false,
				telegramUserId: undefined,
				telegramUsername: undefined,
				telegramFirstName: undefined,
			};
		}

		// Check if already used (single-use)
		if (otpData.used) {
			return {
				valid: false,
				telegramUserId: undefined,
				telegramUsername: undefined,
				telegramFirstName: undefined,
			};
		}

		// Check expiration
		const now = Date.now();
		if (now > otpData.expiresAt) {
			this.deleteOTP(code);
			return {
				valid: false,
				telegramUserId: undefined,
				telegramUsername: undefined,
				telegramFirstName: undefined,
			};
		}

		// Mark as used (single-use token)
		otpData.used = true;

		return {
			valid: true,
			telegramUserId: otpData.telegramUserId,
			telegramUsername: otpData.telegramUsername,
			telegramFirstName: otpData.telegramFirstName,
		};
	}

	/**
	 * Delete an OTP code
	 */
	deleteOTP(code: string): void {
		const otpData = this.otpStore.get(code);
		if (otpData) {
			this.userIdToCode.delete(otpData.telegramUserId);
			this.otpStore.delete(code);
		}
	}

	/**
	 * Clean up expired OTPs
	 */
	cleanupExpired(): void {
		const now = Date.now();
		for (const [code, otpData] of this.otpStore.entries()) {
			if (now > otpData.expiresAt) {
				this.deleteOTP(code);
			}
		}
	}

	/**
	 * Get stats for monitoring
	 */
	getStats() {
		return {
			totalCodes: this.otpStore.size,
			activeUsers: this.userIdToCode.size,
		};
	}
}

export const otpService = new OTPService();
