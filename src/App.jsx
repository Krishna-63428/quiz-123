import { BrowserRouter, Route, Routes } from "react-router-dom";
import "./App.css";
import { QuizProvider } from "./context/QuizContext";
import HomePage from "./pages/HomePage";
import LandingPage from "./pages/LandingPage";
import QuizPlay from "./pages/QuizPlay";
import ResultsPage from "./pages/ResultsPage";
import Sandbox from "./pages/Sandbox";

function App() {
  return (
    <QuizProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/create" element={<HomePage />} />
          <Route path="/play" element={<QuizPlay />} />
          <Route path="/results" element={<ResultsPage />} />
          <Route path="/sandbox" element={<Sandbox />} />
        </Routes>
      </BrowserRouter>
    </QuizProvider>
  );
}

export default App;
