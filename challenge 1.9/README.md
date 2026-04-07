# Vibe vs. Pair Challenge

This challenge involves building the same Task Manager application twice to compare two distinct AI-assisted development workflows: **Vibe Coding** (using generative UI/app tools) and **AI Pair Programming** (using editor-integrated assistants). By the end, you'll have a clear understanding of the strengths and weaknesses of each approach.

## The App You Are Building

You will be building a standalone Task Manager. You must strictly follow the requirements outlined in the [app-spec.md](./app-spec.md) file for both versions.

## Your Folders

- `/vibe-version`: Use this folder for the version built using a "vibe" tool (e.g., Lovable, v0, Google AI Studio Build).
- `/pair-version`: Use this folder for the version built using an AI pair programming assistant (e.g., GitHub Copilot, Cursor).

## Live Deployments

- Vibe version: https://v0-task-manager-app-seven-fawn.vercel.app/

- Pair version: http://localhost:5173/
## Comparison Table

Fill out the following table after completing both versions:

| Dimension | Vibe Version | Pair Version |
| :--- | :--- | :--- |
| **Speed** | Generated full app in ~10 minutes with a single prompt | Took ~50 minutes building step-by-step with Copilot | Vibe faster |
| **Control** | Limited control — tool decided structure and logic automatically | Full control over components, state, and logic decisions | Pair better |
| **Code Quality** | Larger components (~150–200 lines), some unnecessary abstraction | Clean modular components (~40–70 lines each) | Pair better |
| **Explainability** | Hard to understand some generated logic (custom hooks, abstractions) | Easy to explain every function since I wrote it | Pair better |
| **Editability** | Hard to modify — logic spread across multiple files | Easy to update — clear structure and simple state logic | Pair better |

## When I Would Use Each Tool
Vibe Tool:
I would use the vibe tool when I want to quickly generate a working application or prototype without worrying too much about structure. It is useful for getting ideas implemented fast and understanding the overall flow.

Pair Tool:
I would use the pair tool when I want better control over the code, proper structure, and deeper understanding. It helps in debugging, learning concepts, and writing cleaner, production-ready code.


## Tools Used

- **Vibe tool used:** Used to quickly generate the initial version of the task manager app and understand the basic functionality.
- **Pair tool used:** Used to manually build and refine the app in VS Code, fix errors, and improve code structure and logic.

## How to Submit

1. **PR Link:** [https://github.com/diya25r/challenge-4]
2. **Video Link:** [Insert your Loom or recorded demo link here]
