import { BrowserRouter, Route, Routes } from 'react-router-dom';
import Layout from './components/Layout';
import DashboardPage from './pages/DashboardPage';
import BugListPage from './pages/BugListPage';
import NewBugPage from './pages/NewBugPage';
import BugDetailPage from './pages/BugDetailPage';
import EditBugPage from './pages/EditBugPage';
import SprintBoardPage from './pages/SprintBoardPage';
import NotFoundPage from './pages/NotFoundPage';

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<DashboardPage />} />
          <Route path="bugs" element={<BugListPage />} />
          <Route path="bugs/new" element={<NewBugPage />} />
          <Route path="bugs/:id" element={<BugDetailPage />} />
          <Route path="bugs/:id/edit" element={<EditBugPage />} />
          <Route path="board" element={<SprintBoardPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
