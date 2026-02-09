import React, { useRef, useState } from "react";

const ClaimInput = ({ onProcess, isProcessing,onReset }) => {
  const fileInputRef = useRef(null);

  //  local state (prevents undefined bugs)
  const [textValue, setTextValue] = useState("");
  const [attachment, setAttachment] = useState(null);

  const handleFileUpload = (event) => {
    const file = event.target.files?.[0];
    if (!file) return;

    // PDF → base64
    if (file.type === "application/pdf") {
      const reader = new FileReader();

      reader.onload = (e) => {
        const base64 = e.target.result.split(",")[1];

        setAttachment({
          name: file.name,
          mimeType: file.type,
          data: base64,
        });

        setTextValue("");
      };

      reader.readAsDataURL(file);
    }
    // TXT / CSV
    else {
      const reader = new FileReader();

      reader.onload = (e) => {
        setTextValue(e.target.result);
        setAttachment(null);
      };

      reader.readAsText(file);
    }
  };

  const handleAnalyze = () => {
    if (!hasContent) return;

    // send correct payload to backend
    if (attachment) {
      onProcess(attachment);
    } else {
      onProcess({ text: textValue });
    }
  };

  const handleReset = () => {
    setTextValue("");
    setAttachment(null);
    if (fileInputRef.current) fileInputRef.current.value = "";
  };

  const hasContent = textValue.trim().length > 0 || attachment;

  return (
    <div>
      <div style={{ marginBottom: 20 }}>
        <label>Input Source</label>

        <div style={{ margin: "10px 0" }}>
          <input
            ref={fileInputRef}
            type="file"
            accept=".txt,.csv,.pdf"
            onChange={handleFileUpload}
          />
        </div>

        {attachment ? (
          <div className="file-preview">
            <strong>Attached Document:</strong>
            <br />
            {attachment.name}
            <br />
            <br />
            <button onClick={handleReset}>Remove File</button>
          </div>
        ) : (
          <textarea
            value={textValue}
            onChange={(e) => setTextValue(e.target.value)}
            placeholder="Paste FNOL text here or upload a file..."
            rows={8}
          />
        )}
      </div>

      <div style={{ display: "flex", gap: 10 }}>
        <button
          className="primary"
          onClick={handleAnalyze}
          disabled={isProcessing || !hasContent}
        >
          {isProcessing ? "Processing..." : "Analyze Claim"}
        </button>

        {/* {hasContent && (
          <button onClick={handleReset} disabled={isProcessing}>
            Reset
          </button>
        )} */}
        {hasContent && (
      <button onClick={() => {
        handleReset();
        onReset();
      }} disabled={isProcessing}>
        Reset
      </button>
    )}
      </div>

      <p style={{ fontSize: 12, color: "#666" }}>
        Supported formats: Text, .txt, .csv, PDF
      </p>
    </div>
  );
};

export default ClaimInput;
