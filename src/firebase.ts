import { initializeApp } from "firebase/app";
import {
  getAuth,
  GoogleAuthProvider,
  signInWithPopup,
  signOut,
  type User,
} from "firebase/auth";
import {
  doc,
  getDocFromServer,
  getFirestore,
} from "firebase/firestore";
import firebaseConfig from "../firebase-applet-config.json";

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app, firebaseConfig.firestoreDatabaseId);
export const auth = getAuth(app);

export const ADMIN_EMAILS = [
  "lalagamaa77@gmail.com",
  "sagamap.15@gmail.com",
];

export interface ResolvedAuthInfo {
  email: string;
  emailVerified: boolean;
  isAdmin: boolean;
  providerIds: string[];
  uid: string;
}

export async function resolveAuthInfo(user: User | null): Promise<ResolvedAuthInfo | null> {
  if (!user) return null;

  let tokenEmail = "";
  let tokenVerified = false;
  try {
    const tokenResult = await user.getIdTokenResult();
    if (typeof tokenResult.claims.email === "string") {
      tokenEmail = tokenResult.claims.email.trim().toLowerCase();
    }
    tokenVerified = tokenResult.claims.email_verified === true;
  } catch {
    // Ignore token decode errors, fall back to User properties
  }

  const providerEmail =
    user.providerData
      ?.find((p) => typeof p?.email === "string" && p.email.trim().length > 0)
      ?.email?.trim()
      .toLowerCase() ?? "";

  const userEmail = user.email?.trim().toLowerCase() ?? "";
  const resolvedEmail = userEmail || tokenEmail || providerEmail;
  const emailVerified = Boolean(user.emailVerified || tokenVerified);
  const providerIds = user.providerData?.map((p) => p.providerId).filter(Boolean) ?? [];

  const isAdmin =
    Boolean(resolvedEmail) &&
    emailVerified &&
    ADMIN_EMAILS.includes(resolvedEmail);

  return {
    email: resolvedEmail,
    emailVerified,
    isAdmin,
    providerIds,
    uid: user.uid,
  };
}

export function isAdminUser(user: User | null): boolean {
  if (!user || !user.email || !user.emailVerified) return false;
  return ADMIN_EMAILS.includes(user.email.trim().toLowerCase());
}

export async function signInAdminWithGoogle(): Promise<User> {
  const provider = new GoogleAuthProvider();
  provider.addScope("email");
  provider.addScope("profile");
  provider.setCustomParameters({ prompt: "select_account" });
  const cred = await signInWithPopup(auth, provider);
  return cred.user;
}

export async function signOutAdmin(): Promise<void> {
  await signOut(auth);
}

export enum OperationType {
  CREATE = "create",
  UPDATE = "update",
  DELETE = "delete",
  LIST = "list",
  GET = "get",
  WRITE = "write",
}

export interface FirestoreErrorInfo {
  error: string;
  operationType: OperationType;
  path: string | null;
  authInfo: {
    userId?: string | null;
    email?: string | null;
    emailVerified?: boolean | null;
    isAnonymous?: boolean | null;
    tenantId?: string | null;
    providerInfo?: {
      providerId?: string | null;
      email?: string | null;
    }[];
  };
}

export function handleFirestoreError(
  error: unknown,
  operationType: OperationType,
  path: string | null
): never {
  const errInfo: FirestoreErrorInfo = {
    error: error instanceof Error ? error.message : String(error),
    authInfo: {
      userId: auth.currentUser?.uid,
      email: auth.currentUser?.email,
      emailVerified: auth.currentUser?.emailVerified,
      isAnonymous: auth.currentUser?.isAnonymous,
      tenantId: auth.currentUser?.tenantId,
      providerInfo:
        auth.currentUser?.providerData?.map((provider) => ({
          providerId: provider.providerId,
          email: provider.email,
        })) || [],
    },
    operationType,
    path,
  };
  console.error("Firestore Error: ", JSON.stringify(errInfo));
  throw new Error(JSON.stringify(errInfo));
}

async function testConnection() {
  try {
    await getDocFromServer(doc(db, "test", "connection"));
  } catch (error) {
    if (
      error instanceof Error &&
      error.message.includes("the client is offline")
    ) {
      console.error("Please check your Firebase configuration.");
    }
  }
}

void testConnection();
