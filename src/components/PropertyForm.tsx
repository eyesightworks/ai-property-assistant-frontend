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

    await navigator.clipboard.writeText(description);
    setCopied(true);

    setTimeout(() => {
      setCopied(false);
    }, 2000);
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
        width: "100%",
        maxWidth: "760px",
        background: "#ffffff",
        borderRadius: "18px",
        padding: "40px",
        boxShadow: "0 12px 35px rgba(0,0,0,.08)",
      }}
    >
      {/* Header */}

      <div
        style={{
          textAlign: "center",
          marginBottom: "35px",
        }}
      >
        <div
          style={{
            fontSize: "54px",
            marginBottom: "10px",
          }}
        >
          🏡
        </div>

        <h1
          style={{
            fontSize: "34px",
            color: "#1e3a8a",
            marginBottom: "10px",
          }}
        >
          Property Description Generator
        </h1>

        <p
          style={{
            color: "#6b7280",
            fontSize: "17px",
          }}
        >
          Create professional real estate listings in seconds.
        </p>
      </div>

      {/* Property Title */}

      <div style={{ marginBottom: "20px" }}>
        <label>Property Title</label>

        <input
          type="text"
          placeholder="Luxury Apartment"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          style={{
            width: "100%",
            padding: "14px",
            marginTop: "8px",
            borderRadius: "8px",
            border: "1px solid #d1d5db",
            outline: "none",
          }}
        />
      </div>

      {/* Property Type */}

      <div style={{ marginBottom: "20px" }}>
        <label>Property Type</label>

        <input
          type="text"
          placeholder="Apartment"
          value={type}
          onChange={(e) => setType(e.target.value)}
          style={{
            width: "100%",
            padding: "14px",
            marginTop: "8px",
            borderRadius: "8px",
            border: "1px solid #d1d5db",
            outline: "none",
          }}
        />
      </div>

      {/* Location */}

      <div style={{ marginBottom: "20px" }}>
        <label>Location</label>

        <input
          type="text"
          placeholder="Lagos, Nigeria"
          value={location}
          onChange={(e) => setLocation(e.target.value)}
          style={{
            width: "100%",
            padding: "14px",
            marginTop: "8px",
            borderRadius: "8px",
            border: "1px solid #d1d5db",
            outline: "none",
          }}
        />
      </div>

      {/* Features */}

      <div style={{ marginBottom: "25px" }}>
        <label>Features</label>

        <textarea
          rows={6}
          placeholder="4 Bedrooms, Swimming Pool, Modern Kitchen, Security..."
          value={features}
          onChange={(e) => setFeatures(e.target.value)}
          style={{
            width: "100%",
            padding: "14px",
            marginTop: "8px",
            borderRadius: "8px",
            border: "1px solid #d1d5db",
            resize: "vertical",
            outline: "none",
          }}
        />
      </div>

      {/* Buttons */}

      <div
        style={{
          display: "flex",
          gap: "12px",
          flexWrap: "wrap",
          marginBottom: "30px",
        }}
      >
        <button
          onClick={handleGenerate}
          disabled={loading}
          style={{
            background: "#2563eb",
            color: "#fff",
            border: "none",
            borderRadius: "8px",
            padding: "14px 24px",
            fontWeight: "bold",
          }}
        >
          {loading ? "Generating..." : "Generate Description"}
        </button>

        <button
          onClick={handleClear}
          style={{
            background: "#e5e7eb",
            color: "#111827",
            border: "none",
            borderRadius: "8px",
            padding: "14px 24px",
            fontWeight: "bold",
          }}
        >
          Clear Form
        </button>
      </div>

      {/* Generated Description */}

      {description && (
        <div
          style={{
            background: "#f9fafb",
            border: "1px solid #e5e7eb",
            borderRadius: "12px",
            padding: "25px",
            boxShadow: "0 5px 15px rgba(0,0,0,.05)",
          }}
        >
          <h2
            style={{
              color: "#1e3a8a",
              marginBottom: "18px",
            }}
          >
            Generated Description
          </h2>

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
              background: "#16a34a",
              color: "#fff",
              border: "none",
              borderRadius: "8px",
              padding: "12px 22px",
              fontWeight: "bold",
            }}
          >
            {copied ? "Copied!" : "Copy Description"}
          </button>
        </div>
      )}

      <hr
        style={{
          marginTop: "40px",
          border: "none",
          borderTop: "1px solid #e5e7eb",
        }}
      />

      <p
        style={{
          marginTop: "20px",
          textAlign: "center",
          color: "#6b7280",
          fontSize: "14px",
        }}
      >
        Built with React • TypeScript • NestJS • OpenRouter
      </p>
    </div>
  );
};

export default PropertyForm;