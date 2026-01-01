import { getDownloadURL, ref, uploadBytes } from 'firebase/storage';
import { storage } from '../config/firebase';

export const storageService = {
  uploadImage: async (userId, eraId, momentId, imageUri) => {
    const response = await fetch(imageUri);
    const blob = await response.blob();
    
    const imageRef = ref(
      storage,
      `users/${userId}/eras/${eraId}/moments/${momentId}/image.jpg`
    );
    
    await uploadBytes(imageRef, blob);
    const downloadURL = await getDownloadURL(imageRef);
    return downloadURL;
  },

  getImageDownloadUrl: async (userId, eraId, momentId) => {
    try {
      const imageRef = ref(
        storage,
        `users/${userId}/eras/${eraId}/moments/${momentId}/image.jpg`
      );
      return await getDownloadURL(imageRef);
    } catch (error) {
      console.log('No image found');
      return null;
    }
  },
};
