/**
 * NoteEditor.jsx
 * Inline form for creating a new note or editing an existing one.
 * Supports Ctrl+Enter (or Cmd+Enter on Mac) as a keyboard shortcut to save.
 * When `editingNote` prop is provided the form pre-fills with that note's data.
 */

import { useState, useEffect, useRef } from 'react';
import styles from './NoteEditor.module.css';

export default function NoteEditor({ onSave, onCancel, editingNote }) {
  const [title, setTitle] = useState(editingNote?.title ?? '');
  const [body, setBody] = useState(editingNote?.body ?? '');
  const bodyRef = useRef(null);

  useEffect(() => {
    if (!editingNote) bodyRef.current?.focus();
  }, [editingNote]);

  function handleKeyDown(e) {
    if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') {
      e.preventDefault();
      submit();
    }
  }

  function submit() {
    if (!body.trim()) return;
    onSave(title, body);
    if (!editingNote) {
      setTitle('');
      setBody('');
    }
  }

  return (
    <div className={styles.editor}>
      <input
        className={styles.titleInput}
        type="text"
        placeholder="Title (optional)"
        value={title}
        onChange={e => setTitle(e.target.value)}
        onKeyDown={handleKeyDown}
      />
      <textarea
        ref={bodyRef}
        className={styles.bodyInput}
        placeholder="Write something… (Ctrl+Enter to save)"
        value={body}
        onChange={e => setBody(e.target.value)}
        onKeyDown={handleKeyDown}
        rows={5}
      />
      <div className={styles.actions}>
        {onCancel && (
          <button className={styles.cancelBtn} onClick={onCancel} type="button">
            Cancel
          </button>
        )}
        <button
          className={styles.saveBtn}
          onClick={submit}
          disabled={!body.trim()}
          type="button"
        >
          {editingNote ? 'Update' : 'Save note'}
        </button>
      </div>
    </div>
  );
}
