import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import { Layout } from './components/Layout'
import { ProgressProvider } from './store/progress'
import { Overview } from './pages/Overview'
import { Walkthrough } from './pages/Walkthrough'
import { MissionDetail } from './pages/MissionDetail'
import { Leonida } from './pages/Leonida'
import { Collectibles } from './pages/Collectibles'
import { Completion } from './pages/Completion'
import { Support } from './pages/Support'

function App() {
  return (
    <ProgressProvider>
      <BrowserRouter>
        <Routes>
          <Route element={<Layout />}>
            <Route index element={<Overview />} />
            <Route path="walkthrough" element={<Walkthrough />} />
            <Route path="missions/:id" element={<MissionDetail />} />
            <Route path="leonida" element={<Leonida />} />
            <Route path="collectibles" element={<Collectibles />} />
            <Route path="completion" element={<Completion />} />
            <Route path="support" element={<Support />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </ProgressProvider>
  )
}

export default App
