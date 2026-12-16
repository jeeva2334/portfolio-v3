import { createContext, useContext, useEffect, useState } from 'react';
import { ref, get } from 'firebase/database';
import { db } from '../lib/firebase';

const DataContext = createContext();

async function fetchNoteById(id) {
  const snapshot = await get(ref(db, `notes/${id}`));
  if (!snapshot.exists()) return null;
  const note = snapshot.val();
  return note.hidden === true ? null : { id, ...note };
}

export function DataProvider({ children }) {
  const [works, setWorks] = useState([]);
  const [projects, setProjects] = useState([]);
  const [notes, setNotes] = useState([]);
  const [heroImage, setHeroImage] = useState('');
  const [resumeUrl, setResumeUrl] = useState('');
  const [isLoading, setIsLoading] = useState(true);

  const fetchData = async () => {
    setIsLoading(true);
    try {
      const worksSnapshot = await get(ref(db, 'works'));
      const projectsSnapshot = await get(ref(db, 'project'));
      const notesSnapshot = await get(ref(db, 'noteSummaries'));
      const heroImageSnapshot = await get(ref(db, 'siteSettings/heroImage'));
      const resumeSnapshot = await get(ref(db, 'siteSettings/resumeUrl'));
      setHeroImage(typeof heroImageSnapshot.val() === 'string' ? heroImageSnapshot.val() : '');
      setResumeUrl(typeof resumeSnapshot.val() === 'string' ? resumeSnapshot.val() : '');
      
      if (worksSnapshot.exists()) {
        const data = worksSnapshot.val();
        const worksList = Object.keys(data).map(key => ({
          id: key,
          ...data[key]
        })).sort((a, b) => (b.created_at || 0) - (a.created_at || 0));
        setWorks(worksList);
      } else {
        setWorks([]);
      }

      if (projectsSnapshot.exists()) {
        const data = projectsSnapshot.val();
        const projectsList = Object.keys(data).map(key => ({
          id: key,
          ...data[key]
        })).sort((a, b) => (b.created_at || 0) - (a.created_at || 0));
        setProjects(projectsList);
      } else {
        setProjects([]);
      }

      if (notesSnapshot.exists()) {
        const data = notesSnapshot.val();
        const notesList = Object.keys(data).map(key => ({
          id: key,
          ...data[key]
        })).filter(note => note.hidden !== true).sort((a, b) => (b.created_at || 0) - (a.created_at || 0));
        setNotes(notesList);
      } else {
        setNotes([]);
      }
    } catch (err) {
      console.error('Error fetching data from Firebase RTDB:', err);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  return (
    <DataContext.Provider value={{ works, projects, notes, heroImage, resumeUrl, isLoading, getNote: fetchNoteById, refetch: fetchData }}>
      {children}
    </DataContext.Provider>
  );
}

export function useData() {
  return useContext(DataContext);
}
