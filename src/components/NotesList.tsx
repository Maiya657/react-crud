import type { Note } from "./NoteCard";
import NoteCard from "./NoteCard";

type Props = {
  notes: Note[],
  updateNotes: () => void,
}

function NotesList({ notes, updateNotes }: Props) {
  return (
    <div className="noteList">
      {notes.map((note, i) => (
        <NoteCard note={note} updateNotes={updateNotes} key={i}/>
      ))}
    </div>
  )
}

export default NotesList;