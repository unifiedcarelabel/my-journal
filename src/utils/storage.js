/**
 * storage.js
 * All authentication and note persistence logic.
 * - Users are stored in localStorage keyed by "users" (map of username -> hashedPassword).
 * - Each user's notes live at "notes:<username>" in localStorage.
 * - The active session (logged-in username) is held in sessionStorage so it
 *   survives page refreshes but clears when the browser tab is closed.
 * - Passwords are hashed with SHA-256 via the Web Crypto API before storage.
 */

const USERS_KEY = 'jrnl_users';
const SESSION_KEY = 'jrnl_session';

// ── Crypto ──────────────────────────────────────────────────────────────────

export async function hashPassword(password) {
  const encoder = new TextEncoder();
  const data = encoder.encode(password);
  const hashBuffer = await window.crypto.subtle.digest('SHA-256', data);
  const hashArray = Array.from(new Uint8Array(hashBuffer));
  return hashArray.map(b => b.toString(16).padStart(2, '0')).join('');
}

// ── User management ─────────────────────────────────────────────────────────

function getUsers() {
  return JSON.parse(localStorage.getItem(USERS_KEY) || '{}');
}

function saveUsers(users) {
  localStorage.setItem(USERS_KEY, JSON.stringify(users));
}

export async function signUp(username, password) {
  if (!username || !password) return { error: 'Username and password are required.' };
  const users = getUsers();
  if (users[username]) return { error: 'Username already taken.' };
  users[username] = await hashPassword(password);
  saveUsers(users);
  return { ok: true };
}

export async function logIn(username, password) {
  if (!username || !password) return { error: 'Username and password are required.' };
  const users = getUsers();
  if (!users[username]) return { error: 'No account found for that username.' };
  const hash = await hashPassword(password);
  if (hash !== users[username]) return { error: 'Incorrect password.' };
  sessionStorage.setItem(SESSION_KEY, username);
  return { ok: true };
}

export function logOut() {
  sessionStorage.removeItem(SESSION_KEY);
}

export function getSession() {
  return sessionStorage.getItem(SESSION_KEY);
}

// ── Notes ───────────────────────────────────────────────────────────────────

function notesKey(username) {
  return `jrnl_notes_${username}`;
}

export function getNotes(username) {
  return JSON.parse(localStorage.getItem(notesKey(username)) || '[]');
}

function saveNotes(username, notes) {
  localStorage.setItem(notesKey(username), JSON.stringify(notes));
}

export function addNote(username, title, body) {
  const notes = getNotes(username);
  const note = {
    id: Date.now().toString(),
    title: title.trim(),
    body: body.trim(),
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  };
  saveNotes(username, [note, ...notes]);
  return note;
}

export function updateNote(username, id, title, body) {
  const notes = getNotes(username).map(n =>
    n.id === id ? { ...n, title: title.trim(), body: body.trim(), updatedAt: new Date().toISOString() } : n
  );
  saveNotes(username, notes);
}

export function deleteNote(username, id) {
  saveNotes(username, getNotes(username).filter(n => n.id !== id));
}
