import { useState } from "react";
import Header from "./components/Header";
import ClaimInput from "./components/ClaimInput";
import AnalysisDashboard from "./components/AnalysisDashboard";
import api from "./api/axios";
import "./styles.css";

export default function App() {
  const [decision, setDecision] = useState(null);
  const [processingState, setProcessingState] = useState({
    status: "idle",
    error: null,
  });

  const handleProcess = async (input) => {
    setProcessingState({ status: "analyzing", error: null });
    setDecision(null);

    try {
      const res = await api.post("/claim/analyze", input);
      setDecision(res.data);
      setProcessingState({ status: "complete", error: null });
    } catch (err) {
      setProcessingState({
        status: "error",
        error: err.message,
      });
    }
  };

  const handleReset = () => {
    setDecision(null);
    setProcessingState({ status: "idle", error: null });
  };

  return (
    <div className="container">
      <Header />

      {/* SIDE BY SIDE → DOWN BY DOWN */}
      <div className="grid-layout">
        <ClaimInput
          onProcess={handleProcess}
          isProcessing={processingState.status === "analyzing"}
          onReset={handleReset}
        />

        {decision && <AnalysisDashboard decision={decision} />}
      </div>

      {processingState.status === "error" && (
        <div className="error-msg">
          <strong>Error:</strong> {processingState.error}
        </div>
      )}
    </div>
  );
}
