# blog-1.md

# Why `any` is Dangerous and Why `unknown` is Safer in TypeScript

## Introduction

TypeScript is designed to make JavaScript safer by adding static typing. However, TypeScript also provides some flexible types for handling dynamic or unpredictable data. Two important types are `any` and `unknown`.

Although both can store any kind of value, they behave very differently. The `any` type removes type safety, while `unknown` keeps the program safer by forcing developers to verify data before using it.

---

## What is `any`?

The `any` type disables TypeScript's type checking.

Example:

```ts
let value: any = "Hello";

value = 42;
value = true;

value.toUpperCase();
```

In this example, TypeScript allows everything. Even if `value` becomes a number or boolean, TypeScript will not show an error.

This is why `any` is called a “type safety hole.” It creates a gap where errors can enter the application without warning.

---

## Problems with `any`

Using `any` can cause:

* Runtime errors
* Loss of IntelliSense support
* Hard-to-debug issues
* Less maintainable code

Example:

```ts
let data: any = 100;

console.log(data.toUpperCase());
```

This code compiles successfully, but at runtime it will crash because numbers do not have `toUpperCase()`.

---

## What is `unknown`?

The `unknown` type is a safer alternative to `any`.

It can store any value, but TypeScript does not allow unsafe operations unless the type is checked first.

Example:

```ts
let value: unknown = "TypeScript";

console.log(value.toUpperCase());
```

TypeScript will show an error because `unknown` must be narrowed before use.

---

## Type Narrowing

Type narrowing means checking the type of a variable before performing operations on it.

Example:

```ts
let value: unknown = "TypeScript";

if (typeof value === "string") {
  console.log(value.toUpperCase());
}
```

Now the code is safe because TypeScript knows that `value` is a string inside the `if` block.

---

## Why `unknown` is Better

`unknown` improves code safety because:

* It prevents unsafe operations
* It forces developers to validate data
* It reduces runtime errors
* It keeps TypeScript's type checking active

This is especially useful when handling:

* API responses
* User input
* External libraries
* Dynamic JSON data

---

## Conclusion

Although `any` is flexible, it removes the biggest advantage of TypeScript: type safety. The `unknown` type is a much safer choice because it requires proper type checking before using data.

In modern TypeScript projects, developers should avoid `any` whenever possible and prefer `unknown` for handling unpredictable values.

