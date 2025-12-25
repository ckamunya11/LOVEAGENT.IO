# Contributing to LOVEAGENT.IO

Thank you for your interest in contributing to LOVEAGENT.IO!

## Getting Started

1. Fork the repository
2. Clone your fork: `git clone https://github.com/your-username/LOVEAGENT.IO.git`
3. Install dependencies: `npm install`
4. Create a branch: `git checkout -b feature/your-feature-name`

## Development Workflow

### Running the Project

```bash
# Install dependencies
npm install

# Run all services in development mode
npm run dev

# Run specific service
cd apps/lovecube-agent
npm run dev
```

### Building

```bash
# Build all services
npm run build

# Build specific service
cd apps/lovecube-world
npm run build
```

### Testing

```bash
# Run all tests
npm test

# Run tests for specific service
cd apps/lovecube-npc
npm test
```

## Project Structure

```
LOVEAGENT.IO/
├── apps/              # All applications and services
├── docs/              # Documentation
├── cloud/             # Cloud infrastructure configs
├── infra/             # Infrastructure code
└── website/           # Marketing website
```

## Code Style

- Use TypeScript for all new code
- Follow the existing code style
- Run `npm run lint` before committing
- Run `npm run format` to auto-format code

## Commit Messages

Use conventional commits:
- `feat:` New features
- `fix:` Bug fixes
- `docs:` Documentation changes
- `refactor:` Code refactoring
- `test:` Test additions/changes
- `chore:` Maintenance tasks

## Pull Requests

1. Update documentation for any changed functionality
2. Add tests for new features
3. Ensure all tests pass
4. Request review from maintainers

## Questions?

Open an issue or reach out to the maintainers.
