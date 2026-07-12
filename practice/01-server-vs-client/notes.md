# Chunk 1 — Server vs Client

## Simple rule

| | Server | Client |
|---|--------|--------|
| File top | kuch nahi | `"use client"` |
| useState / onClick | NO | YES |
| async data fetch | YES | NO (usually) |

## Server = server pe chalta hai
- DB se data lao
- `"use client"` mat lagao

## Client = browser mein chalta hai  
- Button click
- `"use client"` lagao
- useState use karo

## Tumhara kaam

1. `ServerUser.tsx` padho — Server example
2. `ClientCounter.tsx` padho — Client example  
3. `/practice` pe dekho dono kaam karte hain
4. Challenge: `ClientCounter.tsx` mein "Decrease" button khud add karo
