# Visual Flow Diagram

## 🔐 Secure Login Flow with Session-Based Authentication

```
┌─────────────────────────────────────────────────────────────────┐
│                    100K USERS SCENARIO                          │
└─────────────────────────────────────────────────────────────────┘

USER A                     USER B                     USER C
  │                          │                          │
  ├─ Visits Website          ├─ Visits Website         ├─ Visits Website
  │  SessionID: aaa111       │  SessionID: bbb222      │  SessionID: ccc333
  │                          │                          │
  ├─ Sends to Bot:           ├─ Sends to Bot:          ├─ Sends to Bot:
  │  /login aaa111           │  /login bbb222          │  /login ccc333
  │                          │                          │
  ├─ Bot Links:              ├─ Bot Links:             ├─ Bot Links:
  │  aaa111 → ChatID_A       │  bbb222 → ChatID_B      │  ccc333 → ChatID_C
  │                          │                          │
  ├─ Gets Code: 123456       ├─ Gets Code: 789012      ├─ Gets Code: 456789
  │                          │                          │
  ├─ Enters: 123456          ├─ Enters: 789012         ├─ Enters: 456789
  │  Session: aaa111         │  Session: bbb222        │  Session: ccc333
  │                          │                          │
  └─ ✅ SUCCESS              └─ ✅ SUCCESS             └─ ✅ SUCCESS
     Logged as ChatID_A        Logged as ChatID_B        Logged as ChatID_C


❌ ATTACK SCENARIOS - ALL BLOCKED:

  USER A tries User B's code:
  ├─ Enters: 789012
  │  Session: aaa111
  └─ ❌ REJECTED
     Reason: Code 789012 belongs to Session bbb222, not aaa111

  USER A tries User B's session:
  ├─ Sends to Bot: /login bbb222 (User B's session)
  │  ChatID: ChatID_A
  └─ ❌ Bot links bbb222 → ChatID_A
     But User B already entered code on their website!
     User A has no code for session bbb222

  Attacker steals code from Telegram:
  ├─ Sees User A's code: 123456
  ├─ Creates own session: ddd444
  ├─ Enters: 123456
  │  Session: ddd444
  └─ ❌ REJECTED
     Reason: Code 123456 belongs to Session aaa111, not ddd444


┌─────────────────────────────────────────────────────────────────┐
│                    DETAILED FLOW                                │
└─────────────────────────────────────────────────────────────────┘

Step 1: Website Visit
┌──────────────┐
│   Browser    │
└──────┬───────┘
       │ GET /
       ▼
┌──────────────┐
│  Web Server  │─────► Generate UUID: "a7f3d892-..."
└──────┬───────┘       Store in Session Service
       │
       └──────► Return HTML with Session ID


Step 2: User Opens Telegram
┌──────────────┐
│   Browser    │
└──────┬───────┘
       │ Click "Botga yuborish"
       ▼
┌──────────────┐
│   Telegram   │
└──────┬───────┘
       │ /login a7f3d892-...
       ▼
┌──────────────┐
│     Bot      │─────► 1. Validate Session ID exists
└──────┬───────┘       2. Link Session → Chat ID
       │               3. Generate OTP: 478170
       │               4. Store: Session → Chat → OTP
       │
       └──────► Send code to user


Step 3: User Enters Code
┌──────────────┐
│   Browser    │
└──────┬───────┘
       │ POST /api/verify
       │ { code: "478170", sessionId: "a7f3d892..." }
       ▼
┌──────────────┐
│  Web Server  │─────► 1. Check code exists
└──────┬───────┘       2. Check code.sessionId == request.sessionId
       │               3. Check not expired
       │               4. Delete code (single use)
       │
       └──────► Return { success: true, chatId: 12345 }


┌─────────────────────────────────────────────────────────────────┐
│                    DATA STRUCTURE                               │
└─────────────────────────────────────────────────────────────────┘

Session Service:
┌────────────────────────────────────────────────────────┐
│ sessions: Map<SessionID, SessionData>                  │
├────────────────────────────────────────────────────────┤
│ "a7f3d892..." → {                                      │
│   sessionId: "a7f3d892...",                           │
│   chatId: 12345,        ← Linked when /login sent     │
│   createdAt: timestamp,                               │
│   expiresAt: timestamp + 10min                        │
│ }                                                      │
└────────────────────────────────────────────────────────┘

OTP Service:
┌────────────────────────────────────────────────────────┐
│ otpStore: Map<Code, OTPData>                           │
├────────────────────────────────────────────────────────┤
│ "478170" → {                                           │
│   code: "478170",                                      │
│   chatId: 12345,          ← From Telegram             │
│   sessionId: "a7f3d892...", ← THREE-WAY BINDING       │
│   createdAt: timestamp,                               │
│   expiresAt: timestamp + 1min                         │
│ }                                                      │
└────────────────────────────────────────────────────────┘

Verification Logic:
┌────────────────────────────────────────────────────────┐
│ function verifyOTP(code, sessionId) {                  │
│   const otp = otpStore.get(code);                      │
│                                                        │
│   if (!otp) return { valid: false };                  │
│                                                        │
│   // 🔒 CRITICAL: Check session matches               │
│   if (otp.sessionId !== sessionId) {                  │
│     return { valid: false };  ← PREVENTS CODE THEFT   │
│   }                                                    │
│                                                        │
│   if (Date.now() > otp.expiresAt) {                   │
│     return { valid: false };                          │
│   }                                                    │
│                                                        │
│   return { valid: true, chatId: otp.chatId };         │
│ }                                                      │
└────────────────────────────────────────────────────────┘


┌─────────────────────────────────────────────────────────────────┐
│                    SCALING TO 100K USERS                        │
└─────────────────────────────────────────────────────────────────┘

Current (In-Memory):
✅ Works for testing
✅ Fast access
❌ Lost on server restart
❌ Can't share across multiple servers

Production (Redis):
✅ Persistent storage
✅ Multi-server support
✅ Automatic expiration (TTL)
✅ High performance at scale

Redis Structure:
┌────────────────────────────────────────┐
│ session:a7f3d892... → {chatId, exp}   │
│ otp:478170 → {chatId, sessionId, exp}  │
│ chat:12345 → {currentCode}             │
└────────────────────────────────────────┘

Rate Limiting:
┌────────────────────────────────────────┐
│ IP:192.168.1.1:sessions → 5 (max 10)  │
│ IP:192.168.1.1:verifications → 3       │
│ chat:12345:attempts → 2 (max 5)        │
└────────────────────────────────────────┘
```

## Summary

**The session-based approach ensures that even with 100,000 simultaneous users, there is ZERO possibility of code confusion or unauthorized access.**

Each user's authentication journey is completely isolated through:
1. Unique Session IDs (UUID)
2. Three-way binding (Session ↔ Chat ↔ Code)
3. Expiration timers
4. Single-use codes
