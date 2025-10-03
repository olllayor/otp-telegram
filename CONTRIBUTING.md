# Contributing to Telegram OTP Authentication System

Thank you for your interest in contributing to the Telegram OTP Authentication System! We welcome contributions from everyone.

## 📋 Table of Contents

- [Code of Conduct](#code-of-conduct)
- [Getting Started](#getting-started)
- [Development Setup](#development-setup)
- [How to Contribute](#how-to-contribute)
- [Development Guidelines](#development-guidelines)
- [Testing](#testing)
- [Submitting Changes](#submitting-changes)

## 🤝 Code of Conduct

This project follows a code of conduct to ensure a welcoming environment for all contributors. By participating, you agree to:

- Be respectful and inclusive
- Focus on constructive feedback
- Accept responsibility for mistakes
- Show empathy towards other contributors
- Help create a positive community

## 🚀 Getting Started

### Prerequisites

- Node.js 18.0.0 or higher
- pnpm (recommended) or npm
- A Telegram account for testing

### Development Setup

1. **Fork and clone the repository**
   ```bash
   git clone https://github.com/yourusername/telegram-otp-auth.git
   cd telegram-otp-auth
   ```

2. **Install dependencies**
   ```bash
   pnpm install
   ```

3. **Set up environment**
   ```bash
   cp .env.example .env
   # Edit .env with your test bot credentials
   ```

4. **Create a test bot**
   - Message [@BotFather](https://t.me/BotFather) on Telegram
   - Create a new bot for testing
   - Add the token to your `.env` file

5. **Start development server**
   ```bash
   pnpm start
   ```

## 💡 How to Contribute

### Types of Contributions

- 🐛 **Bug fixes** - Fix existing issues
- ✨ **Features** - Add new functionality
- 📚 **Documentation** - Improve docs, add examples
- 🧪 **Tests** - Add or improve test coverage
- 🎨 **UI/UX** - Improve user interface
- 🔒 **Security** - Security improvements

### Finding Issues

- Check the [Issues](https://github.com/yourusername/telegram-otp-auth/issues) page
- Look for issues labeled `good first issue` or `help wanted`
- Comment on issues you'd like to work on

## 📝 Development Guidelines

### Code Style

- **TypeScript**: Strict mode enabled
- **Formatting**: Consistent indentation and spacing
- **Naming**: Use descriptive, camelCase variable names
- **Comments**: Add comments for complex logic
- **Error Handling**: Comprehensive error handling with meaningful messages

### Commit Messages

Use clear, descriptive commit messages:

```
feat: add paste functionality to OTP input fields
fix: resolve TypeScript compilation error in otpService
docs: update README with deployment instructions
```

### Branch Naming

- `feature/description-of-feature`
- `fix/description-of-fix`
- `docs/description-of-docs-change`

### Pull Request Process

1. **Create a branch** from `main`
2. **Make your changes** following the guidelines
3. **Test thoroughly** - ensure no regressions
4. **Update documentation** if needed
5. **Create a pull request** with a clear description
6. **Address review feedback**

## 🧪 Testing

### Manual Testing

1. **Start the server**: `pnpm start`
2. **Test user flow**:
   - Visit `http://localhost:3000`
   - Send `/login` to your test bot
   - Enter the received code
   - Verify authentication works

3. **Test edge cases**:
   - Expired codes
   - Invalid codes
   - Used codes
   - Multiple users simultaneously

### Security Testing

- Test with multiple browser sessions
- Verify codes can't be reused
- Check expiration behavior
- Test paste functionality

## 🔄 Submitting Changes

### Before Submitting

- ✅ Code compiles without errors
- ✅ All tests pass
- ✅ Documentation updated
- ✅ Commit messages are clear
- ✅ Branch is up to date with main

### Pull Request Template

```markdown
## Description
Brief description of the changes

## Type of Change
- [ ] Bug fix
- [ ] New feature
- [ ] Documentation update
- [ ] Security improvement

## Testing
- [ ] Manual testing completed
- [ ] Edge cases tested
- [ ] No regressions introduced

## Screenshots (if applicable)
Add screenshots of UI changes

## Additional Notes
Any additional context or considerations
```

## 📞 Getting Help

- 📧 **Issues**: [GitHub Issues](https://github.com/yourusername/telegram-otp-auth/issues)
- 💬 **Discussions**: [GitHub Discussions](https://github.com/yourusername/telegram-otp-auth/discussions)
- 📖 **Documentation**: Check the [README](README.md) and [docs/](docs/) folder

## 🎯 Recognition

Contributors will be recognized in:
- Repository contributors list
- Release notes
- Special mentions in documentation

Thank you for contributing to make this project better! 🚀