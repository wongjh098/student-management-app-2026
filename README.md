# Student Management App

## Prerequisites & Required Versions
- Git: v2.56.1
- Node.js: v26.14.0
- npm: 11.21.3
- Target Browser: Google Chrome

## How to Run
1. Make sure Node.js (LTS) is installed.
2. Open the terminal in the project folder.
3. Run `npm install` to install dependencies.
4. Run `npm run dev` to start the app.
5. Open http://localhost:3000 in the browser.

## Setup Issues I Encountered
- Initially, the `git` command was not recognized in the VS Code terminal.
- I tried adding the PATH manually, but it still failed.
- I solved this by running `winget install --id Git.Git -e --source winget` in the terminal, completely restarting VS Code, and then `git --version` worked.
