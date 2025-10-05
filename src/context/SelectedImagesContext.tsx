import { createContext, useState, useContext, useCallback, type ReactNode } from 'react';

// Local interface definition to avoid API dependency
interface DecorationImage {
  id: number;
  name: string;
  imageUrl: string;
  description: string;
  isActive: boolean;
  displayOrder: number;
  decorationTypeId: number;
  decorationTypeName: string;
  createdAt: string;
  updatedAt: string;
}

interface SelectedImagesContextType {
  selectedImages: DecorationImage[];
  addOrUpdateImage: (image: DecorationImage) => void;
  removeImage: (imageId: number) => void;
  clearSelectedImages: () => void;
  getSelectedImageForDecorationType: (decorationTypeId: number) => DecorationImage | undefined;
  isImageSelected: (imageId: number) => boolean;
}

const SelectedImagesContext = createContext<SelectedImagesContextType | undefined>(undefined);

export const SelectedImagesProvider = ({ children }: { children: ReactNode }) => {
  const [selectedImages, setSelectedImages] = useState<DecorationImage[]>([]);

  const addOrUpdateImage = useCallback((image: DecorationImage) => {
    setSelectedImages(prevImages => {
      const existingIndex = prevImages.findIndex(
        img => img.decorationTypeId === image.decorationTypeId
      );

      if (existingIndex > -1) {
        const updatedImages = [...prevImages];
        updatedImages[existingIndex] = image;
        return updatedImages;
      } else {
        return [...prevImages, image];
      }
    });
  }, []);

  const removeImage = useCallback((imageId: number) => {
    setSelectedImages(prevImages => prevImages.filter(image => image.id !== imageId));
  }, []);

  const clearSelectedImages = useCallback(() => {
    setSelectedImages([]);
  }, []);

  const getSelectedImageForDecorationType = useCallback((decorationTypeId: number) => {
    return selectedImages.find(img => img.decorationTypeId === decorationTypeId);
  }, [selectedImages]);

  const isImageSelected = useCallback((imageId: number) => {
    return selectedImages.some(img => img.id === imageId);
  }, [selectedImages]);

  return (
    <SelectedImagesContext.Provider
      value={{
        selectedImages,
        addOrUpdateImage,
        removeImage,
        clearSelectedImages,
        getSelectedImageForDecorationType,
        isImageSelected,
      }}
    >
      {children}
    </SelectedImagesContext.Provider>
  );
};

export const useSelectedImages = () => {
  const context = useContext(SelectedImagesContext);
  if (context === undefined) {
    throw new Error('useSelectedImages must be used within a SelectedImagesProvider');
  }
  return context;
};
