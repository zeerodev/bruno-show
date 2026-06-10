"use client";

import { useEffect, useState } from "react";

export type Role = "free" | "premium" | "admin";

export type MockUser = {
  name: string;
  role: Role;
};

const KEY = "bas-mock-user";
const EVT = "bas-mock-auth";

export const ROLE_LABEL: Record<Role, string> = {
  free: "Conta gratuita",
  premium: "Assinante",
  admin: "Admin",
};

export function getUser(): MockUser | null {
  if (typeof window === "undefined") return null;
  try {
    return JSON.parse(window.localStorage.getItem(KEY) ?? "null");
  } catch {
    return null;
  }
}

export function setUser(user: MockUser | null) {
  if (user) {
    window.localStorage.setItem(KEY, JSON.stringify(user));
  } else {
    window.localStorage.removeItem(KEY);
  }
  window.dispatchEvent(new Event(EVT));
}

/** sessão mockada, persistida em localStorage; `undefined` = ainda carregando */
export function useMockUser(): MockUser | null | undefined {
  const [user, set] = useState<MockUser | null | undefined>(undefined);

  useEffect(() => {
    const sync = () => set(getUser());
    sync();
    window.addEventListener(EVT, sync);
    window.addEventListener("storage", sync);
    return () => {
      window.removeEventListener(EVT, sync);
      window.removeEventListener("storage", sync);
    };
  }, []);

  return user;
}
