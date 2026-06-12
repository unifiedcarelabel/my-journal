/**
 * App.jsx
 * Root component. Manages which screen is shown (login / signup / notes dashboard)
 * and holds the list of notes for the currently logged-in user.
 * On mount it reads sessionStorage to restore a previous session automatically.
 */

import { useState, useEffect } from 'react';
import { getSession, logOut, getNotes, addNote, updateNote, deleteNote } from './utils/storage';
import LoginScreen from './components/LoginScreen';
import SignupScreen from './components/SignupScreen';
import NoteEditor from './components/NoteEditor';
import NoteCard from './components/NoteCard';
import styles from './App.module.css';

export default function App() {
  const [screen, setScreen] = useState('login'); // 'login' | 'signup' | 'notes'
  const [user, setUser] = useState(null);
  const [notes, setNotes] = useState([]);

  // Restore session on page load
  useEffect(() => {
    const saved = getSession();
    if (saved) enterNotes(saved);
  }, []);

  function enterNotes(username) {
    setUser(username);
    setNotes(getNotes(username));
    setScreen('notes');
  }

  function handleLogOut() {
    logOut();
    setUser(null);
    setNotes([]);
    setScreen('login');
  }

  function handleAddNote(title, body) {
    const note = addNote(user, title, body);
    setNotes(prev => [note, ...prev]);
  }

  function handleUpdateNote(id, title, body) {
    updateNote(user, id, title, body);
    setNotes(getNotes(user));
  }

  function handleDeleteNote(id) {
    deleteNote(user, id);
    setNotes(prev => prev.filter(n => n.id !== id));
  }

  if (screen === 'signup') {
    return (
      <SignupScreen
        onSignedUp={() => setScreen('login')}
        onGoToLogin={() => setScreen('login')}
      />
    );
  }

  if (screen === 'login') {
    return (
      <LoginScreen
        onLoggedIn={enterNotes}
        onGoToSignup={() => setScreen('signup')}
      />
    );
  }

  return (
    <div className={styles.dashboard}>
      <header className={styles.topbar}>
        <span className={styles.brand}>Journal</span>
        <div className={styles.userRow}>
          <span className={styles.username}>@{user}</span>
          <button className={styles.logoutBtn} onClick={handleLogOut}>Log out</button>
        </div>
      </header>

      <main className={styles.main}>
        <NoteEditor onSave={handleAddNote} />

        {notes.length === 0 ? (
          <p className={styles.empty}>No notes yet. Write your first one above!</p>
        ) : (
          <div className={styles.noteList}>
            {notes.map(note => (
              <NoteCard
                key={note.id}
                note={note}
                onUpdate={handleUpdateNote}
                onDelete={handleDeleteNote}
              />
            ))}
          </div>
        )}
      </main>
    </div>
  );
}
