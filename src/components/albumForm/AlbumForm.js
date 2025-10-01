import styles from "./albumForm.module.css";
import { useRef } from "react";

export const AlbumForm = ({ loading, onAdd, onCancel }) => {
  const albumNameInput = useRef();

  // Function to handle the clearing of the form
  const handleClear = () => {
    albumNameInput.current.value = "";
  };

  // Function to handle the form submit
  const handleSubmit = (e) => {
    e.preventDefault();
    const albumName = albumNameInput.current.value.trim();
    if (albumName) {
      onAdd(albumName);
      handleClear();
    }
  };

  return (
    <div className={styles.albumForm}>
      <span>Create an album</span>
      <form onSubmit={handleSubmit}>
        <input required placeholder="Album Name" ref={albumNameInput} />
        <button type="button" onClick={handleClear} disabled={loading}>
          Clear
        </button>
        <button type="submit" disabled={loading}>
          Create
        </button>
      </form>
    </div>
  );
};
