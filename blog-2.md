# blog-2.md

# How Generics Help Build Reusable and Strictly Typed Code in TypeScript

## Introduction

Generics are one of the most powerful features in TypeScript. They allow
developers to create reusable functions, classes, and components while
maintaining strong type safety.

Without generics, developers often need to write separate functions for
different data types. Generics solve this problem by allowing code to work with
multiple types dynamically.

---

## Problem Without Generics

Example:

```ts
function getString(value: string): string {
  return value;
}

function getNumber(value: number): number {
  return value;
}
```

This approach creates duplicate code.

---

## Using Generics

Generics allow us to write one reusable function.

Example:

```ts
function identity<T>(value: T): T {
  return value;
}
```

Now the function works with any type.

Example usage:

```ts
identity<string>("Hello");
identity<number>(42);
identity<boolean>(true);
```

---

## Benefits of Generics

### 1. Reusability

One function can work with multiple data types.

### 2. Type Safety

TypeScript still checks types strictly.

Example:

```ts
function identity<T>(value: T): T {
  return value;
}

const result = identity<string>("TypeScript");
```

Here, `result` is automatically typed as `string`.

---

## Generics with Arrays

Example:

```ts
function getFirstElement<T>(arr: T[]): T {
  return arr[0];
}
```

Usage:

```ts
getFirstElement<number>([1, 2, 3]);
getFirstElement<string>(["A", "B", "C"]);
```

---

## Generics with Interfaces

Example:

```ts
interface ApiResponse<T> {
  success: boolean;
  data: T;
}
```

Usage:

```ts
const userResponse: ApiResponse<string> = {
  success: true,
  data: "John Doe",
};
```

---

## Real-World Importance

Generics are heavily used in:

- React components
- API handling
- Utility functions
- Data structures
- Libraries and frameworks

They help developers write scalable and maintainable applications.

---

## Conclusion

Generics make TypeScript code reusable, flexible, and strongly typed at the same
time. Instead of writing duplicate code for every data type, developers can
write one reusable solution.

In large-scale applications, generics improve maintainability and reduce errors,
making them an essential feature of modern TypeScript development.
