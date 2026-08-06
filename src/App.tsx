import { Routes, Route } from "react-router"
import ApplicationPage from './pages/ApplicationsPage'
import DashboardPage from './pages/DashboardPage'
import LoginPage from './pages/LoginPage'
import RegisterPage from './pages/RegisterPage'
import ResumesPage from './pages/ResumesPage'
import VacanciesPage from './pages/VacanciesPage'
import VacancyDetailsPage from './pages/OpenVacancy'
import AnalysingPage from "./pages/AnalysingPage"
import VacanciesCreatePage from "./pages/ResumesCreatePage"
import ResumesCreatePage from "./pages/ResumesCreatePage"
import SettingsPage from "./pages/SettingsPage"

function App() {
  return (
    <Routes>
      <Route path="/" element={<LoginPage />} />
      <Route path="/login" element={<LoginPage />} />
      <Route path="/register" element={<RegisterPage />} />
      <Route path="/dashboard" element={<DashboardPage />} />
      <Route path="/vacancies" element={<VacanciesPage />} />
      <Route path="/vacancies/create" element={<VacanciesCreatePage />} />
      <Route path="/vacancies/:id" element={<VacancyDetailsPage />} />
      <Route path="/resumes" element={<ResumesPage />} />
      <Route path="/resumes/create" element={<ResumesCreatePage />} />
      <Route path="/applications" element={<ApplicationPage />} />
      <Route path="/analysing" element={<AnalysingPage />} />
      <Route path="/settings" element={<SettingsPage />} />
  </Routes>
  )
}

export default App
