import { useEffect, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter, useLocation } from 'react-router-dom';
import App from './App.jsx';
import Landing from './Landing.jsx';
import Splash from './Splash.jsx';
import { db } from './supabaseClient';
import './styles.css';
function Root() {
  const [session, setSession] = useState();
  const { pathname } = useLocation();
  useEffect(() => db.auth.onAuthStateChange((e, s) => setSession(s)).data.subscription.unsubscribe, []);
  return session === null && pathname === '/' ? <Landing /> : <App key={pathname === '/signup' ? 'signup' : 'app'} />;
}
createRoot(document.getElementById('root')).render(<BrowserRouter><Splash /><Root /></BrowserRouter>);
