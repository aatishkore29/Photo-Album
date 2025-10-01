import styles from "./imageForm.module.css";
import { useEffect, useRef } from "react";

export const ImageForm = ({
  loading,
  onAdd,
  albumName,
  onUpdate,
  updateIntent,
}) => {
  const imageTitleInput = useRef();
  const imageUrlInput = useRef();

  // Prefill form when updating
  useEffect(() => {
    if (updateIntent) {
      handleDefaultValues();
    }
  }, [updateIntent]);

  // Handle form submit
  const handleSubmit = (e) => {
    e.preventDefault();
    const title = imageTitleInput.current.value.trim();
    const url = imageUrlInput.current.value.trim();

    if (title && url) {
      if (updateIntent) {
        onUpdate({ title, url });
      } else {
        onAdd({ title, url });
      }
      handleClear();
    }
  };

  // Handle clearing the form
  const handleClear = () => {
    imageTitleInput.current.value = "";
    imageUrlInput.current.value = "";
  };

  // Prefill the form with existing values
  const handleDefaultValues = () => {
    if (updateIntent) {
      imageTitleInput.current.value = updateIntent.title;
      imageUrlInput.current.value = updateIntent.url;
    }
  };

  return (
    <div className={styles.imageForm}>
      <span>
        {!updateIntent
          ? `Add image to ${albumName}`
          : `Update image ${updateIntent.title}`}
      </span>

      <form onSubmit={handleSubmit}>
        <input required placeholder="Title" ref={imageTitleInput} />
        <input required placeholder="Image URL" ref={imageUrlInput} />
        <div className={styles.actions}>
          <button type="button" onClick={handleClear} disabled={loading}>
            Clear
          </button>
          <button type="submit" disabled={loading}>
            {!updateIntent ? "Add" : "Update"}
          </button>
        </div>
      </form>
    </div>
  );
};
