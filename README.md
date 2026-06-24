*`                          As-salamu Alaikum                           `*
#  TypeScript - My Notes & Deep Dives

These are my personal notes from learning TypeScript seriously. I have tried to focus on the parts that actually trip people up, the subtle differences, the edge cases, and the "why does this even exist" moments. Sharing in case it helps someone else.

---

## Why TypeScript at all?

Honestly, once you've spent 10 minutes debugging a typo in a plain JavaScript project (`height` vs `heigth`, anyone?), the answer becomes obvious.

TypeScript doesn't just catch bugs, it changes how you *think* about your code. You stop guessing what a function returns and start knowing.

Official starting point >>> **[TypeScript for the New Programmer](https://www.typescriptlang.org/docs/handbook/typescript-from-scratch.html)**

---

## 1. Union Types

Unions let you define a type that can only be *one of a specific set of values*. Think of how a `boolean` can only ever be `true` or `false`, unions work the same way, but you define the values yourself.

**Restricting to exact values:**

```typescript
type WindowStates = "open" | "closed" | "minimized";

let myWindow: WindowStates = "open";  // ✅
let broken: WindowStates = "broken";  // ❌ Type '"broken"' is not assignable
```

**Accepting multiple primitive types:**

```typescript
type ID = string | number;
```

---

## 2. Generics

Generics let you write a function or type *once* and reuse it across different data types, without losing type safety.

```typescript
function getFirstItem<T>(arr: T[]): T {
  return arr[0];
}

const firstNumber = getFirstItem([1, 2, 3]);       // TypeScript knows: number
const firstString = getFirstItem(["A", "B", "C"]); // TypeScript knows: string
```

The `<T>` is just a placeholder. TypeScript figures out what it actually is from what you pass in. No `any`, no guessing.

---

## 3. `interface` vs `type`

These two overlap a lot, but they're not the same.

**`interface`** is built for object shapes. The key feature: *declaration merging*. You can define the same interface twice and TypeScript merges them.

```typescript
interface User { name: string; }
interface User { age: number; }

const player: User = { name: "Mahabub", age: 23 }; // ✅ Both properties exist
```

**`type`** is more flexible; it works with primitives, unions, tuples, and intersections.
`But once defined, it's fixed. No merging.`

```typescript
type Status = "success" | "error" | "pending";
```

A rough rule: use `interface` for object shapes, `type` for everything else.

---

## 4. `extends` vs Intersection (`&`) - A Key Difference

When combining object types, these two look similar but fail in very different ways when there's a conflict.

**`extends` — fails loudly:**

```typescript
interface Animal { id: string; }

// interface Dog extends Animal {
//   id: number; // ❌ TypeScript immediately throws an error here;
                 // Can't be both string and number;
// }
```

**`&` — fails silently:**

```typescript
type Cat = { id: string };
type Toy = { id: number };

type ToyCat = Cat & Toy; 
// No error, but 'id' becomes (string & number) → `never`

const myToy: ToyCat = { id: "123" }; 
// ❌ Type 'string' is not assignable to 'never'
```

The `&` intersection doesn't warn you upfront, it just quietly makes the conflicting property unusable. For object shapes, `extends` is the safer choice.

---

## 5. The `never` Type - Exhaustive Checks

`never` means "this value cannot exist" or "this should never happen". It sounds abstract until you see it used for exhaustive checking in switch statements.

```typescript
type Status = "Todo" | "InProgress" | "Done" | "Archived";

function handleStatus(status: Status) {
  switch (status) {
    case "Todo":       return "Needs to start";
    case "InProgress": return "Working on it";
    case "Done":       return "Finished";

    default:
      const exhaustiveCheck: never = status;
      // ❌ If you forgot to handle "Archived", TypeScript flags it here
      return exhaustiveCheck;
  }
}
```

Some months later, you add a new value to `Status` and forget to update the switch; TypeScript catches it immediately. That's the whole point.
`Without this pattern, that bug would silently slip through.`

---

## 6. `any` vs `unknown`

Both mean "I don't know the type yet", but they behave very differently.

**`any`** turns off the type checker. You can do anything with it, and TypeScript won't stop you. It's an escape hatch that tends to swallow bugs whole.

**`unknown`** is the safer version. TypeScript won't let you use the value until you've narrowed it down with a type guard.

```typescript
// any - no complaints, but risky
let anyValue: any = "Hello";
anyValue.toUpperCase(); // Allowed even if anyValue weren't a string

// unknown - forces you to check first
let unknownValue: unknown = "Hello";
// unknownValue.toUpperCase(); // ❌ Not allowed

if (typeof unknownValue === "string") {
  console.log(unknownValue.toUpperCase()); // ✅ Now it's safe
}
```

If you're typing an API response or user input and genuinely don't know the shape, reach for `unknown` over `any`.

---

## 7. Utility Types

Built-in helpers for transforming existing types without rewriting them from scratch.

```typescript
interface Course {
  title: string;
  duration: string;
  isCompleted: boolean;
}

// Partial<T> — all properties become optional
const draft: Partial<Course> = { title: "Next.js Basics" };

// Readonly<T> — no property can be reassigned
const published: Readonly<Course> = {
  title: "TypeScript Mastery",
  duration: "10 hours",
  isCompleted: true,
};
// published.title = "Changed"; // ❌ Read-only

// Pick<T, Keys> — keep only specific properties
type CourseName = Pick<Course, "title" | "duration">;

// Omit<T, Keys> — drop specific properties
type CasualCourse = Omit<Course, "isCompleted">;
```

---

## 8. `keyof` Operator

`keyof` takes an object type and creates a union of its key names. It's especially useful for building type-safe dynamic accessor functions.

```typescript
interface Product {
  id: number;
  title: string;
  price: number;
}

type ProductKeys = keyof Product; // "id" | "title" | "price"

let key: ProductKeys = "price";    // ✅
let bad: ProductKeys = "quantity"; // ❌
```

Real use case: writing a `getProperty(obj, key)` function where TypeScript guarantees `key` actually exists on `obj`.

---

## 9. `as const` (Const Assertions)

By default, TypeScript widens object and array values to their general types (e.g., a string literal becomes just `string`). `as const` locks everything down to its exact literal type and makes the whole structure deeply read-only.

```typescript
// Normal: TypeScript infers endpoint as type string, mutable;

const normalConfig = { endpoint: "https://github.com" };
normalConfig.endpoint = "https://hacked.com";     // ✅ Allowed

// as const: inferred as the literal "https://api.com", immutable;

const strictConfig = { endpoint: "https://github.com" } as const;
// strictConfig.endpoint = "https://hacked.com";  // ❌ Read-only
```

Useful for config objects, route maps, and any data that shouldn't change at runtime.

---

## 10.  Tuples

A tuple is an array with a fixed length where the type at each position is defined. Not just "an array of strings",  *this exact structure in this exact order*.

```typescript
let userPair: [number, string];

userPair = [101, "Mahabub"]; // ✅
userPair = ["Mahabub", 101]; // ❌ Wrong order
```

React's `useState` actually returns a tuple: `[value, setValue]`. That's why destructuring it works so cleanly.

---

## 11. Mapped Types

Mapped types let you loop over the keys of an existing type and create a new type from them - similar to how `.map()` works on arrays, but for types.

```typescript
type Features = {
  darkmode: boolean;
  biometrics: boolean;
};

// Create a new type with the same keys, but all values are strings
type FeatureLabels = {
  [K in keyof Features]: string;
};

// Result:
// { darkmode: string; biometrics: string; }

const labels: FeatureLabels = {
  darkmode: "Enable Night Mode",
  biometrics: "Use Touch ID",
};
```

The built-in utilities like `Partial` and `Readonly` are actually implemented using mapped types under the hood. Understanding this makes the whole utility types system click.

---

*`These notes are in progress. I'll try to keep adding as I go deeper...`*
*`                               Thank you!                               `*