# Finals_Q2

Frontend repository for the React Todo Management System.

## Setup

```bash
npm install
npm run dev
```

The app expects the backend from `Finals_Q1` to be running on `http://localhost:5000`.

## Architecture Summary

- `react-router-dom` provides `/` and `/about` routes.
- `TodoContext` centralizes CRUD logic against the backend API.
- `useTodos` exposes the todo collection and actions through a custom hook.
- Reusable components include `TodoList`, `TodoItem`, `AddTodoForm`, and `EditTodoModal`.
- `ThemeContext` applies shared theme changes across the full interface.

## Technical Debt Fixed

1. Delete logic filters by `todo.id !== id`.
2. Update logic uses `map` to replace a matching item immutably.
3. List rendering uses `todo.id` as the React key instead of the array index.

## Bonus Implemented

- Max 5 active tasks.
- FIFO completion order.
- Completed tasks auto-delete after 15 seconds.
