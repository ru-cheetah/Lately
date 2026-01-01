import {
    collection,
    deleteDoc,
    doc,
    getDoc,
    getDocs,
    query,
    serverTimestamp,
    setDoc,
    updateDoc,
    where,
} from 'firebase/firestore';
import { db } from '../config/firebase';

export const firestoreService = {
  // User operations
  createUserProfile: async (userId, userData) => {
    await setDoc(doc(db, 'users', userId), {
      ...userData,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    });
  },

  getUserProfile: async (userId) => {
    const docSnap = await getDoc(doc(db, 'users', userId));
    return docSnap.exists() ? docSnap.data() : null;
  },

  // Era operations
  createEra: async (userId, eraData) => {
    const eraRef = doc(collection(db, 'users', userId, 'eras'));
    await setDoc(eraRef, {
      ...eraData,
      isActive: true,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    });
    return eraRef.id;
  },

  getActiveEra: async (userId) => {
    const q = query(
      collection(db, 'users', userId, 'eras'),
      where('isActive', '==', true)
    );
    const querySnapshot = await getDocs(q);
    if (querySnapshot.empty) return null;
    const doc = querySnapshot.docs[0];
    return { id: doc.id, ...doc.data() };
  },

  getAllEras: async (userId) => {
    const querySnapshot = await getDocs(
      collection(db, 'users', userId, 'eras')
    );
    return querySnapshot.docs.map((doc) => ({
      id: doc.id,
      ...doc.data(),
    }));
  },

  updateEra: async (userId, eraId, data) => {
    await updateDoc(doc(db, 'users', userId, 'eras', eraId), {
      ...data,
      updatedAt: serverTimestamp(),
    });
  },

  closeEra: async (userId, eraId, reflection) => {
    await updateDoc(doc(db, 'users', userId, 'eras', eraId), {
      isActive: false,
      reflection,
      closedAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    });
  },

  // Moment operations
  createMoment: async (userId, eraId, momentData) => {
    const momentRef = doc(
      collection(db, 'users', userId, 'eras', eraId, 'moments')
    );
    await setDoc(momentRef, {
      ...momentData,
      createdAt: serverTimestamp(),
    });
    return momentRef.id;
  },

  getMoments: async (userId, eraId) => {
    const querySnapshot = await getDocs(
      collection(db, 'users', userId, 'eras', eraId, 'moments')
    );
    return querySnapshot.docs.map((doc) => ({
      id: doc.id,
      ...doc.data(),
    }));
  },

  deleteMoment: async (userId, eraId, momentId) => {
    await deleteDoc(
      doc(db, 'users', userId, 'eras', eraId, 'moments', momentId)
    );
  },

  updateUserCurrentEra: async (userId, eraId) => {
    await updateDoc(doc(db, 'users', userId), {
      currentEraId: eraId,
      updatedAt: serverTimestamp(),
    });
  },
};
