import { BrowserRouter, NavLink, Route, Routes } from 'react-router-dom';
import { ErrorBoundary } from './shared/components/ErrorBoundary';
import { FixturesPage, MatchDetailPage, StandingsPage } from './features/matches';

function Header() {
  const linkClass = ({ isActive }: { isActive: boolean }) =>
    `rounded-md px-3 py-1.5 text-sm font-medium transition ${
      isActive ? 'bg-slate-700 text-white' : 'text-slate-300 hover:text-white'
    }`;

  return (
    <header className="sticky top-0 z-10 border-b border-slate-800 bg-slate-950/80 backdrop-blur">
      <div className="mx-auto flex max-w-5xl items-center justify-between gap-4 px-4 py-3">
        <NavLink to="/" className="flex items-center gap-2 text-base font-bold text-white">
          <span aria-hidden>⚽</span>
          <span>勝平負預測</span>
        </NavLink>
        <nav className="flex gap-1">
          <NavLink to="/" className={linkClass} end>
            賽程
          </NavLink>
          <NavLink to="/standings" className={linkClass}>
            積分榜
          </NavLink>
        </nav>
      </div>
    </header>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <div className="flex min-h-full flex-col">
        <Header />
        <main className="mx-auto w-full max-w-5xl flex-1 px-4 py-6">
          <ErrorBoundary>
            <Routes>
              <Route path="/" element={<FixturesPage />} />
              <Route path="/match/:matchId" element={<MatchDetailPage />} />
              <Route path="/standings" element={<StandingsPage />} />
            </Routes>
          </ErrorBoundary>
        </main>
        <footer className="border-t border-slate-800 px-4 py-4 text-center text-xs text-slate-500">
          資料來源：Football-Data.org · 預測僅供參考，非投注建議
        </footer>
      </div>
    </BrowserRouter>
  );
}
