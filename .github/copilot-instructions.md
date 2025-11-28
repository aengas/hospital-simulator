# GitHub Copilot Instructions

## TypeScript Rules
- NEVER use `any` type. Use `unknown` or proper types instead.
- Always enable strict TypeScript settings.
- Use explicit return types on all functions.
- Prefer type inference only for simple variable declarations.

## Code Structure (SOLID Principles)
- **Single Responsibility**: Each function/component does ONE thing.
- **Open/Closed**: Design for extension, not modification.
- **Liskov Substitution**: Subtypes must be substitutable.
- **Interface Segregation**: Small, focused interfaces.
- **Dependency Inversion**: Depend on abstractions, not concretions.

## Clean Code Principles
- Split code into multiple files and components.
- Keep functions small (max 10-15 lines).
- Use descriptive function and variable names instead of comments.
- NO comments - the code should be self-documenting.
- Extract magic numbers into named constants.
- Prefer pure functions without side effects.

## File Organization
- One component per file.
- Group related files in feature folders.
- Separate business logic from UI components.
- Use barrel exports (index.ts) for clean imports.

## Naming Conventions
- Functions: `verbNoun` (e.g., `calculateTotal`, `fetchPatientData`)
- Boolean variables: `isCondition`, `hasProperty`, `shouldAction`
- Components: `PascalCase` (e.g., `PatientCard`, `HospitalDashboard`)
- Constants: `UPPER_SNAKE_CASE`
- Private functions: prefix with underscore if needed

## Component Structure
```typescript
// Types first
type Props = { ... };

// Component with explicit return type
export function ComponentName({ prop }: Props): JSX.Element {
  // Hooks
  // Event handlers
  // Render helpers
  // Return JSX
}
```

## Example: BAD vs GOOD

### ❌ BAD:
```typescript
function handleData(data: any) {
  // Check if valid
  if (data && data.items) {
    // Process items
    return data.items.map((item: any) => item.value * 2);
  }
  return [];
}
```

### ✅ GOOD:
```typescript
type DataItem = {
  value: number;
};

type DataResponse = {
  items: DataItem[];
};

function isValidResponse(data: unknown): data is DataResponse {
  return (
    typeof data === 'object' &&
    data !== null &&
    'items' in data &&
    Array.isArray((data as DataResponse).items)
  );
}

function doubleValue(item: DataItem): number {
  return item.value * 2;
}

function processDataItems(data: unknown): number[] {
  if (!isValidResponse(data)) {
    return [];
  }
  
  return data.items.map(doubleValue);
}
```

## React Specific
- Use functional components only.
- Extract custom hooks for reusable logic.
- Separate presentational and container components.
- Keep components under 100 lines (ideally under 50).

## Error Handling
- Always handle errors explicitly.
- Use Result types or explicit error returns.
- Never silently catch and ignore errors.

## Testing Mindset
- Write code that is easy to test.
- Minimize dependencies between modules.
- Prefer dependency injection over direct imports.