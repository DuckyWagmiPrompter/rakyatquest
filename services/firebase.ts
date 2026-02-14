
// MOCK FIREBASE IMPLEMENTATION (Local Storage + Static Data)
const STORAGE_KEY = 'rakyat_quest_mock_db';
const USERS_KEY = 'rakyat_quest_users';
const SESSION_KEY = 'rakyat_quest_session';

const INITIAL_DATA = [
  { 
      id: 'mock_1', 
      problem: 'Road Pothole at Jalan Bangsar', 
      location: 'Kuala Lumpur', 
      status: 'solved', 
      createdAt: { seconds: Date.now() / 1000 - 86400, nanoseconds: 0 },
      xpReward: 150,
      impactScore: 7,
      solution: { estimatedSavings: "RM 200" }
  }
];

const DEFAULT_DEMO_USER = {
    uid: 'demo_user_123',
    email: 'demo@rakyat.my',
    password: 'password123',
    displayName: 'Demo Citizen',
    xp: 1250,
    level: 2,
    photoURL: `https://api.dicebear.com/7.x/avataaars/svg?seed=demo`
};

const getStore = () => {
    try {
        const dataStr = localStorage.getItem(STORAGE_KEY);
        if (dataStr) {
            const data = JSON.parse(dataStr);
            if (Array.isArray(data)) return data;
        }
        localStorage.setItem(STORAGE_KEY, JSON.stringify(INITIAL_DATA));
        return INITIAL_DATA;
    } catch {
        return INITIAL_DATA;
    }
};

const setStore = (data: any[]) => localStorage.setItem(STORAGE_KEY, JSON.stringify(data));

export const getUsers = () => {
    try {
        const usersStr = localStorage.getItem(USERS_KEY);
        let users = usersStr ? JSON.parse(usersStr) : [];
        
        // Ensure Demo User always exists in the mock DB
        if (!users.find((u: any) => u.email === DEFAULT_DEMO_USER.email)) {
            users.push(DEFAULT_DEMO_USER);
            localStorage.setItem(USERS_KEY, JSON.stringify(users));
        }
        
        return users;
    } catch { 
        return [DEFAULT_DEMO_USER]; 
    }
};

export const setUsers = (users: any[]) => localStorage.setItem(USERS_KEY, JSON.stringify(users));

export const db = {}; 

export const Timestamp = {
    now: () => ({ seconds: Math.floor(Date.now() / 1000), nanoseconds: 0 }),
    fromDate: (date: Date) => ({ seconds: Math.floor(date.getTime() / 1000), nanoseconds: 0 })
};

export const collection = (db: any, name: string) => ({ type: 'collection', name });

export const addDoc = async (collectionRef: any, data: any) => {
    const store = getStore();
    const id = 'doc_' + Date.now().toString(36) + Math.random().toString(36).substr(2);
    const newDoc = { id, ...data };
    store.push(newDoc);
    setStore(store);
    await new Promise(r => setTimeout(r, 500));
    return { id };
};

export const doc = (db: any, collectionName: string, id: string) => ({ type: 'doc', collectionName, id });

export const updateDoc = async (docRef: any, data: any) => {
    const store = getStore();
    const index = store.findIndex((item: any) => item.id === docRef.id);
    if (index !== -1) {
        store[index] = { ...store[index], ...data };
        setStore(store);
    }
    await new Promise(r => setTimeout(r, 300));
};

export const getDocs = async (queryOrRef: any) => {
    let data = getStore();
    if (queryOrRef.type === 'query') {
        const { constraints } = queryOrRef;
        const sort = constraints.find((c: any) => c.type === 'orderBy');
        if (sort) {
            data.sort((a: any, b: any) => {
                const valA = a[sort.field]?.seconds || a[sort.field];
                const valB = b[sort.field]?.seconds || b[sort.field];
                return sort.direction === 'asc' ? valA - valB : valB - valA;
            });
        }
        const limitConstraint = constraints.find((c: any) => c.type === 'limit');
        if (limitConstraint) data = data.slice(0, limitConstraint.limit);
    }
    return {
        empty: data.length === 0,
        size: data.length,
        docs: data.map((item: any) => ({ id: item.id, data: () => item }))
    };
};

export const query = (collectionRef: any, ...constraints: any[]) => ({ type: 'query', collection: collectionRef.name, constraints });
export const orderBy = (field: string, direction: 'asc' | 'desc' = 'asc') => ({ type: 'orderBy', field, direction });
export const limit = (limit: number) => ({ type: 'limit', limit });

// Mock Auth
export const auth = { currentUser: null as any };
try {
    const session = localStorage.getItem(SESSION_KEY);
    if (session) auth.currentUser = JSON.parse(session);
} catch {}

let authObservers: Function[] = [];
const notifyObservers = (user: any) => authObservers.forEach(obs => obs(user));

export const getAuth = () => auth;

export const signInWithEmailAndPassword = async (authInstance: any, email: string, password: string) => {
    await new Promise(r => setTimeout(r, 800));
    const users = getUsers(); // This will now ensure the demo user exists
    const user = users.find((u: any) => u.email === email && u.password === password);
    
    if (!user) throw new Error("Invalid email or password");
    
    const { password: _, ...userWithoutPass } = user;
    authInstance.currentUser = userWithoutPass;
    localStorage.setItem(SESSION_KEY, JSON.stringify(userWithoutPass));
    notifyObservers(userWithoutPass);
    return { user: userWithoutPass };
};

export const createUserWithEmailAndPassword = async (authInstance: any, email: string, password: string) => {
    await new Promise(r => setTimeout(r, 800));
    const users = getUsers();
    if (users.find((u: any) => u.email === email)) throw new Error("Email in use");
    const newUser = { uid: 'u_'+Date.now(), email, password, displayName: 'Citizen', xp: 0, level: 1, photoURL: `https://api.dicebear.com/7.x/avataaars/svg?seed=${email}` };
    users.push(newUser);
    setUsers(users);
    const { password: _, ...userWithoutPass } = newUser;
    authInstance.currentUser = userWithoutPass;
    localStorage.setItem(SESSION_KEY, JSON.stringify(userWithoutPass));
    notifyObservers(userWithoutPass);
    return { user: userWithoutPass };
};

export const signOut = async (authInstance: any) => {
    authInstance.currentUser = null;
    localStorage.removeItem(SESSION_KEY);
    notifyObservers(null);
};

export const updateProfile = async (user: any, updates: any) => {
    const updatedUser = { ...user, ...updates };
    auth.currentUser = updatedUser;
    localStorage.setItem(SESSION_KEY, JSON.stringify(updatedUser));
    const users = getUsers();
    const idx = users.findIndex((u: any) => u.uid === user.uid);
    if (idx !== -1) { users[idx] = { ...users[idx], ...updates }; setUsers(users); }
    notifyObservers(updatedUser);
};

export const updateUserXP = async (userId: string, xpToAdd: number) => {
    const users = getUsers();
    const idx = users.findIndex((u: any) => u.uid === userId);
    if (idx !== -1) {
        const currentXP = users[idx].xp || 0;
        const newXP = currentXP + xpToAdd;
        const newLevel = Math.floor(newXP / 1000) + 1;
        users[idx].xp = newXP;
        users[idx].level = newLevel;
        setUsers(users);
        
        // Sync with session if current user
        if (auth.currentUser && auth.currentUser.uid === userId) {
            auth.currentUser = { ...auth.currentUser, xp: newXP, level: newLevel };
            localStorage.setItem(SESSION_KEY, JSON.stringify(auth.currentUser));
            notifyObservers(auth.currentUser);
        }
    }
};

export const updatePassword = async (user: any, newPassword: string) => {
    const users = getUsers();
    const idx = users.findIndex((u: any) => u.uid === user.uid);
    if (idx !== -1) { users[idx].password = newPassword; setUsers(users); }
};

export const onAuthStateChanged = (authInstance: any, callback: Function) => {
    authObservers.push(callback);
    callback(authInstance.currentUser);
    return () => { authObservers = authObservers.filter(obs => obs !== callback); };
};
