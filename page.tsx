"use client";

import { useState, useEffect, ChangeEvent } from "react";

interface Post {
  id: number;
  title: string;
  content: string;
  image: string | null;
}

export default function Dashboard() {
  const [posts, setPosts] = useState<Post[]>([]);
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [image, setImage] = useState<string | null>(null);
  const [editingId, setEditingId] = useState<number | null>(null);

useEffect(() => {
  const savedPosts = localStorage.getItem("dashboard_postlar");
  if (savedPosts) {
    try {
      setPosts(JSON.parse(savedPosts));
    } catch (error) {
      console.error("Xatolik yuz berdi", error);
    }
  }
}, []);

useEffect(() => {
  localStorage.setItem("dashboard_postlar", JSON.stringify(posts));
}, [posts]);

  const handleImageChange = (e: ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      const reader = new FileReader();
      
      reader.onloadend = () => {
        setImage(reader.result as string);
      };
      
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = () => {
    if (!title || !content) return;

    if (editingId !== null) {
      setPosts(
        posts.map((post) =>
          post.id === editingId ? { ...post, title, content, image } : post
        )
      );
      setEditingId(null);
    } else {
      const newPost: Post = {
        id: Date.now(),
        title,
        content,
        image,
      };
      setPosts([newPost, ...posts]);
    }

    setTitle("");
    setContent("");
    setImage(null);
  };

  const handleEdit = (post: Post) => {
    setEditingId(post.id);
    setTitle(post.title);
    setContent(post.content);
    setImage(post.image);
  };

  const handleDelete = (id: number) => {
    setPosts(posts.filter((post) => post.id !== id));
  };

  return (
    <div style={{ backgroundColor: "#f9fafb", minHeight: "100vh", padding: "40px 20px", fontFamily: "sans-serif", color: "#333" }}>
      <div style={{ maxWidth: "700px", margin: "0 auto" }}>
        
        <h1 style={{ fontSize: "2rem", fontWeight: "600", marginBottom: "24px", color: "#111827" }}>
          Dashboard
        </h1>

        <div style={{ backgroundColor: "#ffffff", padding: "24px", borderRadius: "12px", boxShadow: "0 4px 6px -1px rgba(0, 0, 0, 0.05)", marginBottom: "32px", border: "1px solid #e5e7eb" }}>
          <h2 style={{ fontSize: "1.25rem", marginBottom: "16px", color: "#374151" }}>
            {editingId !== null ? "Edit Post" : "Create New Post"}
          </h2>
          
          <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
            <input
              type="text"
              placeholder="Post Title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              style={{ padding: "12px", borderRadius: "8px", border: "1px solid #d1d5db", fontSize: "1rem", outline: "none" }}
            />
            <textarea
              placeholder="What's on your mind?"
              value={content}
              onChange={(e) => setContent(e.target.value)}
              style={{ padding: "12px", borderRadius: "8px", border: "1px solid #d1d5db", fontSize: "1rem", minHeight: "120px", outline: "none", resize: "vertical" }}
            />
            
            <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
              <input 
                type="file" 
                accept="image/*" 
                onChange={handleImageChange} 
                style={{ fontSize: "0.9rem" }}
              />
              {image && (
                <div style={{ position: "relative" }}>
                  <img src={image} alt="Preview" style={{ height: "60px", width: "60px", objectFit: "cover", borderRadius: "8px" }} />
                  <button 
                    onClick={() => setImage(null)} 
                    style={{ position: "absolute", top: "-5px", right: "-5px", background: "red", color: "white", border: "none", borderRadius: "50%", width: "20px", height: "20px", cursor: "pointer", fontSize: "12px" }}>
                    ×
                  </button>
                </div>
              )}
            </div>
            
            <button 
              onClick={handleSubmit}
              style={{ backgroundColor: editingId !== null ? "#10b981" : "#3b82f6", color: "white", padding: "12px", borderRadius: "8px", border: "none", fontSize: "1rem", fontWeight: "600", cursor: "pointer", marginTop: "8px" }}>
              {editingId !== null ? "Update Post" : "Publish Post"}
            </button>
          </div>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
          {posts.length === 0 ? (
            <p style={{ textAlign: "center", color: "#6b7280", marginTop: "20px" }}>Xali postlar yoq</p>
          ) : (
            posts.map((post) => (
              <div key={post.id} style={{ backgroundColor: "#ffffff", borderRadius: "12px", boxShadow: "0 2px 4px -1px rgba(0, 0, 0, 0.05)", border: "1px solid #e5e7eb", overflow: "hidden" }}>
                {post.image && (
                  <div style={{ width: "100%", height: "250px", overflow: "hidden", backgroundColor: "#f3f4f6" }}>
                    <img src={post.image} alt={post.title} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
                  </div>
                )}
                <div style={{ padding: "20px" }}>
                  <h3 style={{ fontSize: "1.5rem", marginTop: "0", marginBottom: "8px", color: "#111827" }}>{post.title}</h3>
                  <p style={{ color: "#4b5563", lineHeight: "1.6", marginBottom: "20px", whiteSpace: "pre-wrap" }}>{post.content}</p>
                  
                  <div style={{ display: "flex", gap: "10px", borderTop: "1px solid #f3f4f6", paddingTop: "16px" }}>
                    <button 
                      onClick={() => handleEdit(post)}
                      style={{ padding: "8px 16px", backgroundColor: "#f3f4f6", color: "#374151", border: "none", borderRadius: "6px", cursor: "pointer", fontWeight: "500" }}>
                      Edit
                    </button>
                    <button 
                      onClick={() => handleDelete(post.id)}
                      style={{ padding: "8px 16px", backgroundColor: "#fee2e2", color: "#ef4444", border: "none", borderRadius: "6px", cursor: "pointer", fontWeight: "500" }}>
                      Delete
                    </button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}