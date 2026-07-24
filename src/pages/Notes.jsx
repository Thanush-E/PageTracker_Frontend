import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Save, Trash2, Pencil, CheckCircle, AlertCircle, FileText, X } from "lucide-react";
import MainLayout from "../layouts/MainLayout";
import TopBar from "../components/TopBar";
import api from "../services/api";

function Toast({ message, type }) {
  return (
    <motion.div
      className={`toast toast-${type}`}
      initial={{ opacity: 0, y: -8 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -8 }}
    >
      {type === "success" ? <CheckCircle size={15} /> : <AlertCircle size={15} />}
      {message}
    </motion.div>
  );
}

export default function Notes() {
  const [notes, setNotes] = useState([]);
  const [noteText, setNoteText] = useState("");
  const [editingNote, setEditingNote] = useState(null); // { id, note }
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [toast, setToast] = useState(null);

  const showToast = (message, type = "success") => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 3000);
  };

  const fetchNotes = async () => {
    try {
      setLoading(true);
      const { data } = await api.get("/notes");
      setNotes(data);
    } catch {
      showToast("Failed to load notes.", "error");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchNotes(); }, []);

  // Save new note (POST /notes)
  const saveNote = async () => {
    if (!noteText.trim()) return;
    try {
      setSaving(true);
      await api.post("/notes", { pageId: 1, note: noteText });
      setNoteText("");
      showToast("Note saved!");
      fetchNotes();
    } catch {
      showToast("Failed to save note.", "error");
    } finally {
      setSaving(false);
    }
  };

  // Edit = delete old + save new (backend has no PUT endpoint)
  const saveEdit = async () => {
    if (!noteText.trim() || !editingNote) return;
    try {
      setSaving(true);
      await api.delete(`/notes/${editingNote.id}`);
      await api.post("/notes", { pageId: 1, note: noteText });
      setNoteText("");
      setEditingNote(null);
      showToast("Note updated!");
      fetchNotes();
    } catch {
      showToast("Failed to update note.", "error");
    } finally {
      setSaving(false);
    }
  };

  const startEdit = (n) => {
    setEditingNote(n);
    setNoteText(n.note);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const cancelEdit = () => {
    setEditingNote(null);
    setNoteText("");
  };

  const deleteNote = async (id) => {
    try {
      await api.delete(`/notes/${id}`);
      setNotes((prev) => prev.filter((n) => n.id !== id));
      showToast("Note deleted.");
    } catch {
      showToast("Failed to delete note.", "error");
    }
  };

  const isEditing = !!editingNote;

  return (
    <MainLayout>
      <TopBar subtitle="Capture your learning insights" />
      <div className="page-body">
        <motion.div className="page-header" initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }}>
          <h1>Notes</h1>
          <p>Your personal learning notebook</p>
        </motion.div>

        <AnimatePresence>{toast && <Toast {...toast} />}</AnimatePresence>

        {/* Editor */}
        <motion.div
          className="notes-editor"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          style={{ borderColor: isEditing ? "rgba(139,92,246,0.4)" : undefined }}
        >
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 14 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
              <FileText size={16} color="#8b5cf6" />
              <span style={{ fontWeight: 600, fontSize: 14 }}>
                {isEditing ? "✏️ Editing Note" : "New Note"}
              </span>
            </div>
            {isEditing && (
              <button
                className="btn btn-ghost"
                onClick={cancelEdit}
                style={{ fontSize: 12, padding: "5px 10px", display: "flex", alignItems: "center", gap: 4 }}
              >
                <X size={13} /> Cancel Edit
              </button>
            )}
          </div>

          <textarea
            className="notes-textarea"
            rows={5}
            placeholder="Write your learning note here..."
            value={noteText}
            onChange={(e) => setNoteText(e.target.value)}
            onKeyDown={(e) => {
              if (e.ctrlKey && e.key === "Enter") isEditing ? saveEdit() : saveNote();
            }}
          />
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
            <span style={{ fontSize: 11, color: "var(--text-dim)" }}>Ctrl+Enter to save</span>
            <motion.button
              className="btn btn-primary"
              onClick={isEditing ? saveEdit : saveNote}
              disabled={saving || !noteText.trim()}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              <Save size={15} />
              {saving ? "Saving..." : isEditing ? "Update Note" : "Save Note"}
            </motion.button>
          </div>
        </motion.div>

        {/* Notes List Header */}
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 16 }}>
          <span style={{ fontWeight: 600, fontSize: 14 }}>Saved Notes</span>
          <span className="badge badge-purple">{notes.length} notes</span>
        </div>

        {/* Notes List */}
        {loading ? (
          [1, 2, 3].map((i) => (
            <div key={i} className="skeleton" style={{ height: 72, borderRadius: 10, marginBottom: 10 }} />
          ))
        ) : notes.length === 0 ? (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="empty-state">
            <div className="empty-state-icon">📝</div>
            <p>No notes yet. Start writing above!</p>
          </motion.div>
        ) : (
          <AnimatePresence>
            {notes.map((n, i) => (
              <motion.div
                key={n.id}
                className="note-item"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ delay: i * 0.04 }}
                style={{
                  borderColor: editingNote?.id === n.id ? "rgba(139,92,246,0.5)" : undefined,
                  background: editingNote?.id === n.id ? "rgba(139,92,246,0.06)" : undefined,
                }}
              >
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: 12 }}>
                  <p style={{ margin: 0, fontSize: 14, lineHeight: 1.7, color: "var(--text)", flex: 1 }}>
                    {n.note}
                  </p>
                  <div style={{ display: "flex", gap: 6, flexShrink: 0 }}>
                    <motion.button
                      className="btn btn-ghost"
                      onClick={() => startEdit(n)}
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      style={{ padding: "6px 10px", color: "#a78bfa" }}
                      title="Edit"
                    >
                      <Pencil size={14} />
                    </motion.button>
                    <motion.button
                      className="btn btn-danger"
                      onClick={() => deleteNote(n.id)}
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      style={{ padding: "6px 10px" }}
                      title="Delete"
                    >
                      <Trash2 size={14} />
                    </motion.button>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        )}
      </div>
    </MainLayout>
  );
}
