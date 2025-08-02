import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import css from "./Modal.module.css";

interface ModalProps {
  children: React.ReactNode;
  onClose: () => void;
}

export default function Modal({ children, onClose }: ModalProps) {
  // State to track whether the modal can render
  const [isReady, setIsReady] = useState(false);

  // Handle backdrop click to close the modal
  function handleBackdropClick(event: React.MouseEvent<HTMLDivElement>) {
    // Only close if the user clicks directly on the backdrop, not on the modal content
    if (event.target === event.currentTarget) {
      onClose();
    }
  }

  useEffect(() => {
    // Check if the modal-root element exists in the DOM
    const modalRoot = document.getElementById("modal-root");
    
    // If modalRoot exists, update the state to indicate readiness
    if (modalRoot) {
      setIsReady(true);
    }
    
    // Clean up on unmount if needed
    return () => {
      setIsReady(false);
    };
  }, []);

  // Return null if modal is not ready
  if (!isReady) {
    return null; // This prevents the modal from rendering if modal-root isn't found
  }

  // After modal-root is available, proceed with createPortal
  const modalRoot = document.getElementById("modal-root");

  if (!modalRoot) return null; // Fallback in case modalRoot is not found

  return createPortal(
    <div className={css.backdrop} role="dialog" aria-modal="true" onClick={handleBackdropClick}>
      <div className={css.modal}>
        <button className={css.closeButton} onClick={onClose} aria-label="Close modal">
          &times;
        </button>
        {children}
      </div>
    </div>,
    modalRoot
  );
}
