import { useState, useEffect } from "react";
import Section from "../Section/Section";
import Container from "../Container/Container";
import Form from "../Form/Form";
import { getPhotos } from "../../services/photos";
import type { Photo } from "../../types/photo";
import PhotosGallery from "../PhotosGallery/PhotosGallery";
import toast from "react-hot-toast";
import Loader from "../Loader/Loader";
import Modal from "../Modal/Modal";

export default function App() {
  const [photos, setPhotos] = useState<Photo[]>([]);
  const [isEmpty, setIsEmpty] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [selectedPhoto, setSelectedPhoto] = useState<Photo | null>(null);

  const onSubmit = async (query: string) => {
    setIsEmpty(false);
    setIsLoading(true);
    setPhotos([]); // Clear old data

    try {
      const data = await getPhotos(query);
      if (!data || data.length === 0) {
        toast.error("No photos found for this query.");
        setIsEmpty(true);
        return;
      }
      setPhotos(data);
    } catch (error) {
      toast.error("Failed to fetch photos.");
      console.error(error);
    } finally {
      setIsLoading(false);
    }
  };

  const handlePhotoClick = (photo: Photo) => {
    setSelectedPhoto(photo);
  };

  const closeModal = () => {
    setSelectedPhoto(null);
  };

useEffect(() => {
    // Create a modal-root div
    const modalRoot = document.createElement("div");
    modalRoot.id = "modal-root";

    // Append it to the body
    document.body.appendChild(modalRoot);

    // Clean up: remove modal-root when the component is unmounted
    return () => {
      document.body.removeChild(modalRoot);
    };
  }, []);

  return (
    <>
      <Section>
        <Container>
          <Form onSubmit={onSubmit} />
          {isLoading && <Loader />}
          {isEmpty && <p>No photos found. Please try a different search term.</p>}
          {photos.length > 0 && (
            <PhotosGallery photos={photos} onPhotoClick={handlePhotoClick} />
          )}
        </Container>
      </Section>

      {selectedPhoto && (
        <Modal onClose={closeModal}>
          <img src={selectedPhoto.src.large} alt={selectedPhoto.alt} />
        </Modal>
      )}
    </>
  );
}
