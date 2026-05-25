import React, {
  DependencyList,
  createContext,
  useContext,
  ReactNode,
  useMemo,
} from "react";
import { FirebaseApp } from "firebase/app";
import { Firestore } from "firebase/firestore";
import { FirebaseStorage } from "firebase/storage";
import { FirebaseErrorListener } from "@/components/FirebaseErrorListener";

interface FirebaseProviderProps {
  children: ReactNode;
  firebaseApp: FirebaseApp;
  firestore: Firestore;
  storage: FirebaseStorage;
}

// Combined state for the Firebase context
export interface FirebaseContextState {
  areServicesAvailable: boolean; // True if core services (app, firestore, auth instance) are provided
  firebaseApp: FirebaseApp | null;
  firestore: Firestore | null;
  storage: FirebaseStorage | null;
}

// Return type for useFirebase()
export interface FirebaseServicesAndUser {
  firebaseApp: FirebaseApp | null;
  firestore: Firestore | null;
  storage: FirebaseStorage | null;
}

// React Context
export const FirebaseContext = createContext<FirebaseContextState | undefined>(
  undefined,
);

/**
 * FirebaseProvider manages and provides Firebase services and user authentication state.
 */
export const FirebaseProvider: React.FC<FirebaseProviderProps> = ({
  children,
  firebaseApp,
  firestore,
  storage,
}) => {
  // Memoize the context value
  const contextValue = useMemo((): FirebaseContextState => {
    const servicesAvailable = !!(firebaseApp && firestore && storage);
    return {
      areServicesAvailable: servicesAvailable,
      firebaseApp: servicesAvailable ? firebaseApp : null,
      firestore: servicesAvailable ? firestore : null,
      storage: servicesAvailable ? storage : null,
    };
  }, [firebaseApp, firestore, storage]);

  return (
    <FirebaseContext.Provider value={contextValue}>
      <FirebaseErrorListener />
      {children}
    </FirebaseContext.Provider>
  );
};

/**
 * Hook to access core Firebase services and user authentication state.
 * Throws error if core services are not available or used outside provider.
 */
export const useFirebase = (): FirebaseServicesAndUser => {
  const context = useContext(FirebaseContext);

  if (context === undefined) {
    throw new Error("useFirebase must be used within a FirebaseProvider.");
  }

  // This hook now returns the context directly, allowing consumers to check for nulls
  // if they are rendered in a part of the tree where context is not yet available.
  return {
    firebaseApp: context.firebaseApp,
    firestore: context.firestore,
    storage: context.storage,
  };
};

/** Hook to access Firestore instance. Throws an error if not available. */
export const useFirestore = (): Firestore => {
  const { firestore } = useFirebase();
  if (!firestore) {
    throw new Error(
      "useFirestore must be used within an initialized FirebaseProvider context.",
    );
  }
  return firestore;
};

/** Hook to access Firebase App instance. Throws an error if not available. */
export const useFirebaseApp = (): FirebaseApp => {
  const { firebaseApp } = useFirebase();
  if (!firebaseApp) {
    throw new Error(
      "useFirebaseApp must be used within an initialized FirebaseProvider context.",
    );
  }
  return firebaseApp;
};

/** Hook to access Firebase Storage instance. Throws an error if not available. */
export const useStorage = (): FirebaseStorage => {
  const { storage } = useFirebase();
  if (!storage) {
    throw new Error(
      "useStorage must be used within an initialized FirebaseProvider context.",
    );
  }
  return storage;
};

type MemoFirebase<T> = T & { __memo?: boolean };

export function useMemoFirebase<T>(
  factory: () => T,
  deps: DependencyList,
): T | MemoFirebase<T> {
  // The caller owns the dependency list for this wrapper.
  // eslint-disable-next-line react-hooks/exhaustive-deps
  const memoized = useMemo(factory, deps);

  if (typeof memoized !== "object" || memoized === null) return memoized;
  (memoized as MemoFirebase<T>).__memo = true;

  return memoized;
}
