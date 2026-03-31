import "@/App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Toaster } from "@/components/ui/sonner";
import MainPage from "@/pages/MainPage";
import CreditsPage from "@/pages/CreditsPage";
import SubmissionPage from "@/pages/SubmissionPage";
import SettingsPage from "@/pages/SettingsPage";

function App() {
  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route path="/"            element={<MainPage />} />
          <Route path="/credits"     element={<CreditsPage />} />
          <Route path="/support"     element={<SubmissionPage type="support" />} />
          <Route path="/feedback"    element={<SubmissionPage type="feedback" />} />
          <Route path="/suggestions" element={<SubmissionPage type="suggestions" />} />
          <Route path="/settings"    element={<SettingsPage />} />
        </Routes>
      </BrowserRouter>
      <Toaster position="top-right" theme="dark" richColors />
    </>
  );
}

export default App;
