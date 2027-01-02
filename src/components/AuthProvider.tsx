"use client";

import { createContext, useContext, useEffect, useState } from "react";
import { getSupabase } from "@/lib/supabase";

// 지금 누가 로그인했는지 모든 페이지에 알려 줘요. 쓰는 법: const { status, profile } = useAuth();
export type Profile = { id: string; name: string; role: "member" | "admin" };
type Auth = {
  status: "loading" | "out" | "in" | "error"; // 확인 중 | 로그아웃 | 로그인 | 회원 정보를 못 불러옴
  email: string;
  profile: Profile | null;
};

const AuthContext = createContext<Auth>({ status: "loading", email: "", profile: null });
export const useAuth = () => useContext(AuthContext);

export default function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<{ id: string; email: string } | null | undefined>(undefined);
  const [loaded, setLoaded] = useState<{ id: string; profile: Profile | null } | null>(null);
  const userId = user?.id;

  // 로그인·로그아웃이 일어날 때마다 알림을 받아요
  useEffect(() => {
    const { data } = getSupabase().auth.onAuthStateChange((_event, session) => {
      setUser(session ? { id: session.user.id, email: session.user.email ?? "" } : null);
    });
    return () => data.subscription.unsubscribe();
  }, []);

  // 로그인한 사람의 이름과 권한(부원·운영자)을 불러와요
  useEffect(() => {
    if (!userId) return;
    let cancelled = false;
    getSupabase()
      .from("profiles")
      .select("id, name, role")
      .eq("id", userId)
      .maybeSingle<Profile>()
      .then(({ data }) => {
        if (!cancelled) setLoaded({ id: userId, profile: data });
      });
    return () => {
      cancelled = true;
    };
  }, [userId]);

  const profile = user && loaded?.id === user.id ? loaded.profile : null;
  const status =
    user === undefined ? "loading" : user === null ? "out" : loaded?.id !== user.id ? "loading" : profile ? "in" : "error";

  return <AuthContext value={{ status, email: user?.email ?? "", profile }}>{children}</AuthContext>;
}
