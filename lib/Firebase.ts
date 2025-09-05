import { initializeApp, getApps } from 'firebase/app';
import { getAuth } from 'firebase/auth';

const firebaseConfig = {
  apiKey: "AIzaSyASBcbUwUdcvXQ6TDv8acbRpG1DyjFAa5k",
  authDomain: "citizen-jaivik-fadaa.firebaseapp.com",
  projectId: "citizen-jaivik-fadaa",
  storageBucket: "citizen-jaivik-fadaa.firebasestorage.app",
  messagingSenderId: "226376786983",
  appId: "1:226376786983:web:4841411b51fc53a3a71a02",
  measurementId: "G-7X00NSNHHK"
};

const app = getApps().length === 0 ? initializeApp(firebaseConfig) : getApps()[0];
export const auth = getAuth(app);
export default app;