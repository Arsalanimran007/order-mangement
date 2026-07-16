# Chunk 5 — DOM & Events

## Event flow
1. **Capturing** — window → target (top down)
2. **Target** — element pe click
3. **Bubbling** — target → window (bottom up) ← default listeners yahan

## stopPropagation vs preventDefault
- `stopPropagation()` — event parent tak na jaye
- `preventDefault()` — default action roko (link navigate, form submit)

## Event delegation
Parent pe ek listener, `event.target` se child identify — dynamic lists ke liye best.

## Challenge
Red box ke andar click karo — parent log dikhe. Green button pe `stopPropagation` try karo.
