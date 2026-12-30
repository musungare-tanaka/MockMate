import React, { useEffect, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter, Link, Navigate, Route, Routes, useLocation, useNavigate } from 'react-router-dom';
import {
  ArrowRight, ArrowLeft, BarChart3, Check, ChevronRight, CircleCheck,
  FileText, Gauge, Menu, MessageSquareText, Mic2, Sparkles, LogOut, UserRound,
  Target, TrendingUp, X, Eye, EyeOff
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
  return <Link className="logo" to="/" aria-label="MockMate home"><span className="logo-mark"><span /></span><span>MockMate</span></Link>;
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

function LandingPage() {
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
            <Link to="/login" onClick={() => setMenuOpen(false)}>Log in</Link>
            <Link to="/signup" className="button button-small" onClick={() => setMenuOpen(false)}>Create account <ArrowRight size={15} /></Link>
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
              <Link to="/signup" className="button">Create your account <ArrowRight size={17} /></Link>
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

async function api(path, options = {}) {
  const response = await fetch(`/api${path}`, { credentials: 'include', ...options,
    headers: { ...(options.body ? { 'Content-Type': 'application/json' } : {}), ...options.headers } });
  if (!response.ok) {
    const body = await response.json().catch(() => ({}));
    const fallbackMessages = {
      409: 'An account with this email already exists. Try logging in instead.',
      422: 'Some account details are invalid. Check the highlighted fields.',
      429: 'Too many signup attempts. Please wait a minute and try again.',
      502: 'The backend could not be reached. Check that the API server is running.',
      503: 'The account service is temporarily unavailable. Please try again shortly.'
    };
    const message = typeof body.detail === 'string'
      ? body.detail
      : fallbackMessages[response.status] || (response.status >= 500
        ? 'The server could not create your account. Check the backend terminal for details.'
        : 'The request could not be completed. Please review your details and try again.');
    const error = new Error(message);
    error.status = response.status;
    error.detail = body.detail;
    throw error;
  }
  return response.status === 204 ? null : response.json();
}

function AuthLayout({ title, subtitle, children, footer }) {
  return <main className="auth-page"><div className="auth-card"><div className="auth-logo"><Logo /></div><span className="section-label">MOCKMATE ACCOUNT</span><h1>{title}</h1><p className="auth-subtitle">{subtitle}</p>{children}<p className="auth-footer">{footer}</p></div></main>;
}

function SignupPage() {
  const navigate = useNavigate();
  const [values, setValues] = useState({ name: '', surname: '', email: '', password: '', profession: '' });
  const [errors, setErrors] = useState({});
  const [busy, setBusy] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const update = (event) => setValues({ ...values, [event.target.name]: event.target.value });
  async function submit(event) {
    event.preventDefault(); setErrors({}); setBusy(true);
    try { await api('/auth/signup', { method: 'POST', body: JSON.stringify(values) }); navigate('/dashboard'); }
    catch (error) {
      if (!error.status && error instanceof TypeError) {
        setErrors({ form: 'Could not reach the backend. Confirm it is running at http://127.0.0.1:8000 and try again.' });
        return;
      }
      if (error.status === 422) {
        const fields = {};
        for (const issue of error.detail || []) { const key = issue.loc?.at(-1); if (key) fields[key] = issue.msg; }
        setErrors(Object.keys(fields).length ? fields : { form: error.message });
      } else setErrors({ form: error.message });
    } finally { setBusy(false); }
  }
  const fields = [['name', 'First name', 'text'], ['surname', 'Surname', 'text'], ['email', 'Email address', 'email'], ['password', 'Password', 'password'], ['profession', 'Profession', 'text']];
  return <AuthLayout title="Create your account" subtitle="Start getting ready for the interviews ahead." footer={<>Already have an account? <Link to="/login">Log in</Link></>}>
    <form className="auth-form" onSubmit={submit} noValidate>{fields.map(([name, label, type]) => <label key={name}>{label}{name === 'password' ? <span className="password-field"><input name={name} type={showPassword ? 'text' : 'password'} value={values[name]} onChange={update} required autoComplete="new-password" minLength={8} maxLength={128} aria-invalid={Boolean(errors[name])} /><button className="password-toggle" type="button" onClick={() => setShowPassword(visible => !visible)} aria-label={showPassword ? 'Hide password' : 'Show password'} aria-pressed={showPassword}>{showPassword ? <EyeOff size={18} /> : <Eye size={18} />}</button></span> : <input name={name} type={type} value={values[name]} onChange={update} required autoComplete={name === 'email' ? 'email' : 'on'} maxLength={{ name: 50, surname: 50, profession: 100 }[name]} aria-invalid={Boolean(errors[name])} />}{errors[name] && <small className="field-error">{errors[name]}</small>}</label>)}
      {errors.form && <p className="form-error" role="alert">{errors.form}</p>}<button className="button auth-submit" disabled={busy}>{busy ? 'Creating account…' : 'Create account'} <ArrowRight size={16} /></button>
    </form>
  </AuthLayout>;
}

function LoginPage() {
  const navigate = useNavigate(); const [email, setEmail] = useState(''); const [password, setPassword] = useState(''); const [error, setError] = useState(''); const [busy, setBusy] = useState(false); const [showPassword, setShowPassword] = useState(false);
  async function submit(event) { event.preventDefault(); setError(''); setBusy(true); try { await api('/auth/login', { method: 'POST', body: JSON.stringify({ email, password }) }); navigate('/dashboard'); } catch (err) { setError(err.status === 401 ? 'Email or password is incorrect.' : err.message); } finally { setBusy(false); } }
  return <AuthLayout title="Welcome back" subtitle="Log in to continue your interview practice." footer={<>New to MockMate? <Link to="/signup">Create an account</Link></>}>
    <form className="auth-form" onSubmit={submit}><label>Email address<input type="email" value={email} onChange={e => setEmail(e.target.value)} autoComplete="email" required /></label><label>Password<span className="password-field"><input type={showPassword ? 'text' : 'password'} value={password} onChange={e => setPassword(e.target.value)} autoComplete="current-password" required /><button className="password-toggle" type="button" onClick={() => setShowPassword(visible => !visible)} aria-label={showPassword ? 'Hide password' : 'Show password'} aria-pressed={showPassword}>{showPassword ? <EyeOff size={18} /> : <Eye size={18} />}</button></span></label>{error && <p className="form-error" role="alert">{error}</p>}<button className="button auth-submit" disabled={busy}>{busy ? 'Logging in…' : 'Log in'} <ArrowRight size={16} /></button></form>
  </AuthLayout>;
}

function DashboardPage() {
  const [user, setUser] = useState(null); const [loading, setLoading] = useState(true); const [failed, setFailed] = useState(false); const [loggingOut, setLoggingOut] = useState(false); const navigate = useNavigate();
  const [accountOpen, setAccountOpen] = useState(false); const [editingProfile, setEditingProfile] = useState(false); const [profileValues, setProfileValues] = useState({ name: '', surname: '', email: '', profession: '' }); const [profileError, setProfileError] = useState(''); const [profileBusy, setProfileBusy] = useState(false); const [profileSuccess, setProfileSuccess] = useState('');
  useEffect(() => { let active = true; api('/users/me').then(profile => { if (active) setUser(profile); }).catch(err => { if (active) { if (err.status === 401) navigate('/login', { replace: true }); else setFailed(true); } }).finally(() => active && setLoading(false)); return () => { active = false; }; }, [navigate]);
  function startEditing() { setProfileValues({ name: user.name, surname: user.surname, email: user.email, profession: user.profession }); setProfileError(''); setProfileSuccess(''); setEditingProfile(true); }
  async function saveProfile(event) {
    event.preventDefault(); setProfileError(''); setProfileSuccess(''); setProfileBusy(true);
    try { const updated = await api('/users/me', { method: 'PATCH', body: JSON.stringify(profileValues) }); setUser(updated); setEditingProfile(false); setProfileSuccess('Your account details were updated.'); }
    catch (error) { setProfileError(error.message); }
    finally { setProfileBusy(false); }
  }
  async function logout() { setLoggingOut(true); try { await api('/auth/logout', { method: 'POST' }); } finally { navigate('/login', { replace: true }); } }
  if (loading) return <div className="dashboard-state">Loading your dashboard…</div>;
  if (failed) return <div className="dashboard-state">We couldn’t load your profile. <button onClick={() => window.location.reload()}>Try again</button></div>;
  if (!user) return null;
  return <div className="dashboard-page">
    <header className="dashboard-nav"><div className="container dashboard-nav-inner">
      <Link to="/" className="logo"><span className="logo-mark"><span /></span><span>MockMate</span></Link>
      <div className="dashboard-nav-actions">
        <button className="nav-profile-button" aria-expanded={accountOpen} aria-label={accountOpen ? 'Close account menu' : 'Open account menu'} onClick={() => { setAccountOpen(open => !open); setEditingProfile(false); }}><UserRound size={19} /></button>
      </div>
      {accountOpen && <section className="profile-card account-popover"><div className="dashboard-card-heading"><div className="dashboard-icon"><UserRound size={20} /></div><div><span className="eyebrow">YOUR PROFILE</span><h2>Account details</h2></div></div>{editingProfile ? <form className="profile-edit-form" onSubmit={saveProfile}><div className="profile-edit-grid">{[['name', 'First name', 'text'], ['surname', 'Surname', 'text'], ['email', 'Email address', 'email'], ['profession', 'Profession', 'text']].map(([key, label, type]) => <label key={key}>{label}<input type={type} value={profileValues[key]} onChange={event => setProfileValues({ ...profileValues, [key]: event.target.value })} required maxLength={{ name: 50, surname: 50, profession: 100 }[key]} /></label>)}</div>{profileError && <p className="form-error" role="alert">{profileError}</p>}<div className="profile-edit-actions"><button className="button" disabled={profileBusy}>{profileBusy ? 'Saving…' : 'Save changes'}</button><button className="profile-cancel" type="button" onClick={() => { setEditingProfile(false); setProfileError(''); }}>Cancel</button></div></form> : <><dl><div><dt>Full name</dt><dd>{user.name} {user.surname}</dd></div><div><dt>Email</dt><dd>{user.email}</dd></div><div><dt>Profession</dt><dd>{user.profession}</dd></div></dl><button className="profile-edit-button" onClick={startEditing}>Edit account details</button>{profileSuccess && <p className="profile-success" role="status">{profileSuccess}</p>}</>}<div className="account-popover-footer"><button className="logout-button" onClick={logout} disabled={loggingOut}><LogOut size={16} /> {loggingOut ? 'Logging out…' : 'Log out'}</button></div></section>}
    </div></header>
    <main className="container dashboard-content"><span className="section-label">YOUR DASHBOARD</span><h1>Welcome, {user.name}.</h1><p className="dashboard-lead">Your next interview starts with a little practice.</p><div className="dashboard-grid dashboard-grid-single"><section className="start-card"><span className="section-label">PRACTICE, WHEN YOU’RE READY</span><h2>Build confidence one answer at a time.</h2><p>Start a practice session and record your answer to a sample interview question.</p><Link className="button" to="/interview">Start interview session <ArrowRight size={16} /></Link></section></div><section className="past-card"><div><span className="eyebrow">YOUR ACTIVITY</span><h2>Past interviews</h2></div><div className="empty-interviews"><div><FileText size={20} /></div><strong>No interviews yet</strong><p>Recordings are available only during the session and aren’t saved here.</p></div></section></main>
  </div>;
}

function InterviewPage() {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  const [checkingFailed, setCheckingFailed] = useState(false);
  const [recording, setRecording] = useState(false);
  const [starting, setStarting] = useState(false);
  const [audioUrl, setAudioUrl] = useState('');
  const [error, setError] = useState('');
  const recorderRef = React.useRef(null);
  const streamRef = React.useRef(null);
  const chunksRef = React.useRef([]);
  const audioUrlRef = React.useRef('');
  const mountedRef = React.useRef(false);

  useEffect(() => {
    mountedRef.current = true;
    let active = true;
    api('/users/me').catch(err => {
      if (!active) return;
      if (err.status === 401) navigate('/login', { replace: true });
      else setCheckingFailed(true);
    }).finally(() => active && setLoading(false));
    return () => {
      active = false;
      mountedRef.current = false;
      if (recorderRef.current?.state === 'recording') {
        recorderRef.current.onstop = null;
        recorderRef.current.stop();
      }
      streamRef.current?.getTracks().forEach(track => track.stop());
      if (audioUrlRef.current) URL.revokeObjectURL(audioUrlRef.current);
    };
  }, [navigate]);

  function clearPlayback() {
    if (audioUrlRef.current) URL.revokeObjectURL(audioUrlRef.current);
    audioUrlRef.current = '';
    setAudioUrl('');
  }

  async function startRecording() {
    setError('');
    clearPlayback();
    if (!navigator.mediaDevices?.getUserMedia || !window.MediaRecorder) {
      setError('Audio recording is not supported by this browser. Try a recent version of Chrome, Edge, Firefox, or Safari.');
      return;
    }
    setStarting(true);
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      if (!mountedRef.current) {
        stream.getTracks().forEach(track => track.stop());
        return;
      }
      streamRef.current = stream;
      const mimeType = ['audio/webm;codecs=opus', 'audio/webm', 'audio/mp4'].find(type => MediaRecorder.isTypeSupported(type));
      const recorder = mimeType ? new MediaRecorder(stream, { mimeType }) : new MediaRecorder(stream);
      chunksRef.current = [];
      recorder.ondataavailable = event => {
        if (event.data.size) chunksRef.current.push(event.data);
      };
      recorder.onerror = () => setError('Recording ran into a problem. Please try again.');
      recorder.onstop = () => {
        stream.getTracks().forEach(track => track.stop());
        if (streamRef.current === stream) streamRef.current = null;
        if (!mountedRef.current) return;
        const blob = new Blob(chunksRef.current, { type: recorder.mimeType || 'audio/webm' });
        chunksRef.current = [];
        if (blob.size) {
          const nextUrl = URL.createObjectURL(blob);
          audioUrlRef.current = nextUrl;
          setAudioUrl(nextUrl);
        } else {
          setError('No audio was captured. Check your microphone and try again.');
        }
        setRecording(false);
      };
      recorderRef.current = recorder;
      recorder.start();
      setRecording(true);
    } catch (err) {
      if (!mountedRef.current) return;
      streamRef.current?.getTracks().forEach(track => track.stop());
      streamRef.current = null;
      if (err.name === 'NotAllowedError' || err.name === 'PermissionDeniedError') {
        setError('Microphone access was blocked. Allow microphone access in your browser settings, then try again.');
      } else if (err.name === 'NotFoundError' || err.name === 'DevicesNotFoundError') {
        setError('No microphone was found. Connect a microphone and try again.');
      } else {
        setError('Could not start recording. Check your microphone and try again.');
      }
    } finally {
      if (mountedRef.current) setStarting(false);
    }
  }

  function stopRecording() {
    if (recorderRef.current?.state === 'recording') recorderRef.current.stop();
  }

  if (loading) return <div className="dashboard-state">Checking your session…</div>;
  if (checkingFailed) return <div className="dashboard-state">We couldn’t check your account. <button onClick={() => window.location.reload()}>Try again</button></div>;
  return <div className="dashboard-page">
    <header className="dashboard-nav"><div className="container dashboard-nav-inner"><Link to="/" className="logo"><span className="logo-mark"><span /></span><span>MockMate</span></Link><Link className="interview-back" to="/dashboard"><ArrowLeft size={16} /> Dashboard</Link></div></header>
    <main className="container interview-content">
      <span className="section-label">PRACTICE SESSION</span>
      <h1>Interview session</h1>
      <p className="dashboard-lead">Answer the sample question out loud. Your recording stays in this browser session.</p>
      <section className="interview-card">
        <span className="eyebrow">QUESTION 1</span>
        <h2>Tell me about a challenge you faced and how you handled it.</h2>
        <p>Take a moment to think, then record your answer when you’re ready.</p>
        <div className={`recording-status ${recording ? 'is-recording' : ''}`} role="status"><span />{recording ? 'Recording in progress' : audioUrl ? 'Assessment stopped' : 'Microphone is off'}</div>
        {error && <p className="recording-error" role="alert">{error}</p>}
        <div className="recording-actions">
          {recording ? <button className="button stop-recording" onClick={stopRecording}><span className="stop-square" /> Stop assessment</button> : <button className="button" onClick={startRecording} disabled={starting}>{starting ? 'Starting microphone…' : <><Mic2 size={17} /> Start assessment</>}</button>}
        </div>
        {audioUrl && <div className="playback-panel"><strong>Your recording</strong><audio controls src={audioUrl}>Your browser does not support audio playback.</audio></div>}
      </section>
    </main>
  </div>;
}

function App() {
  const location = useLocation();
  return <Routes><Route path="/" element={<LandingPage />} /><Route path="/signup" element={<SignupPage />} /><Route path="/login" element={<LoginPage />} /><Route path="/dashboard" element={<DashboardPage />} /><Route path="/interview" element={<InterviewPage />} /><Route path="*" element={<Navigate to="/" replace state={{ from: location.pathname }} />} /></Routes>;
}

createRoot(document.getElementById('root')).render(<BrowserRouter><App /></BrowserRouter>);
