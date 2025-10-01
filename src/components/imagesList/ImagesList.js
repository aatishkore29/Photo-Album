import styles from "./imageList.module.css";
import { useState, useRef, useEffect } from "react";
import {
  collection,
  addDoc,
  onSnapshot,
  deleteDoc,
  doc,
  updateDoc,
} from "firebase/firestore";
import db from "../../firebase";
import Spinner from "react-spinner-material";
import { ImageForm } from "../imageForm/ImageForm";
import { Carousel } from "../carousel/Carousel";
import { toast } from "react-toastify";

export const ImagesList = ({ albumId, albumName, onBack }) => {
  const [images, setImages] = useState([]);
  const [filteredImages, setFilteredImages] = useState([]);
  const [loading, setLoading] = useState(false);
  const [searchIntent, setSearchIntent] = useState(false);
  const searchInput = useRef();

  const [addImageIntent, setAddImageIntent] = useState(false);
  const [imgLoading, setImgLoading] = useState(false);
  const [updateImageIntent, setUpdateImageIntent] = useState(false);
  const [activeImageIndex, setActiveImageIndex] = useState(null);
  const [activeHoverImageIndex, setActiveHoverImageIndex] = useState(null);

  // Fetch images from Firebase
  useEffect(() => {
    const getImages = async () => {
      setLoading(true);
      const unsub = onSnapshot(
        collection(db, "albums", albumId, "images"),
        (snapshot) => {
          const imagesData = snapshot.docs.map((doc) => ({
            id: doc.id,
            ...doc.data(),
          }));
          setImages(imagesData);
          setFilteredImages(imagesData);
          setLoading(false);
        }
      );
      return () => unsub();
    };
    getImages();
  }, [albumId]);

  // Handle next image in carousel
  const handleNext = () => {
    setActiveImageIndex((prevIndex) =>
      prevIndex === filteredImages.length - 1 ? 0 : prevIndex + 1
    );
  };

  // Handle previous image in carousel
  const handlePrev = () => {
    setActiveImageIndex((prevIndex) =>
      prevIndex === 0 ? filteredImages.length - 1 : prevIndex - 1
    );
  };

  // Handle cancel carousel
  const handleCancel = () => {
    setActiveImageIndex(null);
  };

  // Handle search click
  const handleSearchClick = () => {
    if (searchIntent && searchInput.current) {
      searchInput.current.value = "";
      setFilteredImages(images);
    }
    setSearchIntent(!searchIntent);
  };

  // Handle search
  const handleSearch = () => {
    const query = searchInput.current.value.toLowerCase().trim();
    if (query === "") {
      setFilteredImages(images);
    } else {
      const filtered = images.filter((image) =>
        image.title.toLowerCase().includes(query)
      );
      setFilteredImages(filtered);
    }
  };

  // Handle adding image
  const handleAdd = async ({ title, url }) => {
    setImgLoading(true);
    try {
      await addDoc(collection(db, "albums", albumId, "images"), {
        title,
        url,
        createdAt: new Date(),
      });
      toast.success("Image added successfully!");
      setAddImageIntent(false);
    } catch (error) {
      toast.error("Error adding image!");
      console.error(error);
    } finally {
      setImgLoading(false);
    }
  };

  // Handle updating image
  const handleUpdate = async ({ title, url }) => {
    setImgLoading(true);
    try {
      await updateDoc(
        doc(db, "albums", albumId, "images", updateImageIntent.id),
        { title, url }
      );
      toast.success("Image updated successfully!");
      setUpdateImageIntent(false);
    } catch (error) {
      toast.error("Error updating image!");
      console.error(error);
    } finally {
      setImgLoading(false);
    }
  };

  // Handle deleting image
  const handleDelete = async (e, id) => {
    e.stopPropagation();
    try {
      await deleteDoc(doc(db, "albums", albumId, "images", id));
      toast.success("Image deleted successfully!");
    } catch (error) {
      toast.error("Error deleting image!");
      console.error(error);
    }
  };

  if (!images.length && !searchInput.current?.value && !loading) {
    return (
      <>
        <div className={styles.top}>
          <span onClick={onBack}>
            <img src="/assets/back.png" alt="back" />
          </span>
          <h3>No images found in the album.</h3>
          <button
            className={`${addImageIntent && styles.active}`}
            onClick={() => setAddImageIntent(!addImageIntent)}
          >
            {!addImageIntent ? "Add image" : "Cancel"}
          </button>
        </div>
        {addImageIntent && (
          <ImageForm
            loading={imgLoading}
            onAdd={handleAdd}
            albumName={albumName}
          />
        )}
      </>
    );
  }

  return (
    <>
      {(addImageIntent || updateImageIntent) && (
        <ImageForm
          loading={imgLoading}
          onAdd={handleAdd}
          albumName={albumName}
          onUpdate={handleUpdate}
          updateIntent={updateImageIntent}
        />
      )}
      {(activeImageIndex || activeImageIndex === 0) && (
        <Carousel
          title={filteredImages[activeImageIndex].title}
          url={filteredImages[activeImageIndex].url}
          onNext={handleNext}
          onPrev={handlePrev}
          onCancel={handleCancel}
        />
      )}
      <div className={styles.top}>
        <span onClick={onBack}>
          <img src="/assets/back.png" alt="back" />
        </span>
        <h3>Images in {albumName}</h3>

        <div className={styles.search}>
          {searchIntent && (
            <input
              placeholder="Search..."
              onChange={handleSearch}
              ref={searchInput}
              autoFocus={true}
            />
          )}
          <img
            onClick={handleSearchClick}
            src={!searchIntent ? "/assets/search.png" : "/assets/clear.png"}
            alt="search"
          />
        </div>
        {updateImageIntent && (
          <button
            className={styles.active}
            onClick={() => setUpdateImageIntent(false)}
          >
            Cancel
          </button>
        )}
        {!updateImageIntent && (
          <button
            className={`${addImageIntent && styles.active}`}
            onClick={() => setAddImageIntent(!addImageIntent)}
          >
            {!addImageIntent ? "Add image" : "Cancel"}
          </button>
        )}
      </div>
      {loading && (
        <div className={styles.loader}>
          <Spinner color="#0077ff" />
        </div>
      )}
      {!loading && (
        <div className={styles.imageList}>
          {filteredImages.map((image, i) => (
            <div
              key={image.id}
              className={styles.image}
              onMouseOver={() => setActiveHoverImageIndex(i)}
              onMouseOut={() => setActiveHoverImageIndex(null)}
              onClick={() => setActiveImageIndex(i)}
            >
              <div
                className={`${styles.update} ${
                  activeHoverImageIndex === i && styles.active
                }`}
                onClick={(e) => {
                  e.stopPropagation();
                  setUpdateImageIntent(image);
                }}
              >
                <img src="/assets/edit.png" alt="update" />
              </div>
              <div
                className={`${styles.delete} ${
                  activeHoverImageIndex === i && styles.active
                }`}
                onClick={(e) => handleDelete(e, image.id)}
              >
                <img src="/assets/trash-bin.png" alt="delete" />
              </div>
              <img
                src={image.url}
                alt={image.title}
                onError={({ currentTarget }) => {
                  currentTarget.src = "/assets/warning.png";
                }}
              />
              <span>{image.title.substring(0, 20)}</span>
            </div>
          ))}
        </div>
      )}
    </>
  );
};
