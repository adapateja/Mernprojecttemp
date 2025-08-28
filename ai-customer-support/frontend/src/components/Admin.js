import React, { useState } from "react";
import axios from "axios";

const Admin = () => {
  const [q, setQ] = useState("");
  const [a, setA] = useState("");

  const handleUpload = async () => {
    await axios.post("http://localhost:5000/api/admin/faq", {
      question: q,
      answer: a
    });
    setQ(""); setA("");
  };

  return (
    <div>
      <h2>Upload FAQ</h2>
      <input placeholder="Question" value={q} onChange={(e) => setQ(e.target.value)} />
      <input placeholder="Answer" value={a} onChange={(e) => setA(e.target.value)} />
      <button onClick={handleUpload}>Upload</button>
    </div>
  );
};

export default Admin;
