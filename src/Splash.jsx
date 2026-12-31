import { useEffect, useState } from 'react';
import './splash.css';
const LOGO = `${import.meta.env.VITE_SUPABASE_URL}/storage/v1/object/public/brand/logo.png`;
export default function Splash() {
  const [open, setOpen] = useState(location.pathname === '/');
  const [missing, setMissing] = useState(false);
  useEffect(() => {
    const id = setTimeout(() => setOpen(false), 5000);
    return () => clearTimeout(id);
  }, []);
  if (!open) return null;
  return (
    <div className="sp" role="status" aria-label="Loading FocusFlow">
      {missing
        ? <div className="sp-logo"><h1>Focus <span>Flow</span></h1><p>PLAN • FOCUS • ACHIEVE</p></div>
        : <img className="sp-logo" src={LOGO} alt="FocusFlow: Plan, Focus, Achieve" onError={() => setMissing(true)} />}
      <div className="sp-bar"><i /></div>
    </div>
  );
}
