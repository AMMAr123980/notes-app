import React, { useCallback, useEffect, useState } from 'react';
import { FiFileText, FiFolder, FiTrendingUp, FiPlus, FiFilter, FiArrowDownCircle } from 'react-icons/fi';
import DashboardLayout from '../layouts/DashboardLayout.jsx';
import StatCard from '../components/StatCard.jsx';
import NoteCard from '../components/NoteCard.jsx';
import NoteModal from '../components/NoteModal.jsx';
import ConfirmModal from '../components/ConfirmModal.jsx';
import FloatingAddButton from '../components/FloatingAddButton.jsx';
import Pagination from '../components/Pagination.jsx';
import Loader from '../components/Loader.jsx';
import EmptyState from '../components/EmptyState.jsx';
import { useAuth } from '../hooks/useAuth';
import { useToast } from '../context/ToastContext.jsx';
import { useDebounce } from '../hooks/useDebounce';
import { noteService } from '../services/noteService';

const PAGE_SIZE = 9;

export default function Dashboard() {
  const { user } = useAuth();
  const toast = useToast();

  const [search, setSearch] = useState('');
  const debouncedSearch = useDebounce(search, 350);

  const [category, setCategory] = useState('all');
  const [sort, setSort] = useState('newest');
  const [page, setPage] = useState(1);

  const [notes, setNotes] = useState([]);
  const [categories, setCategories] = useState([]);
  const [total, setTotal] = useState(0);
  const [totalPages, setTotalPages] = useState(1);
  const [isLoading, setIsLoading] = useState(true);

  const [recentNotes, setRecentNotes] = useState([]);

  const [modalOpen, setModalOpen] = useState(false);
  const [editingNote, setEditingNote] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const [noteToDelete, setNoteToDelete] = useState(null);
  const [isDeleting, setIsDeleting] = useState(false);

  const fetchNotes = useCallback(async () => {
    setIsLoading(true);
    try {
      const data = await noteService.getNotes({
        search: debouncedSearch,
        category,
        sort,
        page,
        limit: PAGE_SIZE,
      });
      setNotes(data.notes);
      setTotal(data.total);
      setTotalPages(data.totalPages);
      setCategories(data.categories || []);
    } catch (error) {
      toast.error(error.friendlyMessage || 'Could not load your notes');
    } finally {
      setIsLoading(false);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [debouncedSearch, category, sort, page]);

  const fetchRecentNotes = useCallback(async () => {
    try {
      const data = await noteService.getNotes({ sort: 'updated', page: 1, limit: 4 });
      setRecentNotes(data.notes);
    } catch (error) {
      /* silent — recent strip is a non-critical enhancement */
    }
  }, []);

  useEffect(() => {
    fetchNotes();
  }, [fetchNotes]);

  useEffect(() => {
    fetchRecentNotes();
  }, [fetchRecentNotes]);

  // Reset to page 1 whenever the filters change
  useEffect(() => {
    setPage(1);
  }, [debouncedSearch, category, sort]);

  const refreshAll = () => {
    fetchNotes();
    fetchRecentNotes();
  };

  const openAddModal = () => {
    setEditingNote(null);
    setModalOpen(true);
  };

  const openEditModal = (note) => {
    setEditingNote(note);
    setModalOpen(true);
  };

  const handleSubmitNote = async (form) => {
    setIsSubmitting(true);
    try {
      if (editingNote) {
        await noteService.updateNote(editingNote._id, form);
        toast.success('Note updated');
      } else {
        await noteService.createNote(form);
        toast.success('Note created');
      }
      setModalOpen(false);
      refreshAll();
    } catch (error) {
      toast.error(error.friendlyMessage || 'Something went wrong saving your note');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleConfirmDelete = async () => {
    if (!noteToDelete) return;
    setIsDeleting(true);
    try {
      await noteService.deleteNote(noteToDelete._id);
      toast.success('Note deleted');
      setNoteToDelete(null);
      refreshAll();
    } catch (error) {
      toast.error(error.friendlyMessage || 'Could not delete this note');
    } finally {
      setIsDeleting(false);
    }
  };

  const firstName = user?.name ? user.name.split(' ')[0] : 'there';
  const lastUpdatedLabel = recentNotes[0]
    ? new Date(recentNotes[0].updatedAt).toLocaleDateString(undefined, { month: 'short', day: 'numeric' })
    : '—';

  return (
    <DashboardLayout search={search} onSearchChange={setSearch}>
      {/* Welcome header */}
      <div className="mb-6 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-2xl font-extrabold text-slate-800 dark:text-slate-100">Welcome back, {firstName} 👋</h1>
          <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">Here's what's happening with your notes.</p>
        </div>
        <button onClick={openAddModal} className="btn-primary hidden sm:inline-flex">
          <FiPlus size={17} /> Add Note
        </button>
      </div>

      {/* Stat cards */}
      <div className="mb-8 grid grid-cols-1 gap-4 sm:grid-cols-3">
        <StatCard icon={<FiFileText size={20} />} label="Total Notes" value={total} accent="primary" />
        <StatCard icon={<FiFolder size={20} />} label="Categories" value={categories.length} accent="accent" />
        <StatCard icon={<FiTrendingUp size={20} />} label="Last Updated" value={lastUpdatedLabel} accent="emerald" />
      </div>

      {/* Recent notes strip */}
      {recentNotes.length > 0 && (
        <div className="mb-8">
          <h2 className="mb-3 text-sm font-bold uppercase tracking-wide text-slate-400">Recent Notes</h2>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {recentNotes.map((note) => (
              <NoteCard key={note._id} note={note} onEdit={openEditModal} onDelete={setNoteToDelete} />
            ))}
          </div>
        </div>
      )}

      {/* Toolbar: filter + sort */}
      <div className="mb-4 flex flex-wrap items-center gap-3">
        <h2 className="mr-auto text-sm font-bold uppercase tracking-wide text-slate-400">All Notes</h2>

        <div className="flex items-center gap-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 px-3 py-2">
          <FiFilter size={14} className="text-slate-400" />
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="bg-transparent text-sm text-slate-600 dark:text-slate-300 focus:outline-none"
          >
            <option value="all">All categories</option>
            {categories.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
        </div>

        <div className="flex items-center gap-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 px-3 py-2">
          <FiArrowDownCircle size={14} className="text-slate-400" />
          <select
            value={sort}
            onChange={(e) => setSort(e.target.value)}
            className="bg-transparent text-sm text-slate-600 dark:text-slate-300 focus:outline-none"
          >
            <option value="newest">Newest first</option>
            <option value="oldest">Oldest first</option>
            <option value="updated">Recently updated</option>
            <option value="title-asc">Title A–Z</option>
            <option value="title-desc">Title Z–A</option>
          </select>
        </div>
      </div>

      {/* Notes grid */}
      {isLoading ? (
        <Loader label="Loading your notes…" />
      ) : notes.length === 0 ? (
        <EmptyState
          title={debouncedSearch || category !== 'all' ? 'No matching notes' : 'No notes yet'}
          message={
            debouncedSearch || category !== 'all'
              ? 'Try a different search term or category filter.'
              : 'Create your first note to get started.'
          }
          actionLabel={!debouncedSearch && category === 'all' ? 'Add your first note' : undefined}
          onAction={openAddModal}
        />
      ) : (
        <>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {notes.map((note) => (
              <NoteCard key={note._id} note={note} onEdit={openEditModal} onDelete={setNoteToDelete} />
            ))}
          </div>
          <Pagination page={page} totalPages={totalPages} onPageChange={setPage} />
        </>
      )}

      <FloatingAddButton onClick={openAddModal} />

      <NoteModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        onSubmit={handleSubmitNote}
        initialNote={editingNote}
        isSubmitting={isSubmitting}
      />

      <ConfirmModal
        isOpen={Boolean(noteToDelete)}
        title="Delete this note?"
        message={`"${noteToDelete?.title}" will be permanently removed. This can't be undone.`}
        onConfirm={handleConfirmDelete}
        onCancel={() => setNoteToDelete(null)}
        isLoading={isDeleting}
      />
    </DashboardLayout>
  );
}
