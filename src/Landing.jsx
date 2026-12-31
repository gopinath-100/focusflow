import { Link } from 'react-router-dom';
import './landing.css';
const features = [['☑', '#4F46E5', 'Smart Task Management', 'Capture assignments with subjects, priorities and due dates, then search them in a click.'], ['⏱', '#C026D3', 'Pomodoro Focus Timer', 'Work in focused 25-minute sprints with automatic short and long breaks.'], ['📅', '#0EA5E9', 'Calendar Planning', 'Keep your study schedule and deadlines together.'], ['📊', '#10B981', 'Productivity Analytics', 'See your focus time and task completion at a glance.'], ['🎯', '#F97316', 'Daily Goals', 'Decide what matters today and work through it.'], ['📈', '#F43F5E', 'Progress Tracking', 'Look back at completed sessions and keep improving.']];
const steps = [['Create your tasks', 'Add assignments, readings and exam prep with due dates and priorities.'], ['Start your focus session', 'Start a 25-minute Pomodoro and give it your full attention.'], ['Complete your work', 'Take short breaks between sessions and tick tasks off as you finish.'], ['Track your progress', 'Review focus time and completion rates to keep improving.']];
const stats = [['50K+', 'Active students'], ['2.4M', 'Focus sessions completed'], ['38%', 'Average productivity gain'], ['4.9/5', 'Student rating']];
const faqs = [['Is FocusFlow free for students?', 'Yes. Every core feature is free for individual students.'], ['What is the Pomodoro technique?', 'You focus for 25 minutes, then take a 5-minute break, with a longer break after four sessions.'], ['Can I customise timer durations?', 'Yes. Change the focus and break minutes on the Timer page.'], ['Does it work on my phone?', 'Yes, it runs in your phone browser.'], ['Is my data private?', 'Database access rules limit each account to its own records.']];
const foot = { Product: ['Features', 'Pomodoro', 'Analytics', 'Calendar'], Company: ['About', 'Careers', 'Blog', 'Contact'], Legal: ['Privacy', 'Terms', 'Security'] };
const Logo = () => <b className="l-logo"><i>◷</i>FocusFlow</b>;
export default function Landing() {
  return (
    <div className="lp">
      <header><Logo />
        <div className="l-links"><a href="#home">Home</a><a href="#features">Features</a><a href="#how">How It Works</a><a href="#about">About</a></div>
        <div><Link to="/login">Login</Link><Link className="l-btn" to="/signup">Get Started</Link></div>
      </header>
      <section id="home" className="l-hero">
        <span className="l-pill"><em>NEW</em>Built for exam season — free for students</span>
        <h1>Focus Better. <span>Achieve More.</span></h1>
        <p>FocusFlow brings your assignments, study schedule and Pomodoro focus sessions into one calm workspace — with analytics that show exactly how your effort pays off.</p>
        <Link className="l-btn" to="/signup">Get Started Free →</Link><a className="l-btn alt" href="#features">▶ Explore Features</a>
        <small>No credit card required · Setup in under a minute</small>
        <div className="l-mock" aria-hidden="true">
          {[['Total tasks', '24'], ['Completed', '18'], ['Focus today', '2h 30m']].map(([a, b]) => <div key={a}>{a}<strong>{b}</strong></div>)}
          <div className="l-chart">Weekly productivity<div>{[45, 60, 40, 75, 90, 55, 70].map((h, i) => <i key={i} style={{ height: h + '%' }} />)}</div></div>
          <div className="l-timer"><b>17:42</b>Focus · Session 3 of 4</div>
          <span className="l-float a">🔥 Focus streak <b>12 days</b></span><span className="l-float b">✅ Task completed <b>Physics lab report</b></span>
        </div>
      </section>
      <section id="features" className="l-center">
        <label>Features</label><h2>Everything you need to study with intention</h2><p>Six tools that work together, so planning, focusing and reflecting happen in one place.</p>
        <div className="l-cols">{features.map(([icon, c, t, d]) => <article key={t}><i style={{ background: c }}>{icon}</i><h3>{t}</h3><p>{d}</p></article>)}</div>
      </section>
      <section id="how" className="l-dark">
        <label>How it works</label><h2>From to-do list to done, in four steps</h2><p>A simple loop you can repeat every day — plan, focus, finish, reflect.</p>
        <div className="l-cols four">{steps.map(([t, d], i) => <article key={t}><em>0{i + 1}</em><h3>{t}</h3><p>{d}</p></article>)}</div>
      </section>
      <section id="about" className="l-why">
        <div><label>Why students choose FocusFlow</label><h2>Less scrambling. More deep work.</h2><p>FocusFlow was designed with college, polytechnic and competitive-exam students. It replaces the scattered mix of sticky notes, phone timers and spreadsheets with one focused routine.</p>
          <p>✅ Never miss a deadline with smart reminders<br />✅ Build consistent study habits with daily goals<br />✅ See where your time actually goes each week</p></div>
        <div className="l-stats">{stats.map(([n, l]) => <article key={l}><strong>{n}</strong>{l}</article>)}<small>Sample figures for design purposes</small></div>
      </section>
      <section className="l-faq"><h2>Frequently asked questions</h2>{faqs.map(([q, a], i) => <details key={q} open={!i}><summary>{q}</summary><p>{a}</p></details>)}</section>
      <section><div className="l-cta"><h2>Your most productive semester starts today</h2><p>Join students who plan smarter and focus deeper with FocusFlow.</p><Link className="l-btn white" to="/signup">Create free account →</Link><Link className="l-btn ghost" to="/login">I already have an account</Link></div></section>
      <footer><div><Logo /><p>The student productivity platform for focused, intentional study.</p></div>
        {Object.entries(foot).map(([h, l]) => <div key={h}><b>{h}</b>{l.map(x => <p key={x}>{x}</p>)}</div>)}
      </footer>
      <p className="l-copy">© 2026 FocusFlow. Made for students, by students.</p>
    </div>
  );
}
