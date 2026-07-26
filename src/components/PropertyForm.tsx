import { useState } from "react";
import { generateDescription } from "../services/aiService";

const PropertyForm = () => {
  const [title, setTitle] = useState("");
  const [type, setType] = useState("");
  const [location, setLocation] = useState("");
  const [features, setFeatures] = useState("");

  const [description, setDescription] = useState("");
  const [loading, setLoading] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleGenerate = async () => {
    if (!title || !type || !location || !features) {
      alert("Please fill in all fields.");
      return;
    }

    try {
      setLoading(true);

      const result = await generateDescription({
        title,
        type,
        location,
        features,
      });

      setDescription(result.description);
      setCopied(false);
    } catch (error) {
      console.error(error);
      alert("Failed to generate description.");
    } finally {
      setLoading(false);
    }
  };

  const handleCopy = async () => {
    if (!description) return;

    try {
      await navigator.clipboard.writeText(description);
      setCopied(true);

      setTimeout(() => {
        setCopied(false);
      }, 2000);
    } catch (error) {
      console.error(error);
      alert("Failed to copy description.");
    }
  };

  const handleClear = () => {
    setTitle("");
    setType("");
    setLocation("");
    setFeatures("");
    setDescription("");
    setCopied(false);
  };

  return (
    <div
      style={{
        maxWidth: "700px",
        margin: "40px auto",
        padding: "20px",
        fontFamily: "Arial",
      }}
    >
      <h1>AI Property Description Generator</h1>

      <div style={{ marginBottom: "15px" }}>
        <label>Property Title</label>

        <input
          type="text"
          placeholder="Luxury Apartment"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          style={{
            width: "100%",
            padding: "10px",
            marginTop: "5px",
          }}
        />
      </div>

      <div style={{ marginBottom: "15px" }}>
        <label>Property Type</label>

        <input
          type="text"
          placeholder="Apartment"
          value={type}
          onChange={(e) => setType(e.target.value)}
          style={{
            width: "100%",
            padding: "10px",
            marginTop: "5px",
          }}
        />
      </div>

      <div style={{ marginBottom: "15px" }}>
        <label>Location</label>

        <input
          type="text"
          placeholder="Ibadan, Nigeria"
          value={location}
          onChange={(e) => setLocation(e.target.value)}
          style={{
            width: "100%",
            padding: "10px",
            marginTop: "5px",
          }}
        />
      </div>

      <div style={{ marginBottom: "15px" }}>
        <label>Features</label>

        <textarea
          rows={6}
          placeholder="3 Bedrooms, Swimming Pool, Modern Kitchen..."
          value={features}
          onChange={(e) => setFeatures(e.target.value)}
          style={{
            width: "100%",
            padding: "10px",
            marginTop: "5px",
          }}
        />
      </div>

      <div
        style={{
          display: "flex",
          gap: "10px",
          marginBottom: "20px",
        }}
      >
        <button
          onClick={handleGenerate}
          disabled={loading}
          style={{
            padding: "12px 20px",
            cursor: "pointer",
          }}
        >
          {loading ? "Generating..." : "Generate Description"}
        </button>

        <button
          onClick={handleClear}
          style={{
            padding: "12px 20px",
            cursor: "pointer",
          }}
        >
          Clear
        </button>
      </div>

      {description && (
        <div
          style={{
            marginTop: "30px",
            padding: "20px",
            border: "1px solid #ddd",
            borderRadius: "8px",
            background: "#f8f8f8",
          }}
        >
          <h2>Generated Description</h2>

          <p
            style={{
              lineHeight: 1.8,
              whiteSpace: "pre-wrap",
            }}
          >
            {description}
          </p>

          <button
            onClick={handleCopy}
            style={{
              marginTop: "20px",
              padding: "10px 18px",
              cursor: "pointer",
            }}
          >
            📋 Copy Description
          </button>

          {copied && (
            <p
              style={{
                color: "green",
                marginTop: "10px",
                fontWeight: "bold",
              }}
            >
              ✓ Description copied!
            </p>
          )}
        </div>
      )}
    </div>
  );
};

export default PropertyForm;