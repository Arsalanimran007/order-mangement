# Chunk 2 — Props & State

## Props kya hai?
Parent se child ko data bhejna — jaise function ke arguments.

```tsx
<TodoItem text="Buy milk" onDelete={handleDelete} />
//         ↑ prop      ↑ prop (function bhi prop ho sakti hai)
```

## State kya hai?
Component ka apna data jo change ho sakta hai — `useState`.

## Lifting State kya hai?
Jab 2 siblings ko same data chahiye — state **parent** mein rakho, props se neeche bhejo.

```
TodoApp (state yahan — todos array)
  ├── TodoInput (onAdd prop)
  └── TodoList
        └── TodoItem (text, onDelete props)
```

## Rule
- State jis component ko chahiye + uske bachon ko — wahan rakho
- Zyada upar mat uthao, zaroorat se neeche mat rakho

## Tumhara kaam
1. `/practice/02` pe jao — Todo app dekho
2. Code padho — state kahan hai, props kahan ja rahe hain
3. Challenge: har todo ke saath "Done ✓" button add karo (completed toggle)
