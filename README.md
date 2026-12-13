# To-Do List Web App

A lightweight browser-based task manager built with HTML5, CSS3, and vanilla JavaScript.

## Features

- **Add Tasks**: Create new tasks via the input field and **Add** button or by pressing `Enter`.
- **Complete & Delete**: Click a task to toggle its completed state, or click `×` to remove it with a fade-out animation.
- **Inline Editing**: Double-click any task to edit it in place (`contenteditable`), saving automatically on `Enter` or blur.
- **Smooth Animations**: CSS `fade-in` and `fade-out` transitions when adding or deleting items.
- **Local Persistence**: Automatically saves and restores the task list using `localStorage`.

## Project Structure

- `index.html` — Task input bar and list container (`#list-container`)
- `style.css` — Layout, task states, and fade animations
- `script.js` — Task creation, inline editing, deletion, and `localStorage` persistence
- `images/` — UI icon assets

## Getting Started

Open `index.html` directly in your browser.
