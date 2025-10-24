# TODO: Fix Chat Message Duplication Issue

## Problem Summary
- When sending a new chat message, old messages are reloading and duplicating in the chat section.
- Example: Typing "hi" then "hello" results in both messages appearing multiple times.

## Root Cause
- In `Chat.jsx`, `handleSend` dispatches `addMessage` for new messages (adding to local state) and then `sendMessage` with the full `messages` array (including history + new messages).
- Backend `sendMessage` in `chatController.js` uses `$push: { $each: messages }`, appending the entire sent array to the database, causing exponential duplication.
- On `sendMessage.fulfilled`, the state is overwritten with the duplicated array from the database.

## Solution Plan
1. **Modify Frontend (`Chat.jsx`)**: Change `handleSend` to send only the new messages (`[userMsg, botMsg]`) instead of the full history.
2. **Verify Backend (`chatController.js`)**: Ensure it appends only the new messages (already does with `$push: { $each: messages }`).
3. **Test**: Send messages and verify no duplication occurs.

## Files to Edit
- `frontend/src/pages/Chat.jsx`: Update `handleSend` to send only new messages.
- No changes needed to backend or other files.

## Follow-up Steps
- Test the chat functionality by sending multiple messages.
- Ensure history loading works without duplication.
- If issues persist, check for other sources of duplication (e.g., in `fetchHistory`).
