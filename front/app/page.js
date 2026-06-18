"use client"; // 1. localStorage və useEffect istifadəsi üçün mütləqdir

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

export default function Home() {
  const [loading, setLoading] = useState(true);
  const [userEmail, setUserEmail] = useState("");
  const router = useRouter();

  useEffect(() => {
    // Səhifə brauzerdə yüklənən kimi tokeni yoxlayırıq
    const token = localStorage.getItem("token");

    if (!token) {
      // Token yoxdursa, istifadəçini daxil olmağa məcbur edirik (qovuruq)
      router.push("/login");
    } else {
      // 💡 TODO: Kimin daxil olduğunu göstərmək üçün tokeni decode edirik
      try {
        // JWT-nin orta hissəsində (payload) istifadəçi məlumatları olur
        const base64Url = token.split(".")[1];
        const base64 = base64Url.replace(/-/g, "+").replace(/_/g, "/");
        const jsonPayload = decodeURIComponent(
          atob(base64)
            .split("")
            .map((c) => "%" + ("00" + c.charCodeAt(0).toString(16)).slice(-2))
            .join("")
        );
        
        const payload = JSON.parse(jsonPayload);
        setUserEmail(payload.email); // Tokenin içindən emaili götürüb state-ə yazırıq
      } catch (error) {
        console.error("Token decode edilə bilmədi:", error);
      }

      setLoading(false); // Yüklənmə bitdi, səhifəni göstər
    }
  }, [router]);

  // 💡 TODO: Çıxış düyməsini işlək vəziyyətə gətiririk
  const handleLogout = () => {
    localStorage.removeItem("token"); // Tokeni silirik
    router.push("/login"); // Login səhifəsinə yönləndiririk
  };

  // Giriş yoxlanışı bitənə qədər ekran boş qalmasın deyə yüklənir mətni
  if (loading) {
    return (
      <main className="flex flex-1 flex-col items-center justify-center p-8">
        <p className="text-zinc-500">Loading...</p>
      </main>
    );
  }

  return (
    <main className="flex flex-1 flex-col items-center justify-center gap-6 p-8">
      <h1 className="text-3xl font-semibold tracking-tight">
        You are in, my friend
      </h1>

      {/* Giriş edən istifadəçinin emailini bura yazdırırıq */}
      {userEmail && (
        <p className="text-sm font-medium bg-zinc-100 text-zinc-800 px-3 py-1 rounded-full">
          Logged in as: <strong>{userEmail}</strong>
        </p>
      )}

      <p className="text-zinc-500">
        This page should only be visible to logged in users.
      </p>

      {/* onClick={handleLogout} əlavə edərək düyməni canlandırdıq */}
      <button
        type="button"
        onClick={handleLogout}
        className="rounded-full bg-black px-6 py-2 font-medium text-white transition-colors hover:bg-zinc-700"
      >
        Log out
      </button>
    </main>
  );
}