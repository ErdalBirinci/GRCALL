// src/lib/firebase.ts
// Lightweight Firebase Realtime Database integration for Global Leaderboard

// To use this, you must install firebase: `npm install firebase`
// import { initializeApp } from 'firebase/app';
// import { getDatabase, ref, set, get, query, orderByChild, limitToLast, serverTimestamp } from 'firebase/database';

/*
const firebaseConfig = {
  apiKey: "YOUR_API_KEY",
  authDomain: "YOUR_AUTH_DOMAIN",
  databaseURL: "YOUR_DATABASE_URL", // e.g., "https://your-project.firebaseio.com"
  projectId: "YOUR_PROJECT_ID",
  storageBucket: "YOUR_STORAGE_BUCKET",
  messagingSenderId: "YOUR_MESSAGING_SENDER_ID",
  appId: "YOUR_APP_ID"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const db = getDatabase(app);
*/

export interface LeaderboardEntry {
  username: string;
  timeInSeconds: number;
  caseDate: string;
  timestamp: number;
}

/**
 * Saves a user's score to the global leaderboard for a specific case.
 */
export const saveGlobalScore = async (username: string, timeInSeconds: number, caseDate: string) => {
  /*
  const scoreRef = ref(db, `leaderboard/${caseDate}/${username}`);
  await set(scoreRef, {
    username,
    timeInSeconds,
    caseDate,
    timestamp: serverTimestamp()
  });
  */
  console.log(`[Firebase Mock] Saved score for ${username}: ${timeInSeconds}s on ${caseDate}`);
};

/**
 * Fetches the top scores for a specific case date.
 */
export const getTopScores = async (caseDate: string, limit = 10): Promise<LeaderboardEntry[]> => {
  /*
  const topScoresRef = query(
    ref(db, `leaderboard/${caseDate}`),
    orderByChild('timeInSeconds'),
    limitToLast(limit)
  );
  const snapshot = await get(topScoresRef);
  
  if (snapshot.exists()) {
    const data = snapshot.val();
    // Convert object to sorted array
    return Object.values(data).sort((a: any, b: any) => a.timeInSeconds - b.timeInSeconds);
  }
  return [];
  */
  
  console.log(`[Firebase Mock] Fetched top scores for ${caseDate}`);
  return [
    { username: "AuditPro_88", timeInSeconds: 252, caseDate, timestamp: Date.now() },
    { username: "Risk_Queen", timeInSeconds: 344, caseDate, timestamp: Date.now() },
  ];
};
