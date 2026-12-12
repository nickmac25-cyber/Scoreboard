import { initializeApp } from 'https://www.gstatic.com/firebasejs/11.4.0/firebase-app.js';
import {
  getAuth,
  GoogleAuthProvider,
  onAuthStateChanged,
  signInWithPopup,
  signOut,
} from 'https://www.gstatic.com/firebasejs/11.4.0/firebase-auth.js';
import {
  getFirestore,
  initializeFirestore,
  doc,
  collection,
  query,
  where,
  limit,
  getDoc,
  getDocFromServer,
  getDocs,
  setDoc,
  updateDoc,
  deleteDoc,
  onSnapshot,
  writeBatch,
  serverTimestamp,
} from 'https://www.gstatic.com/firebasejs/11.4.0/firebase-firestore.js';

const OperationType = {
  CREATE: 'create',
  UPDATE: 'update',
  DELETE: 'delete',
  LIST: 'list',
  GET: 'get',
  WRITE: 'write',
};

const VALID_LEAGUES = ['NFL', 'NBA', 'NHL', 'NCAAF', 'NCAAM', 'MLB', 'EPL', 'MMA', 'BOXING', 'F1', 'NASCAR'];
const VALID_TABS = ['scoreboard', 'standings', 'stats', 'combat', 'cap', 'edges', 'news'];
const VALID_BET_STATUSES = ['pending', 'win', 'loss', 'push'];

let firebaseApp = null;
let auth = null;
let db = null;
let googleProvider = null;

const cloudState = {
  ready: false,
  user: null,
  isSyncing: false,
  lastError: null,
  lastSyncedAccountSig: '',
  lastSyncedProfileSigs: new Map(),
  profileSyncTimers: new Map(),
  pendingProfilePayloads: new Map(),
  unsubUserDoc: null,
  unsubProfilesCol: null,
  suppressLocalPush: false,
};

function handleFirestoreError(error, operationType, path) {
  const currentUser = auth?.currentUser;
  const errInfo = {
    error: error instanceof Error ? error.message : String(error),
    authInfo: {
      userId: currentUser?.uid ?? null,
      email: currentUser?.email ?? null,
      emailVerified: currentUser?.emailVerified ?? null,
      isAnonymous: currentUser?.isAnonymous ?? null,
      tenantId: currentUser?.tenantId ?? null,
      providerInfo: (currentUser?.providerData || []).map((provider) => ({
        providerId: provider.providerId ?? null,
        email: provider.email ?? null,
      })),
    },
    operationType,
    path,
  };
  console.error('Firestore Error: ', JSON.stringify(errInfo));
  throw new Error(JSON.stringify(errInfo));
}

function sanitizeFirestoreId(rawId, fallbackPrefix = 'item') {
  const cleaned = String(rawId || '')
    .trim()
    .replace(/[^a-zA-Z0-9_-]/g, '-')
    .slice(0, 64);
  return cleaned || `${fallbackPrefix}-${Date.now()}`;
}

function buildSanitizedProfilePayload(rawProfile, uid, isCreate = false) {
  const profileId = sanitizeFirestoreId(rawProfile?.id || rawProfile?.profileId, 'user');
  const prefs = rawProfile?.prefs || {};
  const sportOrder = [];
  if (Array.isArray(prefs.sportOrder)) {
    for (const s of prefs.sportOrder) {
      const upper = String(s || '').toUpperCase();
      if (VALID_LEAGUES.includes(upper) && !sportOrder.includes(upper)) {
        sportOrder.push(upper);
      }
    }
  }
  for (const s of VALID_LEAGUES) {
    if (!sportOrder.includes(s)) sportOrder.push(s);
  }

  const hiddenSports = [];
  if (Array.isArray(prefs.hiddenSports)) {
    for (const s of prefs.hiddenSports) {
      const upper = String(s || '').toUpperCase();
      if (VALID_LEAGUES.includes(upper) && !hiddenSports.includes(upper)) {
        hiddenSports.push(upper);
      }
    }
  }

  const favorites = Array.isArray(prefs.favorites)
    ? prefs.favorites.slice(0, 50).map((f) => ({
        sport: String(f?.sport || 'NFL').toUpperCase().slice(0, 10),
        abbr: String(f?.abbr || '').toUpperCase().slice(0, 12),
        name: String(f?.name || f?.abbr || 'Team').slice(0, 60),
        espnId: String(f?.espnId || '').slice(0, 32),
      })).filter((f) => f.abbr.length > 0)
    : [];

  const rawSp = prefs.streamingPrefs || {};
  const customProviders = Array.isArray(rawSp.customProviders)
    ? rawSp.customProviders.slice(0, 15).map((cp, idx) => ({
        id: sanitizeFirestoreId(cp?.id || `custom-${idx}`, 'custom'),
        name: String(cp?.name || 'Custom').trim().slice(0, 28) || 'Custom',
        shortName: String(cp?.shortName || cp?.name || 'Custom').trim().slice(0, 28) || 'Custom',
        category: 'custom',
        url: String(cp?.url || '').trim().slice(0, 300),
        supportsLinearTv: Boolean(cp?.supportsLinearTv ?? true),
        exclusiveKeywords: Array.isArray(cp?.exclusiveKeywords)
          ? cp.exclusiveKeywords.slice(0, 10).map((kw) => String(kw).slice(0, 40))
          : [],
      })).filter((cp) => cp.url.startsWith('http://') || cp.url.startsWith('https://'))
    : [];

  const enabledProviders = Array.isArray(rawSp.enabledProviders)
    ? Array.from(new Set(rawSp.enabledProviders.map((id) => String(id || '').slice(0, 64)).filter(Boolean))).slice(0, 30)
    : ['directv', 'sunday_ticket', 'espn_plus'];

  const primaryCableProvider = String(rawSp.primaryCableProvider || 'directv').slice(0, 64) || 'directv';

  const hiddenTabs = [];
  if (Array.isArray(prefs.hiddenTabs)) {
    for (const t of prefs.hiddenTabs) {
      const lower = String(t || '').toLowerCase();
      if (VALID_TABS.includes(lower) && !hiddenTabs.includes(lower)) {
        hiddenTabs.push(lower);
      }
    }
  }

  const timezone = String(prefs.timezone || 'America/New_York').trim().slice(0, 64) || 'America/New_York';

  const mutableFields = {
    name: String(rawProfile?.name || 'User 1').trim().slice(0, 28) || 'User 1',
    sportOrder,
    hiddenSports,
    hiddenTabs,
    timezone,
    favorites,
    strictLiveOnly: Boolean(prefs.strictLiveOnly),
    unitSize: Math.min(1000000, Math.max(1, Number(prefs.unitSize) || 100)),
    density: prefs.density === 'compact' ? 'compact' : 'full',
    mobileCardMode: prefs.mobileCardMode === 'full' ? 'full' : 'compressed',
    streamingPrefs: {
      primaryCableProvider,
      enabledProviders,
      customProviders,
    },
  };

  if (isCreate) {
    return {
      ownerId: uid,
      profileId,
      ...mutableFields,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    };
  }

  return {
    ...mutableFields,
    updatedAt: serverTimestamp(),
  };
}

function getProfileSignature(rawProfile) {
  const p = buildSanitizedProfilePayload(rawProfile, 'sig', false);
  delete p.updatedAt;
  return JSON.stringify(p);
}

function buildSanitizedBetPayload(rawBet, uid, profileId) {
  const sport = VALID_LEAGUES.includes(String(rawBet?.sport || '').toUpperCase())
    ? String(rawBet.sport).toUpperCase()
    : 'NFL';
  const status = VALID_BET_STATUSES.includes(rawBet?.status) ? rawBet.status : 'pending';
  const oddsNum = Number.isFinite(Number(rawBet?.odds)) ? parseInt(rawBet.odds, 10) : -110;
  const unitsNum = Number.isFinite(Number(rawBet?.units)) ? Number(rawBet.units) : 1.0;

  return {
    ownerId: uid,
    profileId: sanitizeFirestoreId(profileId, 'user'),
    date: String(rawBet?.date || new Date().toISOString().slice(0, 10)).slice(0, 32),
    sport,
    matchup: String(rawBet?.matchup || 'Matchup').trim().slice(0, 120) || 'Matchup',
    market: String(rawBet?.market || 'Spread').trim().slice(0, 40) || 'Spread',
    selection: String(rawBet?.selection || 'Selection').trim().slice(0, 120) || 'Selection',
    book: String(rawBet?.book || 'ESPN BET').trim().slice(0, 40) || 'ESPN BET',
    odds: Math.min(100000, Math.max(-100000, oddsNum)),
    units: Math.min(10000, Math.max(0.01, unitsNum)),
    status,
    rationale: String(rawBet?.rationale || '').slice(0, 400),
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
  };
}

function clearFirestoreListeners() {
  if (cloudState.unsubUserDoc) {
    cloudState.unsubUserDoc();
    cloudState.unsubUserDoc = null;
  }
  if (cloudState.unsubProfilesCol) {
    cloudState.unsubProfilesCol();
    cloudState.unsubProfilesCol = null;
  }
  for (const timer of cloudState.profileSyncTimers.values()) {
    clearTimeout(timer);
  }
  cloudState.profileSyncTimers.clear();
  cloudState.pendingProfilePayloads.clear();
}

function notifyAuthStateUi() {
  window.gamePlanApp?.renderCloudSyncUi?.();
}

async function testConnection() {
  if (!db) return;
  if (typeof navigator !== 'undefined' && navigator.onLine === false) return;
  try {
    await getDocFromServer(doc(db, 'test', 'connection'));
  } catch (error) {
    if (
      error instanceof Error &&
      (error.message.includes('the client is offline') || error.code === 'unavailable')
    ) {
      cloudState.lastError = null;
    }
  }
}

async function ensureParentUserAccount(authUser, activeProfileId) {
  const uid = authUser.uid;
  const userPath = `users/${uid}`;
  const userRef = doc(db, 'users', uid);
  const safeActiveId = sanitizeFirestoreId(activeProfileId, 'user');
  const displayName = String(authUser.displayName || 'GamePlan User').slice(0, 60);

  let snap;
  try {
    snap = await getDoc(userRef);
  } catch (error) {
    handleFirestoreError(error, OperationType.GET, userPath);
  }

  if (!snap.exists()) {
    try {
      await setDoc(userRef, {
        ownerId: uid,
        displayName,
        activeProfileId: safeActiveId,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
      cloudState.lastSyncedAccountSig = `${displayName}|${safeActiveId}`;
    } catch (error) {
      handleFirestoreError(error, OperationType.CREATE, userPath);
    }
  } else {
    const sig = `${displayName}|${safeActiveId}`;
    if (cloudState.lastSyncedAccountSig !== sig) {
      try {
        await updateDoc(userRef, {
          displayName,
          activeProfileId: safeActiveId,
          updatedAt: serverTimestamp(),
        });
        cloudState.lastSyncedAccountSig = sig;
      } catch (error) {
        handleFirestoreError(error, OperationType.UPDATE, userPath);
      }
    }
  }
}

async function seedCloudFromLocal(authUser) {
  const uid = authUser.uid;
  const localSnapshot = window.gamePlanApp?.getLocalProfilesSnapshot?.();
  if (!localSnapshot || !Array.isArray(localSnapshot.users) || localSnapshot.users.length === 0) {
    return;
  }

  const activeId = sanitizeFirestoreId(localSnapshot.activeUserId || localSnapshot.users[0].id, 'user');
  await ensureParentUserAccount(authUser, activeId);

  for (const rawUser of localSnapshot.users.slice(0, 20)) {
    const profileId = sanitizeFirestoreId(rawUser.id, 'user');
    const profilePath = `users/${uid}/profiles/${profileId}`;
    const profileRef = doc(db, 'users', uid, 'profiles', profileId);
    const payload = buildSanitizedProfilePayload({ ...rawUser, id: profileId }, uid, true);
    try {
      await setDoc(profileRef, payload);
      cloudState.lastSyncedProfileSigs.set(profileId, getProfileSignature(rawUser));
    } catch (error) {
      handleFirestoreError(error, OperationType.CREATE, profilePath);
    }

    const bets = Array.isArray(rawUser.bets) ? rawUser.bets.slice(0, 200) : [];
    for (let i = 0; i < bets.length; i += 350) {
      const chunk = bets.slice(i, i + 350);
      const batch = writeBatch(db);
      for (const rawBet of chunk) {
        const betId = sanitizeFirestoreId(rawBet.id, 'bet');
        const betRef = doc(db, 'users', uid, 'profiles', profileId, 'bets', betId);
        batch.set(betRef, buildSanitizedBetPayload(rawBet, uid, profileId));
      }
      try {
        await batch.commit();
      } catch (error) {
        handleFirestoreError(error, OperationType.WRITE, `${profilePath}/bets`);
      }
    }
  }
}

async function loadProfileBetsFromCloud(uid, profileId) {
  const safeProfileId = sanitizeFirestoreId(profileId, 'user');
  const betsPath = `users/${uid}/profiles/${safeProfileId}/bets`;
  const q = query(
    collection(db, 'users', uid, 'profiles', safeProfileId, 'bets'),
    where('ownerId', '==', uid),
    where('profileId', '==', safeProfileId),
    limit(200),
  );
  try {
    const snap = await getDocs(q);
    const items = snap.docs.map((d) => {
      const data = d.data();
      return {
        id: d.id,
        date: data.date || '',
        sport: data.sport || 'NFL',
        matchup: data.matchup || '',
        market: data.market || 'Spread',
        selection: data.selection || '',
        book: data.book || 'ESPN BET',
        odds: Number.isFinite(Number(data.odds)) ? Number(data.odds) : -110,
        units: Number.isFinite(Number(data.units)) ? Number(data.units) : 1.0,
        status: data.status || 'pending',
        rationale: data.rationale || '',
      };
    });
    items.sort((a, b) => String(b.date || '').localeCompare(String(a.date || '')));
    return items;
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, betsPath);
  }
}

async function hydrateFromCloud(authUser, showSyncedToast = false) {
  const uid = authUser.uid;
  const userPath = `users/${uid}`;
  const userRef = doc(db, 'users', uid);

  let userSnap;
  try {
    userSnap = await getDoc(userRef);
  } catch (error) {
    handleFirestoreError(error, OperationType.GET, userPath);
  }

  if (!userSnap.exists()) {
    await seedCloudFromLocal(authUser);
    attachLiveCloudListeners(uid);
    if (showSyncedToast) {
      window.gamePlanApp?.showToast?.('Settings saved to your cloud account');
    }
    return;
  }

  const userDoc = userSnap.data();
  const displayName = String(authUser.displayName || userDoc.displayName || 'GamePlan User').slice(0, 60);
  cloudState.lastSyncedAccountSig = `${displayName}|${userDoc.activeProfileId || ''}`;

  const profilesPath = `users/${uid}/profiles`;
  const profilesQuery = query(
    collection(db, 'users', uid, 'profiles'),
    where('ownerId', '==', uid),
    limit(20),
  );

  let profilesSnap;
  try {
    profilesSnap = await getDocs(profilesQuery);
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, profilesPath);
  }

  if (profilesSnap.empty) {
    await seedCloudFromLocal(authUser);
    attachLiveCloudListeners(uid);
    return;
  }

  const loadedProfiles = [];
  for (const docSnap of profilesSnap.docs) {
    const data = docSnap.data();
    const bets = await loadProfileBetsFromCloud(uid, docSnap.id);
    const profileObj = {
      id: docSnap.id,
      name: data.name || 'User 1',
      prefs: {
        sportOrder: data.sportOrder,
        hiddenSports: data.hiddenSports,
        hiddenTabs: Array.isArray(data.hiddenTabs) ? data.hiddenTabs : [],
        timezone: data.timezone || 'America/New_York',
        favorites: data.favorites,
        strictLiveOnly: Boolean(data.strictLiveOnly),
        unitSize: data.unitSize,
        density: data.density,
        mobileCardMode: data.mobileCardMode,
        streamingPrefs: data.streamingPrefs,
      },
      bets,
    };
    cloudState.lastSyncedProfileSigs.set(docSnap.id, getProfileSignature(profileObj));
    loadedProfiles.push(profileObj);
  }

  cloudState.suppressLocalPush = true;
  try {
    window.gamePlanApp?.applyCloudProfiles?.({
      users: loadedProfiles,
      activeUserId: userDoc.activeProfileId || loadedProfiles[0]?.id,
    });
  } finally {
    cloudState.suppressLocalPush = false;
  }

  attachLiveCloudListeners(uid);
  if (showSyncedToast) {
    window.gamePlanApp?.showToast?.('Settings synced across devices');
  }
}

function attachLiveCloudListeners(uid) {
  clearFirestoreListeners();

  const userPath = `users/${uid}`;
  const userRef = doc(db, 'users', uid);
  cloudState.unsubUserDoc = onSnapshot(
    userRef,
    (snap) => {
      if (!snap.exists() || snap.metadata.hasPendingWrites) return;
      const data = snap.data();
      const nextActiveId = data?.activeProfileId;
      const sig = `${data?.displayName || ''}|${nextActiveId || ''}`;
      if (sig === cloudState.lastSyncedAccountSig) return;
      cloudState.lastSyncedAccountSig = sig;
      const currentSnap = window.gamePlanApp?.getLocalProfilesSnapshot?.();
      if (nextActiveId && currentSnap && currentSnap.activeUserId !== nextActiveId) {
        cloudState.suppressLocalPush = true;
        try {
          window.gamePlanApp?.switchActiveUserFromCloud?.(nextActiveId);
        } finally {
          cloudState.suppressLocalPush = false;
        }
      }
    },
    (error) => {
      handleFirestoreError(error, OperationType.GET, userPath);
    },
  );

  const profilesPath = `users/${uid}/profiles`;
  const profilesQuery = query(
    collection(db, 'users', uid, 'profiles'),
    where('ownerId', '==', uid),
    limit(20),
  );
  cloudState.unsubProfilesCol = onSnapshot(
    profilesQuery,
    (snap) => {
      if (snap.metadata.hasPendingWrites || snap.empty) return;
      const currentLocal = window.gamePlanApp?.getLocalProfilesSnapshot?.();
      if (!currentLocal) return;

      const existingBetsMap = new Map(
        (currentLocal.users || []).map((u) => [u.id, Array.isArray(u.bets) ? u.bets : []]),
      );

      let changed = false;
      const incomingIds = new Set();
      const mergedProfiles = snap.docs.map((docSnap) => {
        incomingIds.add(docSnap.id);
        const data = docSnap.data();
        const nextProfile = {
          id: docSnap.id,
          name: data.name || 'User 1',
          prefs: {
            sportOrder: data.sportOrder,
            hiddenSports: data.hiddenSports,
            hiddenTabs: Array.isArray(data.hiddenTabs) ? data.hiddenTabs : [],
            timezone: data.timezone || 'America/New_York',
            favorites: data.favorites,
            strictLiveOnly: Boolean(data.strictLiveOnly),
            unitSize: data.unitSize,
            density: data.density,
            mobileCardMode: data.mobileCardMode,
            streamingPrefs: data.streamingPrefs,
          },
          bets: existingBetsMap.get(docSnap.id) || [],
        };
        const nextSig = getProfileSignature(nextProfile);
        if (cloudState.lastSyncedProfileSigs.get(docSnap.id) !== nextSig) {
          cloudState.lastSyncedProfileSigs.set(docSnap.id, nextSig);
          changed = true;
        }
        return nextProfile;
      });

      if ((currentLocal.users || []).some((u) => !incomingIds.has(u.id))) {
        changed = true;
      }

      if (!changed) return;

      cloudState.suppressLocalPush = true;
      try {
        window.gamePlanApp?.applyCloudProfiles?.({
          users: mergedProfiles,
          activeUserId: currentLocal.activeUserId,
        });
      } finally {
        cloudState.suppressLocalPush = false;
      }
    },
    (error) => {
      handleFirestoreError(error, OperationType.LIST, profilesPath);
    },
  );
}

async function flushProfileWriteNow(profileObj) {
  const authUser = cloudState.user;
  if (!authUser || !authUser.emailVerified || !db || !profileObj) return;
  const uid = authUser.uid;
  const profileId = sanitizeFirestoreId(profileObj.id, 'user');
  const nextSig = getProfileSignature(profileObj);
  if (cloudState.lastSyncedProfileSigs.get(profileId) === nextSig) return;

  const profilePath = `users/${uid}/profiles/${profileId}`;
  const profileRef = doc(db, 'users', uid, 'profiles', profileId);

  let existingSnap;
  try {
    existingSnap = await getDoc(profileRef);
  } catch (error) {
    handleFirestoreError(error, OperationType.GET, profilePath);
  }

  if (!existingSnap.exists()) {
    await ensureParentUserAccount(authUser, profileId);
    try {
      await setDoc(profileRef, buildSanitizedProfilePayload({ ...profileObj, id: profileId }, uid, true));
      cloudState.lastSyncedProfileSigs.set(profileId, nextSig);
    } catch (error) {
      handleFirestoreError(error, OperationType.CREATE, profilePath);
    }
  } else {
    try {
      await updateDoc(profileRef, buildSanitizedProfilePayload({ ...profileObj, id: profileId }, uid, false));
      cloudState.lastSyncedProfileSigs.set(profileId, nextSig);
    } catch (error) {
      handleFirestoreError(error, OperationType.UPDATE, profilePath);
    }
  }
}

function scheduleProfileSync(profileObj, activeUserId) {
  if (cloudState.suppressLocalPush || !cloudState.user || !cloudState.user.emailVerified || !db || !profileObj) {
    return;
  }
  const profileId = sanitizeFirestoreId(profileObj.id, 'user');
  const cloned = JSON.parse(JSON.stringify(profileObj));
  const nextSig = getProfileSignature(cloned);
  if (cloudState.lastSyncedProfileSigs.get(profileId) === nextSig) {
    syncActiveProfileSelection(activeUserId);
    return;
  }

  cloudState.pendingProfilePayloads.set(profileId, cloned);
  if (cloudState.profileSyncTimers.has(profileId)) {
    clearTimeout(cloudState.profileSyncTimers.get(profileId));
  }
  const timer = setTimeout(() => {
    cloudState.profileSyncTimers.delete(profileId);
    const payload = cloudState.pendingProfilePayloads.get(profileId);
    cloudState.pendingProfilePayloads.delete(profileId);
    if (payload) {
      flushProfileWriteNow(payload).catch(() => {});
    }
  }, 1000);
  cloudState.profileSyncTimers.set(profileId, timer);

  syncActiveProfileSelection(activeUserId);
}

function flushPendingProfileSyncs() {
  if (!cloudState.user || !cloudState.user.emailVerified || !db) return;
  for (const [profileId, timer] of cloudState.profileSyncTimers.entries()) {
    clearTimeout(timer);
    cloudState.profileSyncTimers.delete(profileId);
    const payload = cloudState.pendingProfilePayloads.get(profileId);
    cloudState.pendingProfilePayloads.delete(profileId);
    if (payload) {
      flushProfileWriteNow(payload).catch(() => {});
    }
  }
}

async function syncActiveProfileSelection(activeUserId) {
  if (cloudState.suppressLocalPush || !cloudState.user || !cloudState.user.emailVerified || !db || !activeUserId) {
    return;
  }
  await ensureParentUserAccount(cloudState.user, activeUserId);
}

async function createCloudProfile(profileObj, activeUserId) {
  if (cloudState.suppressLocalPush || !cloudState.user || !cloudState.user.emailVerified || !db || !profileObj) {
    return;
  }
  const uid = cloudState.user.uid;
  const profileId = sanitizeFirestoreId(profileObj.id, 'user');
  await ensureParentUserAccount(cloudState.user, activeUserId || profileId);
  const profilePath = `users/${uid}/profiles/${profileId}`;
  try {
    await setDoc(
      doc(db, 'users', uid, 'profiles', profileId),
      buildSanitizedProfilePayload({ ...profileObj, id: profileId }, uid, true),
    );
    cloudState.lastSyncedProfileSigs.set(profileId, getProfileSignature(profileObj));
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, profilePath);
  }
}

async function deleteCloudProfile(profileId, nextActiveUserId) {
  if (cloudState.suppressLocalPush || !cloudState.user || !cloudState.user.emailVerified || !db || !profileId) {
    return;
  }
  const uid = cloudState.user.uid;
  const safeProfileId = sanitizeFirestoreId(profileId, 'user');
  if (cloudState.profileSyncTimers.has(safeProfileId)) {
    clearTimeout(cloudState.profileSyncTimers.get(safeProfileId));
    cloudState.profileSyncTimers.delete(safeProfileId);
    cloudState.pendingProfilePayloads.delete(safeProfileId);
  }
  const betsPath = `users/${uid}/profiles/${safeProfileId}/bets`;
  try {
    const betsSnap = await getDocs(
      query(
        collection(db, 'users', uid, 'profiles', safeProfileId, 'bets'),
        where('ownerId', '==', uid),
        where('profileId', '==', safeProfileId),
        limit(200),
      ),
    );
    if (!betsSnap.empty) {
      const batch = writeBatch(db);
      betsSnap.docs.forEach((d) => batch.delete(d.ref));
      await batch.commit();
    }
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, betsPath);
  }

  const profilePath = `users/${uid}/profiles/${safeProfileId}`;
  try {
    await deleteDoc(doc(db, 'users', uid, 'profiles', safeProfileId));
    cloudState.lastSyncedProfileSigs.delete(safeProfileId);
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, profilePath);
  }

  if (nextActiveUserId) {
    await ensureParentUserAccount(cloudState.user, nextActiveUserId);
  }
}

async function createCloudBet(profileId, betObj) {
  if (cloudState.suppressLocalPush || !cloudState.user || !cloudState.user.emailVerified || !db || !betObj) {
    return;
  }
  const uid = cloudState.user.uid;
  const safeProfileId = sanitizeFirestoreId(profileId, 'user');
  const safeBetId = sanitizeFirestoreId(betObj.id, 'bet');
  const betPath = `users/${uid}/profiles/${safeProfileId}/bets/${safeBetId}`;
  try {
    await setDoc(
      doc(db, 'users', uid, 'profiles', safeProfileId, 'bets', safeBetId),
      buildSanitizedBetPayload(betObj, uid, safeProfileId),
    );
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, betPath);
  }
}

async function updateCloudBetStatus(profileId, betObj, previousStatus, newStatus) {
  if (cloudState.suppressLocalPush || !cloudState.user || !cloudState.user.emailVerified || !db || !betObj) {
    return;
  }
  const uid = cloudState.user.uid;
  const safeProfileId = sanitizeFirestoreId(profileId, 'user');
  const safeBetId = sanitizeFirestoreId(betObj.id, 'bet');
  const betPath = `users/${uid}/profiles/${safeProfileId}/bets/${safeBetId}`;
  const betRef = doc(db, 'users', uid, 'profiles', safeProfileId, 'bets', safeBetId);

  if (previousStatus === 'pending') {
    try {
      await updateDoc(betRef, {
        status: newStatus,
        updatedAt: serverTimestamp(),
      });
      return;
    } catch (error) {
      handleFirestoreError(error, OperationType.UPDATE, betPath);
    }
  }

  // Settled bets are terminal-locked in Firestore rules; replace cleanly if user re-grades
  try {
    await deleteDoc(betRef);
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, betPath);
  }
  try {
    await setDoc(betRef, buildSanitizedBetPayload({ ...betObj, status: newStatus }, uid, safeProfileId));
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, betPath);
  }
}

async function deleteCloudBet(profileId, betId) {
  if (cloudState.suppressLocalPush || !cloudState.user || !cloudState.user.emailVerified || !db || !betId) {
    return;
  }
  const uid = cloudState.user.uid;
  const safeProfileId = sanitizeFirestoreId(profileId, 'user');
  const safeBetId = sanitizeFirestoreId(betId, 'bet');
  const betPath = `users/${uid}/profiles/${safeProfileId}/bets/${safeBetId}`;
  try {
    await deleteDoc(doc(db, 'users', uid, 'profiles', safeProfileId, 'bets', safeBetId));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, betPath);
  }
}

async function clearCloudBets(profileId) {
  if (cloudState.suppressLocalPush || !cloudState.user || !cloudState.user.emailVerified || !db || !profileId) {
    return;
  }
  const uid = cloudState.user.uid;
  const safeProfileId = sanitizeFirestoreId(profileId, 'user');
  const betsPath = `users/${uid}/profiles/${safeProfileId}/bets`;
  try {
    const snap = await getDocs(
      query(
        collection(db, 'users', uid, 'profiles', safeProfileId, 'bets'),
        where('ownerId', '==', uid),
        where('profileId', '==', safeProfileId),
        limit(200),
      ),
    );
    if (snap.empty) return;
    const batch = writeBatch(db);
    snap.docs.forEach((d) => batch.delete(d.ref));
    await batch.commit();
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, betsPath);
  }
}

async function replaceAllCloudProfiles(usersList, activeUserId) {
  if (cloudState.suppressLocalPush || !cloudState.user || !cloudState.user.emailVerified || !db) {
    return;
  }
  const uid = cloudState.user.uid;
  const existingSnap = await getDocs(
    query(collection(db, 'users', uid, 'profiles'), where('ownerId', '==', uid), limit(20)),
  ).catch((error) => handleFirestoreError(error, OperationType.LIST, `users/${uid}/profiles`));

  const keepIds = new Set((usersList || []).map((u) => sanitizeFirestoreId(u.id, 'user')));
  for (const docSnap of existingSnap.docs) {
    if (!keepIds.has(docSnap.id)) {
      await deleteCloudProfile(docSnap.id, activeUserId);
    }
  }
  await seedCloudFromLocal(cloudState.user);
}

async function signInWithGoogle() {
  if (!auth || !googleProvider) return;
  try {
    await signInWithPopup(auth, googleProvider);
  } catch (error) {
    if (error?.code === 'auth/popup-closed-by-user') return;
    cloudState.lastError = error?.message || 'Sign-in failed';
    notifyAuthStateUi();
    window.gamePlanApp?.showToast?.('Google sign-in failed — please allow popups and try again');
  }
}

async function signOutUser() {
  if (!auth) return;
  flushPendingProfileSyncs();
  clearFirestoreListeners();
  cloudState.lastSyncedAccountSig = '';
  cloudState.lastSyncedProfileSigs.clear();
  try {
    await signOut(auth);
    window.gamePlanApp?.showToast?.('Signed out of cloud sync');
  } catch (_e) {
    window.gamePlanApp?.showToast?.('Unable to sign out');
  }
}

async function syncNow() {
  if (!cloudState.user || !cloudState.user.emailVerified || !db) return;
  cloudState.isSyncing = true;
  notifyAuthStateUi();
  try {
    flushPendingProfileSyncs();
    await hydrateFromCloud(cloudState.user, true);
  } catch (error) {
    cloudState.lastError = error?.message || 'Sync failed';
    window.gamePlanApp?.showToast?.('Unable to sync settings right now');
  } finally {
    cloudState.isSyncing = false;
    notifyAuthStateUi();
  }
}

async function initFirebaseSync() {
  try {
    const cfg = await fetch('./firebase-applet-config.json').then((r) => {
      if (!r.ok) throw new Error('Missing Firebase config');
      return r.json();
    });
    firebaseApp = initializeApp(cfg);
    auth = getAuth(firebaseApp);
    try {
      db = initializeFirestore(
        firebaseApp,
        { experimentalAutoDetectLongPolling: true },
        cfg.firestoreDatabaseId,
      );
    } catch (_e) {
      db = getFirestore(firebaseApp, cfg.firestoreDatabaseId);
    }
    googleProvider = new GoogleAuthProvider();
    googleProvider.setCustomParameters({ prompt: 'select_account' });

    if (typeof window !== 'undefined') {
      testConnection();
      window.addEventListener('pagehide', flushPendingProfileSyncs);
      document.addEventListener('visibilitychange', () => {
        if (document.hidden) flushPendingProfileSyncs();
      });
    }

    onAuthStateChanged(auth, async (user) => {
      cloudState.ready = true;
      cloudState.user = user || null;
      cloudState.lastError = null;
      notifyAuthStateUi();

      if (user) {
        if (!user.emailVerified) {
          cloudState.lastError = 'Please verify your Google account email to enable cloud sync.';
          notifyAuthStateUi();
          return;
        }
        cloudState.isSyncing = true;
        notifyAuthStateUi();
        try {
          await hydrateFromCloud(user, false);
        } catch (error) {
          cloudState.lastError = error?.message || 'Cloud sync failed';
        } finally {
          cloudState.isSyncing = false;
          notifyAuthStateUi();
        }
      } else {
        clearFirestoreListeners();
        cloudState.lastSyncedAccountSig = '';
        cloudState.lastSyncedProfileSigs.clear();
      }
    });
  } catch (error) {
    cloudState.ready = true;
    cloudState.lastError = error?.message || 'Firebase unavailable';
    notifyAuthStateUi();
  }
}

window.gamePlanCloud = {
  getState: () => ({
    ready: cloudState.ready,
    isSignedIn: Boolean(cloudState.user),
    isSyncing: cloudState.isSyncing,
    lastError: cloudState.lastError,
    user: cloudState.user
      ? {
          uid: cloudState.user.uid,
          displayName: cloudState.user.displayName || 'Google Account',
          email: cloudState.user.email || '',
          photoURL: cloudState.user.photoURL || '',
          emailVerified: Boolean(cloudState.user.emailVerified),
        }
      : null,
  }),
  signInWithGoogle,
  signOutUser,
  syncNow,
  scheduleProfileSync,
  syncActiveProfileSelection,
  createCloudProfile,
  deleteCloudProfile,
  createCloudBet,
  updateCloudBetStatus,
  deleteCloudBet,
  clearCloudBets,
  replaceAllCloudProfiles,
};

initFirebaseSync();
