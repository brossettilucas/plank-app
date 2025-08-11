import { Route, Routes } from 'react-router-dom';
import { lazy, Suspense } from 'react';

import Layout from '../Layout';

const UserSummaryForm = lazy(() => import('../UserSummaryForm'));
const ActionTrendsForms = lazy(() => import('../ActionTrendsForm'));
const Home = lazy(() => import('../Home'));

function App() {
  return (
    <Layout>
      <Suspense fallback={<div className="container">Loading...</div>}>
        <Routes>
          <Route path='/' element={<Home />}></Route>
          <Route path='/summary' element={<UserSummaryForm />}></Route>
          <Route path='/trends' element={<ActionTrendsForms />}></Route>
          <Route path='*' element={
            <div>
              <p>No route found.</p>
            </div>
          }>
          </Route>
        </Routes>
      </Suspense>
    </Layout>
  );
}

export default App;