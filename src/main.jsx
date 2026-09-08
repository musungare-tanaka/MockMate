import React, { useState } from 'react';
import { createRoot } from 'react-dom/client';
import {
  ArrowRight, BarChart3, Check, ChevronRight, CircleCheck,
  FileText, Gauge, Menu, MessageSquareText, Mic2, Sparkles,
  Target, TrendingUp, X
} from 'lucide-react';
import './styles.css';

const roles = [
  'Software Engineering', 'Data Science', 'DevOps', 'Accounting',
  'Finance', 'Marketing', 'Graduate Trainee', 'And more'
];

const features = [
  { icon: MessageSquareText, title: 'Adaptive follow-ups', text: 'Questions respond to your answers, so the conversation feels closer to the real thing.' },
  { icon: Target, title: 'Rubric-based scoring', text: 'See how your answer performs on relevance, accuracy, structure, and completeness.' },
  { icon: Mic2, title: 'Text or voice practice', text: 'Type your response or speak naturally with accurate speech-to-text built into the flow.' },
  { icon: Gauge, title: 'Delivery metrics', text: 'Understand your pace, filler words, pauses, and clarity—not just the words you used.' },
  { icon: Sparkles, title: 'Feedback you can use', text: 'Get specific next steps and a stronger example answer, grounded in what you actually said.' },
  { icon: TrendingUp, title: 'Progress over time', text: 'Compare sessions and see where your preparation is translating into better performance.' }
];

const steps = [
  ['01', 'Set the context', 'Choose your role, experience level, and the type of interview you want to practice.'],
  ['02', 'Answer naturally', 'Respond by voice or text as MockMate asks relevant questions and follow-ups.'],
  ['03', 'Get a clear score', 'See how your content and delivery performed against consistent, practical criteria.'],
  ['04', 'Improve with purpose', 'Review specific feedback, try a stronger approach, and track your progress over time.']
];

function Logo() {
  return <a className="logo" href="#top" aria-label="MockMate home"><span className="logo-mark"><span /></span><span>MockMate</span></a>;
}

function ScoreRing({ score = 82, size = 'large' }) {
  return (
    <div className={`score-ring ${size}`} style={{ '--score': `${score * 3.6}deg` }}>
      <div><strong>{score}</strong><span>/100</span></div>
    </div>
  );
}

function MiniReport() {
  return (
    <div className="report-card hero-report">
      <div className="report-top">
        <div><span className="eyebrow">SESSION REPORT</span><h3>Backend Engineer Interview</h3></div>
        <span className="complete"><CircleCheck size={14} /> Complete</span>
      </div>
      <div className="report-body">
        <div className="score-panel">
          <ScoreRing />
          <p>Strong performance</p>
          <span>You communicated clearly and showed solid technical judgment.</span>
        </div>
        <div className="breakdown">
          <div className="breakdown-title"><span>Score breakdown</span><span>Score</span></div>
          {[
            ['Technical knowledge', 86], ['Communication', 79], ['Structure', 76], ['Relevance', 88]
          ].map(([label, value]) => (
            <div className="metric" key={label}>
              <div><span>{label}</span><strong>{value}</strong></div>
              <div className="bar"><i style={{ width: `${value}%` }} /></div>
            </div>
          ))}
        </div>
      </div>
      <div className="insight-card">
        <div className="insight-icon"><Sparkles size={17} /></div>
        <div><strong>Your biggest opportunity</strong><p>Lead with the outcome, then explain your reasoning. This will make your answers feel more decisive.</p></div>
        <ChevronRight size={18} />
      </div>
    </div>
  );
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);

  function joinWaitlist(e) {
    e.preventDefault();
    if (!email.trim()) return;
    setSubmitted(true);
  }

  return (
    <div id="top">
      <header className="nav-wrap">
        <nav className="nav container" aria-label="Main navigation">
          <Logo />
          <div className={`nav-links ${menuOpen ? 'open' : ''}`}>
            <a href="#how" onClick={() => setMenuOpen(false)}>How it works</a>
            <a href="#features" onClick={() => setMenuOpen(false)}>Features</a>
            <a href="#report" onClick={() => setMenuOpen(false)}>Sample report</a>
            <a href="#waitlist" className="button button-small" onClick={() => setMenuOpen(false)}>Join the waitlist <ArrowRight size={15} /></a>
          </div>
          <button className="menu-button" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle menu">{menuOpen ? <X /> : <Menu />}</button>
        </nav>
      </header>

      <main>
        <section className="hero container">
          <div className="hero-copy">
            <div className="pill"><span /> Built for better interviews</div>
            <h1>Practice interviews.<br />Get real feedback.<br /><em>Walk in ready.</em></h1>
            <p className="hero-text">Question banks tell you what might come up. MockMate shows you how well you’re answering—with clear scores and specific feedback on your content and delivery.</p>
            <div className="hero-actions">
              <a href="#waitlist" className="button">Get early access <ArrowRight size={17} /></a>
              <a href="#how" className="text-link">See how it works <span>↓</span></a>
            </div>
            <div className="micro-proof"><span><Check size={14} /> Role-specific practice</span><span><Check size={14} /> Voice & text</span><span><Check size={14} /> Actionable feedback</span></div>
          </div>
          <div className="hero-visual">
            <div className="visual-grid" />
            <MiniReport />
            <div className="floating-tag tag-one"><Mic2 size={15} /><span><strong>Delivery insight</strong> 4 filler words</span></div>
            <div className="floating-tag tag-two"><TrendingUp size={15} /><span><strong>Progress</strong> +12% this month</span></div>
          </div>
        </section>

        <section className="problem">
          <div className="container problem-inner">
            <span className="section-label">THE GAP IN INTERVIEW PREP</span>
            <blockquote>“Knowing the questions isn’t the same as knowing you’re answering them well.”</blockquote>
            <p>Generic advice can only take you so far. You need to know if your examples are relevant, your reasoning is clear, and your delivery inspires confidence.</p>
          </div>
        </section>

        <section className="section container" id="how">
          <div className="section-heading split-heading"><div><span className="section-label">HOW IT WORKS</span><h2>One practice loop.<br />Visible improvement.</h2></div><p>From your first answer to your next interview, every step helps you identify what to change—and practice it again.</p></div>
          <div className="steps">
            {steps.map(([num, title, text], i) => <article className="step" key={num}><div className="step-head"><span>{num}</span>{i < steps.length - 1 && <i />}</div><h3>{title}</h3><p>{text}</p></article>)}
          </div>
        </section>

        <section className="section features-section" id="features">
          <div className="container">
            <div className="section-heading centered"><span className="section-label">BUILT FOR DELIBERATE PRACTICE</span><h2>Feedback that goes beyond<br />“good answer.”</h2><p>Understand exactly what worked, what didn’t, and what to do differently next time.</p></div>
            <div className="feature-grid">
              {features.map(({ icon: Icon, title, text }) => <article className="feature-card" key={title}><div className="feature-icon"><Icon size={21} /></div><h3>{title}</h3><p>{text}</p></article>)}
            </div>
          </div>
        </section>

        <section className="roles-section">
          <div className="container roles-inner">
            <div><span className="section-label light">PRACTICE FOR YOUR PATH</span><h2>Different roles.<br />Relevant questions.</h2><p>Prepare for the work you actually want to do, with interviews tailored to your field and level.</p></div>
            <div className="role-list">{roles.map((role, i) => <div key={role} className={i === roles.length - 1 ? 'muted-role' : ''}><span>{String(i + 1).padStart(2, '0')}</span>{role}<ArrowRight size={16} /></div>)}</div>
          </div>
        </section>

        <section className="section report-section container" id="report">
          <div className="report-copy"><span className="section-label">A REPORT YOU CAN ACT ON</span><h2>Leave every session knowing your next move.</h2><p>No vague summaries. Your report breaks performance into clear categories and points to the highest-impact improvement you can make.</p><ul><li><Check size={16} /> Category-by-category scoring</li><li><Check size={16} /> Specific strengths and missed opportunities</li><li><Check size={16} /> A suggested stronger answer</li></ul></div>
          <div className="full-report-shell"><div className="window-bar"><i /><i /><i /><span>Performance report</span></div><MiniReport /></div>
        </section>

        <section className="waitlist-section" id="waitlist">
          <div className="container waitlist-inner">
            <div><span className="section-label light">EARLY ACCESS</span><h2>Your next interview deserves more than guesswork.</h2><p>MockMate is actively in development. Join the waitlist for product updates and first access when we open the doors.</p></div>
            <div className="form-wrap">
              {submitted ? <div className="success"><div><Check size={22} /></div><h3>You’re on the list.</h3><p>We’ll let you know when MockMate is ready for you.</p><button onClick={() => { setSubmitted(false); setEmail(''); }}>Add another email</button></div> : <form onSubmit={joinWaitlist}><label htmlFor="email">Get notified when early access opens</label><div className="email-row"><input id="email" type="email" placeholder="you@example.com" value={email} onChange={(e) => setEmail(e.target.value)} required /><button className="button" type="submit">Join the waitlist <ArrowRight size={16} /></button></div><small>No spam. Just meaningful product updates.</small></form>}
            </div>
          </div>
        </section>
      </main>

      <footer><div className="container footer-inner"><Logo /><p>Practice with purpose. Interview with confidence.</p><span>© 2026 MockMate</span></div></footer>
    </div>
  );
}

createRoot(document.getElementById('root')).render(<App />);
