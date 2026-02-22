import { useEffect, useState } from 'react'
import './App.css'
import NoteForm from './components/NotesForm'
import NotesList from './components/NotesList'
import type { Note } from './components/NoteCard'

function App() {
  const [notes, setNotes] = useState<Note[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(false);

  const updateNotes = () => {
    setIsLoading(true);
    fetch('http://localhost:7070/notes')
      .then(res => {
        setIsLoading(false);
        if (res.status !== 200) {
          alert(res.statusText);
        } else {
          return res.json();
        }
      })
      .then(data => setNotes(data))
      .catch(error => {
        alert(error);
        setIsLoading(false);
      });
  }

  useEffect(() => { updateNotes() }, []); // eslint-disable-line

  return (
    <>
      <h1 className="title">
        Notes
        <button 
          className={`btn ${isLoading && "loading"}`}
          disabled={isLoading} 
          onClick={e => { e.preventDefault(); updateNotes(); }}>
            {isLoading ? "🌀" : "🔄"}
          </button> 
      </h1>
      <NotesList notes={notes} updateNotes={updateNotes} />
      <NoteForm updateNotes={updateNotes} />
    </>
  )
}

export default App
