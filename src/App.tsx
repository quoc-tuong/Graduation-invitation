import { Navigate, Route, Routes } from "react-router-dom";
import { LetterPage } from "./pages/LetterPage";
import { InvitationPage } from "./pages/InvitationPage";

export function App() {
  return (
    <div className="min-h-screen bg-cream font-sans text-cocoa antialiased">
      <Routes>
        <Route path="/" element={<LetterPage />} />
        <Route path="/invitation" element={<InvitationPage />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </div>
  );
}
