# Chunk 4 — ES6+ & Array Methods

## Spread vs Rest
- **Spread** — expand: `[...arr]`, `{ ...obj }`
- **Rest** — collect: `function sum(...nums)`

## Array methods
| Method | Returns | Use |
|--------|---------|-----|
| `map` | new array | transform each item |
| `filter` | new array | select subset |
| `reduce` | single value | sum, group, accumulate |
| `find` | one item | first match |

## Destructuring
```js
const [a, b] = [1, 2];
const { name, age } = user;
```

## ?? vs ||
- `??` — sirf null/undefined pe default
- `||` — sab falsy pe default (0, "" bhi)

## Challenge
`ArrayMethodsDemo` mein `reduce` se products ka total price nikalo aur dikhao.
