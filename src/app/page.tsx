// src/app/page.tsx

import { supabase } from "@/lib/supabase";

type Cook = {
  id: string;
  name: string;
  photo_url?: string;
  location?: string;
  description?: string;
};

export default async function HomePage() {
  const { data: cooks, error } = await supabase
    .from("cooks")
    .select("*")
    .eq("is_active", true);

  if (error) {
    return <p>Error loading cooks: {error.message}</p>;
  }

  return (
    <div style={{ padding: "20px", fontFamily: "sans-serif" }}>
      <h1
        style={{ fontSize: "28px", fontWeight: "bold", marginBottom: "10px" }}
      >
        🍛 Welcome to kothu.mv
      </h1>
      <p style={{ marginBottom: "20px" }}>
        Choose from home cooks and restaurants near you.
      </p>
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
          gap: "20px",
        }}
      >
        {cooks?.map((cook: Cook) => (
          <a
            href={`/cook/${cook.id}`}
            key={cook.id}
            style={{
              display: "block",
              border: "1px solid #ddd",
              padding: "15px",
              borderRadius: "8px",
              textDecoration: "none",
              color: "#000",
              backgroundColor: "#fdfdfd",
            }}
          >
            <img
              src={
                cook.photo_url ||
                "https://via.placeholder.com/300x200?text=No+Image"
              }
              alt={cook.name}
              style={{
                width: "100%",
                height: "150px",
                objectFit: "cover",
                borderRadius: "6px",
              }}
            />
            <h2 style={{ fontSize: "20px", margin: "10px 0 5px" }}>
              {cook.name}
            </h2>
            <p style={{ color: "#555" }}>
              {cook.location || "Location unknown"}
            </p>
          </a>
        ))}
      </div>
    </div>
  );
}
