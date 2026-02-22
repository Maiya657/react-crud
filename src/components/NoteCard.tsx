import { useState, type MouseEvent } from "react";

export type Note = {
  id: number,
  content: string,
}

type Props = {
  note: Note,
  updateNotes: () => void,
}

function NoteCard({ note, updateNotes }: Props)  {
  const [isDeleting, setIsDeleting] = useState<boolean>(false);

  const onDelete = (e: MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    setIsDeleting(true);

    fetch(`http://localhost:7070/notes/${note.id}`, {
      method: 'DELETE'
    })
      .then(res => {
        if (res.status !== 204) {
          alert(res.statusText);
        } else {
          updateNotes();
        }

        setIsDeleting(false);
      })
      .catch(error => {
        alert(error);
        setIsDeleting(false);
      })
  }

  return (
    <div className="note">
      <p className="noteContent">{note.content}</p>
      <button 
        className={`delete ${isDeleting && "loading"}`}
        onClick={onDelete}
        disabled={isDeleting}
      >
        {isDeleting ? "🌀" : "❌"}
      </button>
    </div>
  )
}

export default NoteCard;
