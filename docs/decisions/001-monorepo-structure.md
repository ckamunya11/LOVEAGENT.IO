# ADR 001: Monorepo Structure

## Status
Accepted

## Context
We need to decide how to organize the LOVEAGENT.IO codebase, which consists of multiple applications and services that need to work together.

## Decision
We will use a monorepo structure with npm workspaces and Turbo for build orchestration.

## Rationale

### Advantages
1. **Code Sharing**: Easy to share code between services
2. **Atomic Changes**: Single PR can update multiple services
3. **Consistent Tooling**: Shared configurations and dependencies
4. **Simplified Development**: Single repository to clone and manage
5. **Build Optimization**: Turbo caching and parallel builds

### Structure
```
LOVEAGENT.IO/
├── apps/              # Individual applications
├── packages/          # Shared packages/libraries
├── cloud/             # Infrastructure configs
└── docs/              # Documentation
```

## Alternatives Considered

### Multi-repo (Polyrepo)
- **Pros**: Independent versioning, clearer boundaries
- **Cons**: Code duplication, harder to coordinate changes
- **Verdict**: Rejected - Too much overhead for coordinated development

### Lerna Monorepo
- **Pros**: Popular, well-established
- **Cons**: Slower than Turbo, more complex
- **Verdict**: Rejected - Turbo provides better performance

## Consequences

### Positive
- Faster development workflow
- Better code reuse
- Easier refactoring across services
- Simplified CI/CD

### Negative
- Larger repository size
- Need clear ownership boundaries
- Potential for tight coupling
- Build times grow with repository size

### Mitigation
- Use Turbo for incremental builds
- Clear module boundaries
- Code ownership via CODEOWNERS
- Regular dependency audits

## Implementation
- npm workspaces for package management
- Turbo for build orchestration
- Shared TypeScript configuration
- Shared ESLint and Prettier configs
