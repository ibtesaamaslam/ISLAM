import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import QuranReader from './pages/quran/QuranReader';
import HadithViewer from './pages/hadiths/HadithViewer';
import LearnHub from './pages/learn/LearnHub';
import ProphetsPage from './pages/prophets/ProphetsPage';
import BookmarksPage from './pages/bookmarks/BookmarksPage';
import Chat from './pages/Chat';
import DiscoverIslam from './pages/discover/DiscoverIslam';
import PracticeHub from './pages/practice/PracticeHub';
import DailyDuas from './pages/duas/DailyDuas';
import AchievementGallery from './pages/achievements/AchievementGallery';
import GlobalProgressTracker from './pages/progress/GlobalProgressTracker';
import { GamificationProvider } from './contexts/GamificationContext';
import { AudienceProvider } from './contexts/AudienceContext';
import AchievementToast from './components/AchievementToast';
import ScrollToTop from './components/ScrollToTop';
import GlobalAudioGuard from './components/GlobalAudioGuard';
import './styles/platform.css';

function App() {
  return (
    <AudienceProvider>
      <GamificationProvider>
        <Router>
          <ScrollToTop />
          <GlobalAudioGuard />
          <div className="min-h-screen bg-slate-50 font-sans text-slate-900 selection:bg-yellow-200 selection:text-slate-900">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/quran" element={<QuranReader />} />
              <Route path="/hadith" element={<HadithViewer />} />
              <Route path="/hadiths" element={<HadithViewer />} />
              <Route path="/learn" element={<LearnHub />} />
              <Route path="/prophets" element={<ProphetsPage />} />
              <Route path="/bookmarks" element={<BookmarksPage />} />
              <Route path="/duas" element={<DailyDuas />} />
              <Route path="/daily-duas" element={<DailyDuas />} />
              <Route path="/progress" element={<GlobalProgressTracker />} />
              <Route path="/tracker" element={<GlobalProgressTracker />} />
              <Route path="/chat" element={<Chat />} />
              <Route path="/discover" element={<DiscoverIslam />} />
              <Route path="/practice" element={<PracticeHub />} />
              <Route path="/achievements" element={<AchievementGallery />} />
              <Route path="/achievement-gallery" element={<AchievementGallery />} />
            </Routes>
            <Navbar />
            <AchievementToast />
          </div>
        </Router>
      </GamificationProvider>
    </AudienceProvider>
  );
}

export default App;
