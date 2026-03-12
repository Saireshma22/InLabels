# SHA-256 Hash

(Generate SHA-256 hash of your GitHub username here)

Example:
b3f3d0d4e5a8e8c6d2a0e8f1a9e1d2c4c3e9b1f0d9c7e8f1a2b3c4d5e6f7g8h

---

# Notes App – Frontend Internship Assignment

## Live Demo

Deployed App:
https://your-vercel-link.vercel.app

GitHub Repository:
https://github.com/USERNAME/notes-app

---

## Overview

This project is a Notes Management web application built using **Svelte**, **TypeScript**, and **TailwindCSS**. The application allows users to create, view, search, and delete notes while interacting with a REST API built using MockAPI.

The goal of this project was to demonstrate frontend development skills including component-based design, API integration, responsive UI design, and clean code organization.

---

## Features Implemented

* View notes from API
* Create new notes
* Delete notes
* Search notes by title
* Dark mode toggle
* Responsive layout
* API integration using Fetch API
* Component-based architecture

---

## Additional Feature

I implemented a **search functionality** that allows users to filter notes by title in real time. This improves usability when the number of notes grows and helps users quickly find the information they need.

---

## Tech Stack

* Svelte
* TypeScript
* TailwindCSS
* Fetch API
* MockAPI

---

## Project Structure

src

* components
* api
* App.svelte
* main.ts

---

## How to Run the Project

1. Clone the repository

git clone https://github.com/USERNAME/notes-app.git

2. Navigate to the project folder

cd notes-app

3. Install dependencies

npm install

4. Start development server

npm run dev

5. Open in browser

http://localhost:5173

---

## Deployment

The project is deployed using Vercel.

Steps:

1. Push project to GitHub
2. Import repository into Vercel
3. Deploy project
4. Vercel automatically builds and hosts the application

---

## Approach

My approach to this assignment was to first design a simple but scalable structure. I focused on building core functionality such as fetching notes from the API and implementing CRUD operations. After ensuring the API integration worked correctly, I added UI features like search and dark mode to improve usability.

I also ensured the codebase remained organized by separating API logic and UI components.

---

## Trade-offs and Assumptions

Due to time constraints, some advanced features like offline synchronization and undo delete functionality were not fully implemented. However, the current architecture allows these features to be added easily in the future.

---

## Additional Dependencies

The project mainly relies on Svelte and TailwindCSS for UI development. No heavy additional libraries were added to keep the project lightweight and maintainable.

---

## Future Improvements

If I had more time, I would add:

* Pagination or infinite scroll
* Offline synchronization
* Undo delete functionality
* Improved animations and UI transitions
* Keyboard shortcuts for faster workflows
