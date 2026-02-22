import { useState, type SubmitEvent } from "react";

type Props = {
  updateNotes: () => void,
}

function NoteForm({ updateNotes }: Props) {
  const [note, setNote] = useState("");
  const [isLoading, setIsLoading] = useState<boolean>(false);

  const submitCallback = (e: SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = Object.fromEntries(new FormData(e.target)) as { content: string };
    if (formData.content === "") {
      alert("Напишите заметку");
      return
    }

    setIsLoading(true);

    fetch("http://localhost:7070/notes", {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({ id: Date.now(), ...formData }),
    })
      .then(res => {
        if (res.status !== 204) {
          alert(res.statusText);
        } else {
          updateNotes();
        }

        setIsLoading(false);
      })
      .catch(error => {
        alert(error);
        setIsLoading(false);
      })
      setNote("");
  }

  return (
    <div className="noteForm">
      <form onSubmit={submitCallback}>
        <label htmlFor="content">Текст заметки</label>
        <div className="contentField">
          <textarea
            name="content"
            id="content"
            className="fieldInput"
            value={note}
            onChange={e => setNote(e.target.value)}
          ></textarea>
          <button className="btn add" type="submit" disabled={isLoading}>{isLoading ? "🌀" : "➤"}</button>
        </div>
      </form>
    </div>
  )
}

export default NoteForm;