# Simple WhatsApp Bot

This is a simple, lightweight WhatsApp bot built using [Baileys](https://github.com/WhiskeySockets/Baileys). It serves as a starter template to help you understand how to build your own WhatsApp automation tools.

## Purpose

The main purpose of this bot is to demonstrate:
1.  **Connection:** How to connect to the WhatsApp Web API (generating and scanning a QR code).
2.  **Session Management:** How to save and restore login credentials so you don't have to scan the QR code every time.
3.  **Message Handling:** How to listen for incoming messages and reply to them.

## Features

Currently, the bot has the following basic commands:

*   **`!ping`**: The bot replies with "Pong!". Useful for checking if the bot is active and responding.
*   **`!echo <text>`**: The bot replies with "Echo: <text>". Useful for testing argument parsing and message sending.

## How to Run

1.  Navigate to the directory:
    ```bash
    cd simple-wa-bot
    ```
2.  Install dependencies (if you haven't already):
    ```bash
    npm install
    ```
3.  Start the bot:
    ```bash
    npm start
    ```
4.  Scan the QR code that appears in the terminal using your WhatsApp app (Linked Devices).

## Extending the Bot

You can add more commands in `index.js` inside the `messages.upsert` event listener. This is where you can build features like:
*   Downloading media.
*   Integrating with AI APIs (like OpenAI).
*   Managing groups.
*   Automating replies.
