import { useEffect, useState } from 'react';
import { LoginPage } from '@/src/components/LoginPage';
import { SidebarNav } from '@/src/components/SidebarNav';
import { HomePage } from '@/src/components/HomePage';
import { InfluencerProfilePage } from '@/src/components/InfluencerProfilePage';
import { CredibilityPage } from '@/src/components/CredibilityPage';
import { PurchaseIntentionPage } from '@/src/components/PurchaseIntentionPage';
import { QuestionnairePage } from '@/src/components/QuestionnairePage';
import { ResearchResultsPage } from '@/src/components/ResearchResultsPage';
import { SettingsPage } from '@/src/components/SettingsPage';
import {
  INITIAL_SIMULATION_RESPONDENTS,
  computeResearchAnalytics,
} from '@/src/data/simulationData';
import { PageKey, RespondentRecord, UserAccount } from '@/src/types/research';

const SESSION_STORAGE_KEY = 'perfume_insight_active_user_v1';
const SUBMISSIONS_STORAGE_KEY = 'perfume_insight_user_submissions_v1';

function loadSavedUser(): UserAccount | null {
  try {
    const raw = localStorage.getItem(SESSION_STORAGE_KEY);
    if (!raw) return null;
    return JSON.parse(raw) as UserAccount;
  } catch {
    return null;
  }
}

function loadSavedSubmissions(): RespondentRecord[] {
  try {
    const raw = localStorage.getItem(SUBMISSIONS_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export default function App() {
  const [user, setUser] = useState<UserAccount | null>(() => loadSavedUser());
  const [activePage, setActivePage] = useState<PageKey>('beranda');
  const [userSubmissions, setUserSubmissions] = useState<RespondentRecord[]>(() =>
    loadSavedSubmissions()
  );

  useEffect(() => {
    if (user) {
      localStorage.setItem(SESSION_STORAGE_KEY, JSON.stringify(user));
    } else {
      localStorage.removeItem(SESSION_STORAGE_KEY);
    }
  }, [user]);

  useEffect(() => {
    localStorage.setItem(SUBMISSIONS_STORAGE_KEY, JSON.stringify(userSubmissions));
  }, [userSubmissions]);

  const allRespondents: RespondentRecord[] = [
    ...INITIAL_SIMULATION_RESPONDENTS,
    ...userSubmissions,
  ];
  const summary = computeResearchAnalytics(allRespondents);

  const handleLoginSuccess = (loggedInUser: UserAccount) => {
    setUser(loggedInUser);
    setActivePage('beranda');
  };

  const handleLogout = () => {
    setUser(null);
    setActivePage('beranda');
  };

  const handleSubmitQuestionnaire = (newRecord: RespondentRecord) => {
    setUserSubmissions((prev) => [...prev, newRecord]);
  };

  const handleResetSimulation = () => {
    setUserSubmissions([]);
  };

  if (!user) {
    return <LoginPage onLoginSuccess={handleLoginSuccess} />;
  }

  return (
    <SidebarNav
      activePage={activePage}
      onNavigate={setActivePage}
      user={user}
      onLogout={handleLogout}
    >
      {activePage === 'beranda' && (
        <HomePage user={user} summary={summary} onNavigate={setActivePage} />
      )}
      {activePage === 'profil' && <InfluencerProfilePage />}
      {activePage === 'kredibilitas' && <CredibilityPage respondents={allRespondents} />}
      {activePage === 'minat-beli' && <PurchaseIntentionPage respondents={allRespondents} />}
      {activePage === 'kuesioner' && (
        <QuestionnairePage
          user={user}
          onSubmitResponse={handleSubmitQuestionnaire}
          onNavigate={setActivePage}
        />
      )}
      {activePage === 'hasil' && (
        <ResearchResultsPage
          respondents={allRespondents}
          onResetSimulation={handleResetSimulation}
          onNavigate={setActivePage}
        />
      )}
      {activePage === 'pengaturan' && (
        <SettingsPage
          user={user}
          userSubmissionsCount={userSubmissions.length}
          onUpdateUser={setUser}
          onResetSimulation={handleResetSimulation}
          onLogout={handleLogout}
        />
      )}
    </SidebarNav>
  );
}
