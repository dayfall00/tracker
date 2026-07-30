import { db } from '../firebase/config';
import {
  collection,
  doc,
  getDoc,
  getDocs,
  setDoc,
  addDoc,
  updateDoc,
  deleteDoc,
  query,
  where,
  DocumentData,
  QueryConstraint
} from 'firebase/firestore';

export const genericGetDoc = async <T = DocumentData>(collectionName: string, id: string): Promise<T | null> => {
  const docRef = doc(db, collectionName, id);
  const docSnap = await getDoc(docRef);
  if (docSnap.exists()) {
    return { id: docSnap.id, ...docSnap.data() } as T;
  }
  return null;
};

export const genericGetDocs = async <T = DocumentData>(collectionName: string, constraints: QueryConstraint[] = []): Promise<T[]> => {
  const q = query(collection(db, collectionName), ...constraints);
  const querySnapshot = await getDocs(q);
  return querySnapshot.docs.map(docSnap => ({ id: docSnap.id, ...docSnap.data() } as T));
};

export const genericAddDoc = async <T = DocumentData>(collectionName: string, data: Omit<T, 'id'>): Promise<string> => {
  const docRef = await addDoc(collection(db, collectionName), data as any);
  return docRef.id;
};

export const genericSetDoc = async <T = DocumentData>(collectionName: string, id: string, data: T): Promise<void> => {
  await setDoc(doc(db, collectionName, id), data as any);
};

export const genericUpdateDoc = async <T = DocumentData>(collectionName: string, id: string, data: Partial<T>): Promise<void> => {
  const docRef = doc(db, collectionName, id);
  await updateDoc(docRef, data as any);
};

export const genericDeleteDoc = async (collectionName: string, id: string): Promise<void> => {
  await deleteDoc(doc(db, collectionName, id));
};

// Users
export const getUser = (id: string) => genericGetDoc('users', id);
export const createUser = (id: string, data: any) => genericSetDoc('users', id, data);
export const updateUser = (id: string, data: any) => genericUpdateDoc('users', id, data);

// Roadmaps
export const getRoadmaps = (userId: string) => genericGetDocs('roadmaps', [where('userId', '==', userId)]);
export const createRoadmap = (data: any) => genericAddDoc('roadmaps', data);
export const updateRoadmap = (id: string, data: any) => genericUpdateDoc('roadmaps', id, data);
export const deleteRoadmap = (id: string) => genericDeleteDoc('roadmaps', id);

// Topics
export const getTopics = (roadmapId: string) => genericGetDocs('topics', [where('roadmapId', '==', roadmapId)]);
export const createTopic = (data: any) => genericAddDoc('topics', data);
export const updateTopic = (id: string, data: any) => genericUpdateDoc('topics', id, data);
export const deleteTopic = (id: string) => genericDeleteDoc('topics', id);

// Tasks
export const getTasks = (topicId: string) => genericGetDocs('tasks', [where('topicId', '==', topicId)]);
export const createTask = (data: any) => genericAddDoc('tasks', data);
export const updateTask = (id: string, data: any) => genericUpdateDoc('tasks', id, data);
export const deleteTask = (id: string) => genericDeleteDoc('tasks', id);

// Notes
export const getNotes = (userId: string) => genericGetDocs('notes', [where('userId', '==', userId)]);
export const createNote = (data: any) => genericAddDoc('notes', data);
export const updateNote = (id: string, data: any) => genericUpdateDoc('notes', id, data);
export const deleteNote = (id: string) => genericDeleteDoc('notes', id);

// Projects
export const getProjects = (userId: string) => genericGetDocs('projects', [where('userId', '==', userId)]);
export const createProject = (data: any) => genericAddDoc('projects', data);
export const updateProject = (id: string, data: any) => genericUpdateDoc('projects', id, data);
export const deleteProject = (id: string) => genericDeleteDoc('projects', id);

// Applications
export const getApplications = (userId: string) => genericGetDocs('applications', [where('userId', '==', userId)]);
export const createApplication = (data: any) => genericAddDoc('applications', data);
export const updateApplication = (id: string, data: any) => genericUpdateDoc('applications', id, data);
export const deleteApplication = (id: string) => genericDeleteDoc('applications', id);

// StudySessions
export const getStudySessions = (userId: string) => genericGetDocs('studySessions', [where('userId', '==', userId)]);
export const createStudySession = (data: any) => genericAddDoc('studySessions', data);
export const updateStudySession = (id: string, data: any) => genericUpdateDoc('studySessions', id, data);
export const deleteStudySession = (id: string) => genericDeleteDoc('studySessions', id);

// DailyLogs
export const getDailyLogs = (userId: string) => genericGetDocs('dailyLogs', [where('userId', '==', userId)]);
export const createDailyLog = (data: any) => genericAddDoc('dailyLogs', data);
export const updateDailyLog = (id: string, data: any) => genericUpdateDoc('dailyLogs', id, data);
export const deleteDailyLog = (id: string) => genericDeleteDoc('dailyLogs', id);
