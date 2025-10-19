import { useEffect, useState } from "react";

export function ProfilePage() {
  const [user, setUser] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const API_URL = import.meta.env.VITE_API_URL;

  useEffect(() => {
    const fetchProfile = async () => {
      const token = localStorage.getItem("token");
      if (!token) {
        console.log("No token found");
        setLoading(false);
        return;
      }

      try {
        const res = await fetch(`${API_URL}/auth/profile`, {
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
        });

        const data = await res.json();
        console.log("Profile response:", data);

        if (data.success) {
          setUser(data.user);
        } else {
          console.error("Profile error:", data.message);
        }
      } catch (err) {
        console.error("Error fetching profile:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchProfile();
  }, []);

  if (loading) return <p className="text-center mt-10">Loading profile...</p>;

  if (!user)
    return <p className="text-center mt-10 text-red-500">No profile found</p>;

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-[#F8FAFC] text-[#0A2463]">
      <h1 className="text-2xl font-bold mb-4">Welcome, {user.name} 👋</h1>
      <p>Email: {user.email}</p>
      <p>User ID: {user._id}</p>
    </div>
  );
}
