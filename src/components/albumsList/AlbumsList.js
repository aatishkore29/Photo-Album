import { useState, useEffect } from "react";
import { collection, addDoc, onSnapshot } from "firebase/firestore";
import db from "../../firebase";
import styles from "./albumsList.module.css";
import { AlbumForm } from "../albumForm/AlbumForm";
import { ImagesList } from "../imagesList/ImagesList";
import Spinner from "react-spinner-material";
import { toast } from "react-toastify";

export const AlbumsList = () => {
  const [albums, setAlbums] = useState([]);
  const [loading, setLoading] = useState(false);
  const [albumAddLoading, setAlbumAddLoading] = useState(false);
  const [showAlbumForm, setShowAlbumForm] = useState(false);
  const [selectedAlbum, setSelectedAlbum] = useState(null);

  // Fetch all albums from Firebase
  useEffect(() => {
    const fetchAlbums = async () => {
      setLoading(true);
      const unsub = onSnapshot(collection(db, "albums"), (snapshot) => {
        const albumsData = snapshot.docs.map((doc) => ({
          id: doc.id,
          ...doc.data(),
        }));
        setAlbums(albumsData);
        setLoading(false);
      });
      return () => unsub();
    };
    fetchAlbums();
  }, []);

  // Handle adding a new album
  const handleAddAlbum = async (albumName) => {
    setAlbumAddLoading(true);
    try {
      await addDoc(collection(db, "albums"), {
        name: albumName,
        createdAt: new Date(),
      });
      toast.success("Album created successfully!");
      setShowAlbumForm(false);
    } catch (error) {
      toast.error("Error creating album!");
      console.error(error);
    } finally {
      setAlbumAddLoading(false);
    }
  };

  // Handle album selection
  const handleAlbumClick = (album) => {
    setSelectedAlbum(album);
  };

  // Handle back from ImagesList
  const handleBack = () => {
    setSelectedAlbum(null);
  };

  // If an album is selected, show ImagesList
  if (selectedAlbum) {
    return (
      <ImagesList
        albumId={selectedAlbum.id}
        albumName={selectedAlbum.name}
        onBack={handleBack}
      />
    );
  }

  return (
    <>
      <div className={styles.top}>
        <h3>Your albums</h3>
        <button
          className={`${showAlbumForm && styles.active}`}
          onClick={() => setShowAlbumForm(!showAlbumForm)}
        >
          {!showAlbumForm ? "Add album" : "Cancel"}
        </button>
      </div>

      {showAlbumForm && (
        <AlbumForm
          loading={albumAddLoading}
          onAdd={handleAddAlbum}
          onCancel={() => setShowAlbumForm(false)}
        />
      )}

      {loading && (
        <div className={styles.loader}>
          <Spinner color="#0077ff" />
        </div>
      )}

      {!loading && albums.length === 0 && (
        <div className={styles.noAlbums}>
          <h3>No albums found. Create one to get started!</h3>
        </div>
      )}

      {!loading && albums.length > 0 && (
        <div className={styles.albumsList}>
          {albums.map((album) => (
            <div
              key={album.id}
              className={styles.album}
              onClick={() => handleAlbumClick(album)}
            >
              <img src="/assets/photos.png" alt="album" />
              <span>{album.name}</span>
            </div>
          ))}
        </div>
      )}
    </>
  );
};
