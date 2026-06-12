/**
 * NoteCard.jsx
 * Displays a single saved note with its title, body, and formatted timestamp.
 * Provides Edit and Delete action buttons; Edit toggles an inline NoteEditor
 * pre-filled with the current note contents.
 */

import { useState } from 'react';
import NoteEditor from './NoteEditor';
import styles from './NoteCard.module.css';

function formatDate(iso) {
  const d = new Date(iso);
  return d.toLocaleString(undefined, {
    month: 'short', day: 'numeric', year: 'numeric',
    hour: '2-digit', minute: '2-digit',
  });
}

export default function NoteCard({ note, onUpdate, onDelete }) {
  const [editing, setEditing] = useState(false);

  function handleSave(title, body) {
    onUpdate(note.id, title, body);
    setEditing(false);
  }

  if (editing) {
    return (
      <NoteEditor
        editingNote={note}
        onSave={handleSave}
        onCancel={() => setEditing(false)}
      />
    );
  }

  return (
    <article className={styles.card}>
      <header className={styles.header}>
        {note.title && <h2 className={styles.title}>{note.title}</h2>}
        <div className={styles.meta}>
          <time className={styles.time}>{formatDate(note.updatedAt)}</time>
          {note.updatedAt !== note.createdAt && (
            <span className={styles.edited}>edited</span>
          )}
        </div>
      </header>
      <p className={styles.body}>{note.body}</p>
      <footer className={styles.footer}>
        <button className={styles.editBtn} onClick={() => setEditing(true)}>Edit</button>
        <button className={styles.deleteBtn} onClick={() => onDelete(note.id)}>Delete</button>
      </footer>
    </article>
  );
}
