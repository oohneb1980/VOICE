// ============================================================================
// V.O.I.C.E. PORTAL — REACT APPLICATION
// ============================================================================

const { useState, useEffect, useMemo, useRef, createContext, useContext } = React;

// ----------------------------------------------------------------------------
// Utility helpers
// ----------------------------------------------------------------------------
const formatDate = (iso) => {
  if (!iso) return '—';
  const d = new Date(iso);
  return d.toLocaleDateString('en-SG', { year: 'numeric', month: 'short', day: 'numeric' });
};

const formatNumber = (n) => new Intl.NumberFormat('en-SG').format(n);

const langClass = (lang) => {
  if (lang === 'Chinese') return 'chip--lang-cn';
  if (lang === 'Malay') return 'chip--lang-ml';
  if (lang === 'Tamil') return 'chip--lang-ta';
  return '';
};

const textLangClass = (lang) => {
  if (lang === 'Chinese') return 'txt-cn';
  if (lang === 'Tamil') return 'txt-ta';
  if (lang === 'Malay') return 'txt-ml';
  return '';
};

const isTaskExpired = (task) => {
  const today = new Date('2026-05-14');
  return new Date(task.endDate) < today;
};

const calcDelta = (current, previous) => {
  if (!previous) return { pct: 0, dir: 'flat' };
  const pct = ((current - previous) / previous) * 100;
  return { pct: Math.round(pct * 10) / 10, dir: pct >= 0 ? 'up' : 'down' };
};

// ----------------------------------------------------------------------------
// App state context — mock auth + role switching + shared data
// ----------------------------------------------------------------------------
const AppContext = createContext(null);
const useApp = () => useContext(AppContext);

function AppProvider({ children }) {
  const [currentUserId, setCurrentUserId] = useState('u-ct-01');
  const [route, setRoute] = useState({ name: 'home', params: {} });
  const [tasks, setTasks] = useState(SEED_TASKS);
  const [feedback, setFeedback] = useState(SEED_FEEDBACK);
  const [acceptedTasks, setAcceptedTasks] = useState({
    // ctId -> Set of taskIds
    'u-ct-01': new Set(['t-004', 't-005']),
    'u-ct-02': new Set(['t-006']),
    'u-ct-03': new Set(),
    'u-ct-04': new Set(),
    'u-ct-05': new Set(),
    'u-ct-06': new Set(),
    'u-ct-07': new Set(),
    'u-ct-08': new Set(),
  });
  const [quizHistory, setQuizHistory] = useState(SEED_QUIZ_HISTORY);
  const [quizDoneToday, setQuizDoneToday] = useState(false);
  const [toasts, setToasts] = useState([]);

  const currentUser = useMemo(
    () => SEED_USERS.find(u => u.id === currentUserId),
    [currentUserId]
  );

  const navigate = (name, params = {}) => {
    setRoute({ name, params });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const switchUser = (uid) => {
    setCurrentUserId(uid);
    // Reset to home when switching
    setRoute({ name: 'home', params: {} });
  };

  const showToast = (msg) => {
    const id = Date.now() + Math.random();
    setToasts(t => [...t, { id, msg }]);
    setTimeout(() => setToasts(t => t.filter(x => x.id !== id)), 3000);
  };

  const addTask = (task) => {
    setTasks(prev => [task, ...prev]);
    showToast('Translation task posted successfully.');
  };

  const acceptTask = (taskId) => {
    setAcceptedTasks(prev => {
      const newSet = new Set(prev[currentUserId] || []);
      newSet.add(taskId);
      return { ...prev, [currentUserId]: newSet };
    });
    showToast('Task accepted. You can now review and submit feedback.');
  };

  const submitFeedback = (taskId, ratings) => {
    const newFb = {
      id: `fb-${taskId}-new-${Date.now()}`,
      taskId,
      ctId: currentUserId,
      ctName: currentUser.name,
      ...ratings,
      submittedAt: new Date('2026-05-14').toISOString().slice(0, 10),
    };
    setFeedback(prev => [...prev, newFb]);
    showToast('Thank you! Your feedback has been submitted.');
  };

  const ctx = {
    currentUser,
    currentUserId,
    switchUser,
    route,
    navigate,
    tasks,
    feedback,
    acceptedTasks,
    acceptTask,
    addTask,
    submitFeedback,
    quizHistory,
    setQuizHistory,
    quizDoneToday,
    setQuizDoneToday,
    showToast,
  };

  return <AppContext.Provider value={ctx}>{children}{<Toasts toasts={toasts} />}</AppContext.Provider>;
}

function Toasts({ toasts }) {
  if (!toasts.length) return null;
  return (
    <div className="toast-stack">
      {toasts.map(t => <div key={t.id} className="toast">{t.msg}</div>)}
    </div>
  );
}

// ----------------------------------------------------------------------------
// HEADER / NAV
// ----------------------------------------------------------------------------
function Header() {
  const { currentUser, route, navigate, switchUser } = useApp();
  const [switcherOpen, setSwitcherOpen] = useState(false);
  const switcherRef = useRef(null);

  useEffect(() => {
    const close = (e) => {
      if (switcherRef.current && !switcherRef.current.contains(e.target)) setSwitcherOpen(false);
    };
    window.addEventListener('click', close);
    return () => window.removeEventListener('click', close);
  }, []);

  const role = currentUser.role;
  // Build nav based on role
  const navLinks = [
    { name: 'home', label: 'Home' },
    { name: 'tasks', label: 'Translation Tasks' },
    { name: 'contributions', label: 'CT Contributions' },
  ];
  if (role === 'CT') {
    navLinks.push({ name: 'quiz', label: 'Daily Quiz' });
    navLinks.push({ name: 'profile', label: 'My Profile' });
  }
  if (role === 'WOG') {
    navLinks.push({ name: 'my-tasks', label: 'My Posted Tasks' });
    navLinks.push({ name: 'post-task', label: 'Post a Task' });
  }
  if (role === 'TD') {
    navLinks.push({ name: 'dashboard', label: 'TD Dashboard' });
  }
  if (role === 'Administrator') {
    navLinks.push({ name: 'dashboard', label: 'Dashboard' });
    navLinks.push({ name: 'post-task', label: 'Post a Task' });
  }

  return (
    <header className="app-header">
      <div className="app-header__inner">
        <div className="brand" onClick={() => navigate('home')}>
          <span className="brand__dot" />V.O.I.C.E.
          <span className="brand__expansion">Volunteer · Ownership · Impact · Community · Engagement</span>
        </div>
        <nav className="nav">
          {navLinks.map(l => (
            <button
              key={l.name}
              className={`nav__link ${route.name === l.name ? 'nav__link--active' : ''}`}
              onClick={() => navigate(l.name)}
            >
              {l.label}
            </button>
          ))}
        </nav>
        <div style={{ position: 'relative' }} ref={switcherRef}>
          <button className="user-chip" onClick={() => setSwitcherOpen(o => !o)}>
            <span className="avatar">{currentUser.avatar}</span>
            <span className="user-chip__name">
              <span>{currentUser.name.split(' ')[0]}</span>
              <span className="user-chip__role">{currentUser.role === 'WOG' ? 'WOG / Agency' : currentUser.role === 'CT' ? 'Citizen Translator' : currentUser.role}</span>
            </span>
            <span style={{ marginLeft: 4, opacity: 0.5, fontSize: 11 }}>▾</span>
          </button>
          {switcherOpen && <RoleSwitcher onSwitch={(uid) => { switchUser(uid); setSwitcherOpen(false); }} />}
        </div>
      </div>
    </header>
  );
}

function RoleSwitcher({ onSwitch }) {
  const { currentUserId } = useApp();
  const grouped = useMemo(() => {
    const g = { Administrator: [], WOG: [], TD: [], CT: [] };
    SEED_USERS.forEach(u => g[u.role].push(u));
    return g;
  }, []);

  const roleLabel = (r) => r === 'WOG' ? 'WOG / Agency Users' : r === 'CT' ? 'Citizen Translators' : r === 'TD' ? 'TD Users' : 'Administrators';

  return (
    <div className="role-switch" onClick={(e) => e.stopPropagation()}>
      <div className="role-switch__header">Switch demo persona</div>
      {Object.entries(grouped).map(([role, users]) => (
        <div key={role}>
          <div style={{ padding: '6px 12px', fontSize: 10, fontWeight: 700, letterSpacing: '1.4px', textTransform: 'uppercase', color: 'var(--muted)' }}>
            {roleLabel(role)}
          </div>
          {users.map(u => (
            <div
              key={u.id}
              className={`role-switch__option ${u.id === currentUserId ? 'role-switch__option--active' : ''}`}
              onClick={() => onSwitch(u.id)}
            >
              <span className="avatar">{u.avatar}</span>
              <div className="role-switch__option-meta">
                <div className="role-switch__option-name">{u.name}</div>
                <div className="role-switch__option-role">{u.agency || u.email}</div>
              </div>
              {u.id === currentUserId && <span className="role-switch__tag">Active</span>}
            </div>
          ))}
        </div>
      ))}
    </div>
  );
}

// ----------------------------------------------------------------------------
// HOME PAGE
// ----------------------------------------------------------------------------
function HomePage() {
  const { navigate, tasks, feedback, currentUser } = useApp();
  const openTasks = tasks.filter(t => !isTaskExpired(t));
  const totalContrib = feedback.length;
  const totalCTs = SEED_USERS.filter(u => u.role === 'CT').length;

  return (
    <div className="page">
      <section className="hero">
        <div className="hero__inner">
          <div className="hero__eyebrow">A Whole-of-Government Initiative</div>
          <h1 className="hero__title">
            Every <em>voice</em> shapes<br />a clearer Singapore.
          </h1>
          <p className="hero__lede">
            V.O.I.C.E. brings citizen translators and government agencies together
            to refine the multilingual notices, advisories, and campaigns
            that touch every household. Lend your fluency. Strengthen the message.
          </p>
          <div className="hero__cta">
            <button className="btn btn--primary btn--lg" onClick={() => navigate('tasks')}>
              Browse Open Tasks →
            </button>
            <button className="btn btn--ghost btn--lg" onClick={() => navigate('contributions')}>
              See Community Impact
            </button>
          </div>
        </div>
        <div className="hero__scripts">
          <span>华语 · 中文</span>
          <span>Bahasa Melayu</span>
          <span>தமிழ்</span>
        </div>
      </section>

      <div className="kpi-grid" style={{ marginBottom: 36 }}>
        <div className="kpi">
          <div className="kpi__label">Open Tasks</div>
          <div className="kpi__value">{openTasks.length}</div>
          <div className="kpi__delta kpi__delta--up">+3 <span className="kpi__delta-period">this quarter</span></div>
        </div>
        <div className="kpi">
          <div className="kpi__label">Citizen Translators</div>
          <div className="kpi__value">{totalCTs}<span className="kpi__value-sub" style={{ fontSize: 18, marginLeft: 4 }}>+1.2k</span></div>
          <div className="kpi__delta kpi__delta--up">+15% <span className="kpi__delta-period">vs last quarter</span></div>
        </div>
        <div className="kpi">
          <div className="kpi__label">Contributions Received</div>
          <div className="kpi__value">{formatNumber(totalContrib + 1057)}</div>
          <div className="kpi__delta kpi__delta--up">+17% <span className="kpi__delta-period">vs last quarter</span></div>
        </div>
        <div className="kpi">
          <div className="kpi__label">Languages Supported</div>
          <div className="kpi__value">3</div>
          <div className="kpi__delta" style={{ color: 'var(--muted)' }}>中文 · Melayu · தமிழ்</div>
        </div>
      </div>

      <h2 className="section-heading">How V.O.I.C.E. works</h2>
      <div className="feature-grid">
        <div className="feature">
          <div className="feature__icon">📢</div>
          <div className="feature__title">Agencies post tasks</div>
          <div className="feature__desc">Government agencies upload draft translations of public notices, brochures, and campaign materials for community review.</div>
        </div>
        <div className="feature">
          <div className="feature__icon">✍️</div>
          <div className="feature__title">Citizens refine the message</div>
          <div className="feature__desc">Volunteer translators review source and translated text side by side, edit where needed, and rate accuracy, fluency, and tone.</div>
        </div>
        <div className="feature">
          <div className="feature__icon">📊</div>
          <div className="feature__title">Agencies act on insight</div>
          <div className="feature__desc">Posting agencies see aggregated ratings, read every comment, and export the data — improving every communication, one community voice at a time.</div>
        </div>
        <div className="feature">
          <div className="feature__icon">🏅</div>
          <div className="feature__title">Volunteers earn recognition</div>
          <div className="feature__desc">Contributors collect badges, build a contribution history, and sharpen their skills through the daily multilingual quiz.</div>
        </div>
      </div>

      <hr className="divider" />

      <h2 className="section-heading">Open for review</h2>
      <div className="task-grid">
        {openTasks.slice(0, 3).map(t => <TaskCard key={t.id} task={t} />)}
      </div>
      <div style={{ marginTop: 16 }}>
        <button className="btn btn--text" onClick={() => navigate('tasks')}>View all tasks →</button>
      </div>
    </div>
  );
}

// ----------------------------------------------------------------------------
// TASK CARD
// ----------------------------------------------------------------------------
function TaskCard({ task }) {
  const { navigate, feedback } = useApp();
  const expired = isTaskExpired(task);
  const submissionCount = feedback.filter(f => f.taskId === task.id).length;

  return (
    <div className="task-card" onClick={() => navigate('task-detail', { id: task.id })}>
      <div className="task-card__header">
        <div className="task-card__logo">{task.agencyLogo}</div>
        <span className={`chip ${expired ? 'chip--expired' : 'chip--open'}`}>
          {expired ? 'Closed' : 'Open'}
        </span>
      </div>
      <div className="task-card__title">{task.title}</div>
      <div className="task-card__agency">{task.agency}</div>
      <div className="task-card__desc">{task.shortDescription}</div>
      <div className="task-card__meta">
        <span className={`chip ${langClass(task.targetLanguage)}`}>
          {task.sourceLanguage} → {task.targetLanguage}
        </span>
        <span className="chip chip--cat">{task.category}</span>
      </div>
      <div className="task-card__footer">
        <span>{task.estimatedWordCount} words · {formatNumber(task.outreachCount)} reach</span>
        <span>{submissionCount} submission{submissionCount !== 1 ? 's' : ''}</span>
      </div>
    </div>
  );
}

// ----------------------------------------------------------------------------
// TASKS LISTING PAGE
// ----------------------------------------------------------------------------
function TasksPage({ filterByCurrentWog = false }) {
  const { tasks, currentUser } = useApp();
  const [filter, setFilter] = useState('all');
  const [lang, setLang] = useState('all');

  let list = tasks;
  if (filterByCurrentWog) list = list.filter(t => t.postedBy === currentUser.id);
  if (filter === 'open') list = list.filter(t => !isTaskExpired(t));
  if (filter === 'expired') list = list.filter(t => isTaskExpired(t));
  if (lang !== 'all') list = list.filter(t => t.targetLanguage === lang);

  return (
    <div className="page">
      <div className="page-header">
        <div>
          <div className="page-eyebrow">{filterByCurrentWog ? 'Agency view' : 'Browse'}</div>
          <h1 className="page-title">{filterByCurrentWog ? <>Tasks I&rsquo;ve <em>posted</em></> : <>View translation <em>tasks</em></>}</h1>
          <p className="page-subtitle">
            {filterByCurrentWog
              ? 'A consolidated view of every task posted by your agency. Click any task to review feedback and download results once closed.'
              : 'Public service messages awaiting community review. Open tasks accept feedback. Closed tasks display analysed results.'}
          </p>
        </div>
      </div>

      <div className="filter-row">
        <button className={`filter-pill ${filter === 'all' ? 'filter-pill--active' : ''}`} onClick={() => setFilter('all')}>All tasks</button>
        <button className={`filter-pill ${filter === 'open' ? 'filter-pill--active' : ''}`} onClick={() => setFilter('open')}>Open</button>
        <button className={`filter-pill ${filter === 'expired' ? 'filter-pill--active' : ''}`} onClick={() => setFilter('expired')}>Closed / Expired</button>
        <span style={{ width: 1, height: 24, background: 'var(--line)', margin: '0 6px' }} />
        <button className={`filter-pill ${lang === 'all' ? 'filter-pill--active' : ''}`} onClick={() => setLang('all')}>All languages</button>
        <button className={`filter-pill ${lang === 'Chinese' ? 'filter-pill--active' : ''}`} onClick={() => setLang('Chinese')}>中文 Chinese</button>
        <button className={`filter-pill ${lang === 'Malay' ? 'filter-pill--active' : ''}`} onClick={() => setLang('Malay')}>Bahasa Melayu</button>
        <button className={`filter-pill ${lang === 'Tamil' ? 'filter-pill--active' : ''}`} onClick={() => setLang('Tamil')}>தமிழ் Tamil</button>
      </div>

      {list.length === 0 ? (
        <div className="empty">
          <div className="empty__icon">📭</div>
          <div>No tasks match your filters.</div>
        </div>
      ) : (
        <div className="task-grid">
          {list.map(t => <TaskCard key={t.id} task={t} />)}
        </div>
      )}
    </div>
  );
}

// ----------------------------------------------------------------------------
// TASK DETAIL PAGE
// ----------------------------------------------------------------------------
function TaskDetailPage() {
  const { route, tasks, currentUser, acceptedTasks, acceptTask, navigate, submitFeedback, feedback } = useApp();
  const task = tasks.find(t => t.id === route.params.id);
  const [editedText, setEditedText] = useState('');
  const [accRating, setAccRating] = useState(0);
  const [accComment, setAccComment] = useState('');
  const [fluRating, setFluRating] = useState(0);
  const [fluComment, setFluComment] = useState('');
  const [tonRating, setTonRating] = useState(0);
  const [tonComment, setTonComment] = useState('');

  useEffect(() => {
    if (task) setEditedText(task.translatedText);
    setAccRating(0); setAccComment('');
    setFluRating(0); setFluComment('');
    setTonRating(0); setTonComment('');
  }, [route.params.id]);

  if (!task) return <div className="page"><div className="empty">Task not found.</div></div>;

  const expired = isTaskExpired(task);
  const accepted = (acceptedTasks[currentUser.id] || new Set()).has(task.id);
  const alreadySubmitted = feedback.some(f => f.taskId === task.id && f.ctId === currentUser.id && f.id.includes('-new-'));
  const isPostingAgencyUser = currentUser.role === 'WOG' && task.postedBy === currentUser.id;
  const isCT = currentUser.role === 'CT';

  const handleSubmit = () => {
    if (!accRating || !fluRating || !tonRating) {
      alert('Please rate all three dimensions before submitting.');
      return;
    }
    submitFeedback(task.id, {
      accuracyRating: accRating, accuracyComment: accComment,
      fluencyRating: fluRating, fluencyComment: fluComment,
      toneRating: tonRating, toneComment: tonComment,
      editedText,
    });
    navigate('tasks');
  };

  return (
    <div className="page">
      <div style={{ marginBottom: 16 }}>
        <button className="btn btn--text" onClick={() => navigate('tasks')}>← Back to tasks</button>
      </div>
      <div className="page-header">
        <div style={{ flex: 1 }}>
          <div className="page-eyebrow">{task.agency}</div>
          <h1 className="page-title">{task.title}</h1>
          <p className="page-subtitle">{task.shortDescription}</p>
          <div className="task-card__meta" style={{ marginTop: 16 }}>
            <span className={`chip ${expired ? 'chip--expired' : 'chip--open'}`}>{expired ? 'Closed' : 'Open for review'}</span>
            <span className={`chip ${langClass(task.targetLanguage)}`}>{task.sourceLanguage} → {task.targetLanguage}</span>
            <span className="chip chip--cat">{task.category}</span>
          </div>
        </div>
      </div>

      <div className="task-detail">
        <div>
          <h2 className="section-heading" style={{ fontSize: 22, marginBottom: 8 }}>Source &amp; translation</h2>
          <div style={{ fontSize: 13, color: 'var(--text-soft)', marginBottom: 8 }}>
            {accepted && isCT && !expired ? 'You can edit the translation directly. Your edits will be saved with your feedback.' : 'Review the source and translated texts side by side.'}
          </div>

          <div className="translate-pane">
            <div className="translate-pane__col">
              <div className="translate-pane__label">Source · {task.sourceLanguage}</div>
              <div className="translate-text-display">{task.sourceText}</div>
            </div>
            <div className="translate-pane__col">
              <div className="translate-pane__label">Translation · {task.targetLanguage}</div>
              {accepted && isCT && !expired ? (
                <textarea
                  className={`translate-text-edit ${textLangClass(task.targetLanguage)}`}
                  value={editedText}
                  onChange={(e) => setEditedText(e.target.value)}
                />
              ) : (
                <div className={`translate-text-display ${textLangClass(task.targetLanguage)}`}>{task.translatedText}</div>
              )}
            </div>
          </div>

          {/* Rating section for CTs who have accepted */}
          {accepted && isCT && !expired && !alreadySubmitted && (
            <div style={{ marginTop: 28 }}>
              <h2 className="section-heading" style={{ fontSize: 22 }}>Rate the translation</h2>
              <RatingBlock title="Accuracy" hint="Does the translation faithfully convey the meaning, facts, and intent of the source?" rating={accRating} setRating={setAccRating} comment={accComment} setComment={setAccComment} />
              <RatingBlock title="Fluency" hint="Does the translation read naturally for a native speaker of the target language?" rating={fluRating} setRating={setFluRating} comment={fluComment} setComment={setFluComment} />
              <RatingBlock title="Meaning & Tone" hint="Does the translation preserve the register and tone appropriate for the audience?" rating={tonRating} setRating={setTonRating} comment={tonComment} setComment={setTonComment} />

              <div style={{ display: 'flex', gap: 12, marginTop: 18 }}>
                <button className="btn btn--accent btn--lg" onClick={handleSubmit}>Submit feedback</button>
                <button className="btn btn--ghost btn--lg" onClick={() => navigate('tasks')}>Cancel</button>
              </div>
            </div>
          )}

          {/* CT not yet accepted */}
          {isCT && !accepted && !expired && (
            <div className="cta-banner" style={{ marginTop: 24 }}>
              <div>
                <h3 className="cta-banner__title">Ready to contribute?</h3>
                <div className="cta-banner__text">Accept this task to start reviewing, editing, and rating the translation.</div>
              </div>
              <button className="btn btn--accent btn--lg" onClick={() => acceptTask(task.id)}>Accept task</button>
            </div>
          )}

          {/* Already submitted */}
          {isCT && alreadySubmitted && (
            <div className="cta-banner" style={{ marginTop: 24, background: 'rgba(74, 124, 89, 0.10)', borderColor: 'rgba(74, 124, 89, 0.3)' }}>
              <div>
                <h3 className="cta-banner__title">Feedback submitted</h3>
                <div className="cta-banner__text">Thank you. Your contribution has been recorded and counts toward your badges.</div>
              </div>
              <button className="btn btn--ghost btn--lg" onClick={() => navigate('profile')}>View profile</button>
            </div>
          )}

          {/* Closed task - public viewing */}
          {expired && !isPostingAgencyUser && (
            <div className="cta-banner" style={{ marginTop: 24 }}>
              <div>
                <h3 className="cta-banner__title">This task is closed</h3>
                <div className="cta-banner__text">The review window has ended. The posting agency is processing the results.</div>
              </div>
            </div>
          )}

          {/* WOG owner - review results */}
          {expired && isPostingAgencyUser && (
            <div className="cta-banner" style={{ marginTop: 24 }}>
              <div>
                <h3 className="cta-banner__title">Review your task results</h3>
                <div className="cta-banner__text">The review window has closed. View ratings, comments, and export the data.</div>
              </div>
              <button className="btn btn--accent btn--lg" onClick={() => navigate('review-result', { id: task.id })}>Open review →</button>
            </div>
          )}
        </div>

        {/* Sidebar */}
        <div>
          <div className="info-sidebar">
            <div className="card-eyebrow">Task details</div>
            <div className="info-row">
              <div className="info-row__label">Posting agency</div>
              <div className="info-row__value">{task.agency}</div>
            </div>
            <div className="info-row">
              <div className="info-row__label">Category</div>
              <div className="info-row__value">{task.category}</div>
            </div>
            <div className="info-row">
              <div className="info-row__label">Publish date</div>
              <div className="info-row__value">{formatDate(task.publishDate)}</div>
            </div>
            <div className="info-row">
              <div className="info-row__label">End date</div>
              <div className="info-row__value">{formatDate(task.endDate)}</div>
            </div>
            <div className="info-row">
              <div className="info-row__label">Estimated word count</div>
              <div className="info-row__value">{task.estimatedWordCount} words</div>
            </div>
            <div className="info-row">
              <div className="info-row__label">Outreach</div>
              <div className="info-row__value">{formatNumber(task.outreachCount)} residents</div>
            </div>
            <div className="info-row">
              <div className="info-row__label">Submissions to date</div>
              <div className="info-row__value">{feedback.filter(f => f.taskId === task.id).length}</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function RatingBlock({ title, hint, rating, setRating, comment, setComment }) {
  return (
    <div className="rating-section">
      <h3 className="rating-section__title">{title}</h3>
      <div className="rating-section__hint">{hint}</div>
      <div className="stars">
        {[1,2,3,4,5].map(n => (
          <button
            key={n}
            type="button"
            className={`star ${n <= rating ? 'star--filled' : ''}`}
            onClick={() => setRating(n)}
            aria-label={`Rate ${n} stars`}
          >★</button>
        ))}
      </div>
      <textarea
        className="form-textarea"
        placeholder="Share your thoughts on this dimension (optional)"
        value={comment}
        onChange={(e) => setComment(e.target.value)}
        rows={3}
      />
    </div>
  );
}

// ----------------------------------------------------------------------------
// REVIEW RESULT PAGE (for WOG users)
// ----------------------------------------------------------------------------
function ReviewResultPage() {
  const { route, tasks, feedback, navigate } = useApp();
  const task = tasks.find(t => t.id === route.params.id);
  const [commentsModal, setCommentsModal] = useState(null);

  if (!task) return <div className="page"><div className="empty">Task not found.</div></div>;

  const taskFb = feedback.filter(f => f.taskId === task.id);
  const total = taskFb.length;

  // Language breakdown is by the language CTs declared they speak
  const langCounts = { Chinese: 0, Malay: 0, Tamil: 0 };
  taskFb.forEach(f => {
    const ct = SEED_USERS.find(u => u.id === f.ctId);
    if (ct && ct.languages) {
      ct.languages.forEach(l => {
        if (langCounts.hasOwnProperty(l)) langCounts[l]++;
      });
    }
  });

  const avg = (key) => total ? (taskFb.reduce((s, f) => s + f[key], 0) / total).toFixed(2) : '—';

  const exportCSV = () => {
    const rows = [
      ['Task ID', 'Task Title', 'CT Name', 'Accuracy', 'Fluency', 'Tone', 'Accuracy Comment', 'Fluency Comment', 'Tone Comment', 'Submitted At'],
      ...taskFb.map(f => [
        task.id, task.title, f.ctName,
        f.accuracyRating, f.fluencyRating, f.toneRating,
        `"${f.accuracyComment.replace(/"/g, '""')}"`,
        `"${f.fluencyComment.replace(/"/g, '""')}"`,
        `"${f.toneComment.replace(/"/g, '""')}"`,
        f.submittedAt,
      ]),
    ];
    const csv = rows.map(r => r.join(',')).join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url; a.download = `voice-results-${task.id}.csv`;
    a.click(); URL.revokeObjectURL(url);
  };

  return (
    <div className="page">
      <div style={{ marginBottom: 16 }}>
        <button className="btn btn--text" onClick={() => navigate('task-detail', { id: task.id })}>← Back to task</button>
      </div>
      <div className="page-header">
        <div>
          <div className="page-eyebrow">Review results</div>
          <h1 className="page-title">{task.title}</h1>
          <p className="page-subtitle">A summary of community feedback for this task. Use the comments to refine the final translation before publication.</p>
        </div>
        <button className="btn btn--accent" onClick={exportCSV}>↓ Export CSV</button>
      </div>

      <div className="kpi-grid" style={{ marginBottom: 24 }}>
        <div className="kpi">
          <div className="kpi__label">Total submissions</div>
          <div className="kpi__value">{total}</div>
          <div className="kpi__delta" style={{ color: 'var(--muted)' }}>From verified Citizen Translators</div>
        </div>
        <div className="kpi">
          <div className="kpi__label">Chinese-speaking CTs</div>
          <div className="kpi__value">{langCounts.Chinese}</div>
          <div className="kpi__delta" style={{ color: 'var(--terracotta)' }}>中文 reviewers</div>
        </div>
        <div className="kpi">
          <div className="kpi__label">Malay-speaking CTs</div>
          <div className="kpi__value">{langCounts.Malay}</div>
          <div className="kpi__delta" style={{ color: 'var(--teal)' }}>Bahasa Melayu reviewers</div>
        </div>
        <div className="kpi">
          <div className="kpi__label">Tamil-speaking CTs</div>
          <div className="kpi__value">{langCounts.Tamil}</div>
          <div className="kpi__delta" style={{ color: '#8B6A1F' }}>தமிழ் reviewers</div>
        </div>
      </div>

      <div className="card" style={{ marginBottom: 24 }}>
        <div className="card-eyebrow">Average ratings</div>
        <h2 className="card-title" style={{ marginBottom: 12 }}>Community assessment</h2>

        {[
          { key: 'accuracyRating', commentKey: 'accuracyComment', label: 'Accuracy' },
          { key: 'fluencyRating', commentKey: 'fluencyComment', label: 'Fluency' },
          { key: 'toneRating', commentKey: 'toneComment', label: 'Meaning & Tone' },
        ].map(({ key, commentKey, label }) => (
          <div className="rating-summary" key={key}>
            <div>
              <div className="rating-summary__label">{label}</div>
              <button className="btn btn--text" onClick={() => setCommentsModal({ label, commentKey, ratingKey: key })}>
                View {taskFb.length} comments →
              </button>
            </div>
            <div className="rating-summary__score">
              <span className="rating-summary__num">{avg(key)}</span>
              <span className="rating-summary__max">/ 5.0</span>
              <span style={{ marginLeft: 12, color: 'var(--gold)', fontSize: 22 }}>
                {'★'.repeat(Math.round(parseFloat(avg(key))))}
              </span>
            </div>
          </div>
        ))}
      </div>

      {commentsModal && (
        <CommentsModal
          taskFb={taskFb}
          label={commentsModal.label}
          commentKey={commentsModal.commentKey}
          ratingKey={commentsModal.ratingKey}
          onClose={() => setCommentsModal(null)}
        />
      )}
    </div>
  );
}

function CommentsModal({ taskFb, label, commentKey, ratingKey, onClose }) {
  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        <button className="modal__close" onClick={onClose}>×</button>
        <div className="page-eyebrow">All comments</div>
        <h2 className="modal__title">{label} feedback</h2>
        <p style={{ color: 'var(--text-soft)', marginTop: 0 }}>{taskFb.length} reviewer comments on this dimension.</p>
        <hr className="divider" style={{ margin: '20px 0' }} />
        <div style={{ maxHeight: 460, overflowY: 'auto', paddingRight: 8 }}>
          {taskFb.map(f => (
            <div className="comment-item" key={f.id}>
              <div className="comment-header">
                <span className="avatar" style={{ width: 26, height: 26, fontSize: 10 }}>
                  {f.ctName.split(' ').map(w => w[0]).join('').slice(0, 2)}
                </span>
                <span className="comment-header__name">{f.ctName}</span>
                <span className="comment-header__rating">{'★'.repeat(Math.round(f[ratingKey]))}{'☆'.repeat(5 - Math.round(f[ratingKey]))}</span>
                <span className="comment-header__date">{formatDate(f.submittedAt)}</span>
              </div>
              <div className="comment-body">{f[commentKey]}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// ----------------------------------------------------------------------------
// POST TASK (WOG)
// ----------------------------------------------------------------------------
function PostTaskPage() {
  const { addTask, navigate, currentUser } = useApp();
  const today = new Date('2026-05-14').toISOString().slice(0, 10);
  const [form, setForm] = useState({
    title: '',
    shortDescription: '',
    sourceLanguage: 'English',
    targetLanguage: 'Chinese',
    sourceText: '',
    translatedText: '',
    category: 'Public Health',
    publishDate: today,
    endDate: '',
    estimatedWordCount: 100,
    outreachCount: 10000,
    agency: currentUser.agency || 'My Agency',
    agencyLogo: currentUser.agency ? currentUser.agency.split(' ').map(w => w[0]).join('').slice(0, 4) : 'GOV',
  });
  const set = (k, v) => setForm(prev => ({ ...prev, [k]: v }));

  const submit = (e) => {
    e.preventDefault();
    if (!form.title || !form.sourceText || !form.translatedText || !form.endDate) {
      alert('Please complete title, source text, translation, and end date.');
      return;
    }
    const task = {
      id: `t-${Date.now()}`,
      ...form,
      postedBy: currentUser.id,
      status: 'open',
    };
    addTask(task);
    navigate('tasks');
  };

  return (
    <div className="page page--narrow">
      <div style={{ marginBottom: 16 }}>
        <button className="btn btn--text" onClick={() => navigate('home')}>← Back to home</button>
      </div>
      <div className="page-header">
        <div>
          <div className="page-eyebrow">Whole-of-Government</div>
          <h1 className="page-title">Post a translation <em>task</em></h1>
          <p className="page-subtitle">Submit a draft translation for community review. Your task will appear on the public listing once published, and Citizen Translators can begin contributing immediately.</p>
        </div>
      </div>

      <form className="card" onSubmit={submit}>
        <div className="form-group">
          <label className="form-label">Task title</label>
          <input className="form-input" value={form.title} onChange={(e) => set('title', e.target.value)} placeholder="e.g. CDC Voucher Scheme Notice — Tamil" required />
        </div>
        <div className="form-group">
          <label className="form-label">Short description</label>
          <textarea className="form-textarea" rows={2} value={form.shortDescription} onChange={(e) => set('shortDescription', e.target.value)} placeholder="What's this task about, in one sentence." />
        </div>

        <div className="form-row">
          <div className="form-group">
            <label className="form-label">Source language</label>
            <select className="form-select" value={form.sourceLanguage} onChange={(e) => set('sourceLanguage', e.target.value)}>
              <option>English</option>
              <option>Chinese</option>
              <option>Malay</option>
              <option>Tamil</option>
            </select>
          </div>
          <div className="form-group">
            <label className="form-label">Target language</label>
            <select className="form-select" value={form.targetLanguage} onChange={(e) => set('targetLanguage', e.target.value)}>
              <option>Chinese</option>
              <option>Malay</option>
              <option>Tamil</option>
              <option>English</option>
            </select>
          </div>
        </div>

        <div className="form-group">
          <label className="form-label">Source text</label>
          <textarea className="form-textarea" rows={6} value={form.sourceText} onChange={(e) => set('sourceText', e.target.value)} placeholder="Paste the original text here..." required />
        </div>
        <div className="form-group">
          <label className="form-label">Translated text (for community review)</label>
          <textarea className={`form-textarea ${textLangClass(form.targetLanguage)}`} rows={6} value={form.translatedText} onChange={(e) => set('translatedText', e.target.value)} placeholder="Paste the draft translation here..." required />
          <div className="form-hint">Citizen Translators will see this text alongside the source and may suggest edits.</div>
        </div>

        <div className="form-row">
          <div className="form-group">
            <label className="form-label">Category</label>
            <select className="form-select" value={form.category} onChange={(e) => set('category', e.target.value)}>
              <option>Public Health</option>
              <option>Transport</option>
              <option>Housing</option>
              <option>Environment</option>
              <option>Education</option>
              <option>Community</option>
              <option>Workplace Safety</option>
              <option>Finance</option>
            </select>
          </div>
          <div className="form-group">
            <label className="form-label">Agency name</label>
            <input className="form-input" value={form.agency} onChange={(e) => set('agency', e.target.value)} />
          </div>
        </div>

        <div className="form-row">
          <div className="form-group">
            <label className="form-label">Publish date</label>
            <input className="form-input" type="date" value={form.publishDate} onChange={(e) => set('publishDate', e.target.value)} />
          </div>
          <div className="form-group">
            <label className="form-label">End date</label>
            <input className="form-input" type="date" value={form.endDate} onChange={(e) => set('endDate', e.target.value)} required />
          </div>
        </div>

        <div className="form-row">
          <div className="form-group">
            <label className="form-label">Estimated word count</label>
            <input className="form-input" type="number" value={form.estimatedWordCount} onChange={(e) => set('estimatedWordCount', parseInt(e.target.value, 10) || 0)} />
          </div>
          <div className="form-group">
            <label className="form-label">Expected outreach (residents)</label>
            <input className="form-input" type="number" value={form.outreachCount} onChange={(e) => set('outreachCount', parseInt(e.target.value, 10) || 0)} />
          </div>
        </div>

        <div className="form-group">
          <label className="form-label">Agency logo placeholder (4 chars)</label>
          <input className="form-input" maxLength={4} value={form.agencyLogo} onChange={(e) => set('agencyLogo', e.target.value.toUpperCase())} style={{ maxWidth: 200 }} />
          <div className="form-hint">A short code used on the task card. Real logos can be uploaded in production.</div>
        </div>

        <hr className="divider" />

        <div style={{ display: 'flex', gap: 12 }}>
          <button type="submit" className="btn btn--accent btn--lg">Publish task</button>
          <button type="button" className="btn btn--ghost btn--lg" onClick={() => navigate('home')}>Cancel</button>
        </div>
      </form>
    </div>
  );
}

// ----------------------------------------------------------------------------
// CT PROFILE PAGE
// ----------------------------------------------------------------------------
function ProfilePage() {
  const { currentUser, feedback, tasks, navigate } = useApp();
  const myFb = feedback.filter(f => f.ctId === currentUser.id);
  const completedTaskIds = [...new Set(myFb.map(f => f.taskId))];
  const completedTasks = tasks.filter(t => completedTaskIds.includes(t.id));
  const userBadges = computeBadgesForUser(currentUser.id);
  const earnedBadges = BADGE_CATALOG.filter(b => userBadges.includes(b.id));
  const lockedBadges = BADGE_CATALOG.filter(b => !userBadges.includes(b.id));

  const avgRating = myFb.length
    ? (myFb.reduce((s, f) => s + (f.accuracyRating + f.fluencyRating + f.toneRating) / 3, 0) / myFb.length).toFixed(2)
    : '—';

  return (
    <div className="page">
      <div className="profile-header">
        <span className="avatar avatar--xl">{currentUser.avatar}</span>
        <div className="profile-header__meta">
          <div className="page-eyebrow">Citizen Translator</div>
          <h1 className="profile-header__name">{currentUser.name}</h1>
          <p className="profile-header__bio">{currentUser.bio || 'Active member of the V.O.I.C.E. community.'}</p>
          <div style={{ marginTop: 8 }}>
            {(currentUser.languages || []).map(l => (
              <span key={l} className={`chip ${langClass(l)}`} style={{ marginRight: 6 }}>{l}</span>
            ))}
            <span style={{ fontSize: 13, color: 'var(--muted)', marginLeft: 8 }}>Joined {formatDate(currentUser.joinedAt)}</span>
          </div>
          <div className="profile-header__stats">
            <div>
              <div className="profile-header__stat-label">Completed</div>
              <div className="profile-header__stat-value">{completedTasks.length}</div>
            </div>
            <div>
              <div className="profile-header__stat-label">Avg rating given</div>
              <div className="profile-header__stat-value">{avgRating}</div>
            </div>
            <div>
              <div className="profile-header__stat-label">Badges</div>
              <div className="profile-header__stat-value">{earnedBadges.length}</div>
            </div>
          </div>
        </div>
      </div>

      <div className="card" style={{ marginBottom: 24 }}>
        <div className="card-eyebrow">Recognition</div>
        <h2 className="card-title">Badges earned</h2>
        <p style={{ color: 'var(--text-soft)', margin: '4px 0 12px' }}>Milestones you&rsquo;ve reached through your contributions.</p>
        <div className="badge-grid">
          {earnedBadges.map(b => <BadgeView key={b.id} badge={b} />)}
        </div>
        {lockedBadges.length > 0 && (
          <>
            <h3 className="subheading" style={{ marginTop: 28 }}>Locked — keep contributing!</h3>
            <div className="badge-grid">
              {lockedBadges.map(b => <BadgeView key={b.id} badge={b} locked />)}
            </div>
          </>
        )}
      </div>

      <div className="card">
        <div className="card-eyebrow">History</div>
        <h2 className="card-title">My completed tasks</h2>
        {completedTasks.length === 0 ? (
          <div className="empty" style={{ marginTop: 12 }}>
            <div className="empty__icon">📜</div>
            <div>You haven&rsquo;t completed any tasks yet.</div>
            <button className="btn btn--text" style={{ marginTop: 8 }} onClick={() => navigate('tasks')}>Browse open tasks →</button>
          </div>
        ) : (
          <table className="tbl" style={{ marginTop: 12 }}>
            <thead>
              <tr>
                <th>Task</th>
                <th>Language</th>
                <th>Submitted</th>
                <th>Avg rating given</th>
              </tr>
            </thead>
            <tbody>
              {completedTasks.map(t => {
                const myFbForTask = myFb.find(f => f.taskId === t.id);
                const myAvg = myFbForTask ? ((myFbForTask.accuracyRating + myFbForTask.fluencyRating + myFbForTask.toneRating) / 3).toFixed(2) : '—';
                return (
                  <tr key={t.id}>
                    <td>
                      <a onClick={() => navigate('task-detail', { id: t.id })} style={{ cursor: 'pointer' }}>{t.title}</a>
                      <div style={{ fontSize: 12, color: 'var(--muted)', marginTop: 2 }}>{t.agency}</div>
                    </td>
                    <td><span className={`chip ${langClass(t.targetLanguage)}`}>{t.targetLanguage}</span></td>
                    <td>{formatDate(myFbForTask?.submittedAt)}</td>
                    <td><strong>{myAvg}</strong> <span style={{ color: 'var(--gold)' }}>★</span></td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}

function BadgeView({ badge, locked }) {
  return (
    <div className={`badge ${locked ? 'badge--locked' : ''}`}>
      <div className="badge__icon">{badge.icon}</div>
      <div className="badge__name">{badge.name}</div>
      <div className="badge__desc">{badge.description}</div>
      <div className={`badge__tier badge__tier--${badge.tier}`}>{badge.tier}</div>
    </div>
  );
}

// ----------------------------------------------------------------------------
// CT CONTRIBUTIONS PAGE (public listing)
// ----------------------------------------------------------------------------
function ContributionsPage() {
  const { tasks, feedback, navigate } = useApp();
  const closedTasks = tasks.filter(t => isTaskExpired(t));

  return (
    <div className="page">
      <div className="page-header">
        <div>
          <div className="page-eyebrow">Community impact</div>
          <h1 className="page-title">CT <em>contributions</em></h1>
          <p className="page-subtitle">A public log of completed translation tasks and the Citizen Translators who shaped them. Transparency builds trust — and recognises every voice.</p>
        </div>
      </div>

      {closedTasks.length === 0 ? (
        <div className="empty">No completed tasks yet.</div>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          {closedTasks.map(t => {
            const fbs = feedback.filter(f => f.taskId === t.id);
            const ctNames = [...new Set(fbs.map(f => f.ctName))];
            return (
              <div key={t.id} className="card card--hover" onClick={() => navigate('task-detail', { id: t.id })} style={{ cursor: 'pointer' }}>
                <div style={{ display: 'flex', gap: 18, alignItems: 'flex-start' }}>
                  <div className="task-card__logo" style={{ width: 56, height: 56, fontSize: 13 }}>{t.agencyLogo}</div>
                  <div style={{ flex: 1 }}>
                    <div style={{ display: 'flex', gap: 8, alignItems: 'center', marginBottom: 4 }}>
                      <span className={`chip ${langClass(t.targetLanguage)}`}>{t.targetLanguage}</span>
                      <span className="chip chip--cat">{t.category}</span>
                      <span className="chip chip--expired">Closed</span>
                    </div>
                    <h3 style={{ fontFamily: 'var(--font-display)', fontSize: 22, fontWeight: 500, margin: '4px 0 6px', letterSpacing: '-0.2px' }}>{t.title}</h3>
                    <div style={{ color: 'var(--text-soft)', fontSize: 14, marginBottom: 14, lineHeight: 1.55 }}>{t.shortDescription}</div>

                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(140px, 1fr))', gap: 16, padding: '14px 0', borderTop: '1px solid var(--line-soft)', borderBottom: '1px solid var(--line-soft)', marginBottom: 12 }}>
                      <div>
                        <div className="info-row__label">Published</div>
                        <div className="info-row__value">{formatDate(t.publishDate)}</div>
                      </div>
                      <div>
                        <div className="info-row__label">Word count</div>
                        <div className="info-row__value">{t.estimatedWordCount}</div>
                      </div>
                      <div>
                        <div className="info-row__label">Outreach</div>
                        <div className="info-row__value">{formatNumber(t.outreachCount)}</div>
                      </div>
                      <div>
                        <div className="info-row__label">Contributions</div>
                        <div className="info-row__value">{fbs.length}</div>
                      </div>
                    </div>

                    <div>
                      <div className="info-row__label" style={{ marginBottom: 6 }}>Citizen Translators who submitted feedback</div>
                      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
                        {ctNames.map(n => (
                          <span key={n} className="chip">{n}</span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}

// ----------------------------------------------------------------------------
// TD DASHBOARD
// ----------------------------------------------------------------------------
function DashboardPage() {
  const [quarter, setQuarter] = useState('Q2-2026');
  const [segment, setSegment] = useState('All');

  const data = DASHBOARD_METRICS[quarter];
  const prevQuarter = QUARTERS[QUARTERS.indexOf(quarter) + 1];
  const prevData = prevQuarter ? DASHBOARD_METRICS[prevQuarter] : null;

  // Apply community segment filter — simulate by scaling Chinese/Malay/Tamil shares
  const applySegment = (val, lang) => {
    if (segment === 'All') return val;
    const total = data.feedbackByLanguage.Chinese + data.feedbackByLanguage.Malay + data.feedbackByLanguage.Tamil;
    const share = data.feedbackByLanguage[segment] / total;
    return Math.round(val * share);
  };

  const segPrev = (val, lang) => {
    if (!prevData) return null;
    if (segment === 'All') return val;
    const total = prevData.feedbackByLanguage.Chinese + prevData.feedbackByLanguage.Malay + prevData.feedbackByLanguage.Tamil;
    const share = prevData.feedbackByLanguage[segment] / total;
    return Math.round(val * share);
  };

  const metrics = [
    { label: 'Active Users / Total Users', val: `${applySegment(data.activeUsers)}/${applySegment(data.totalUsers)}`, num: applySegment(data.activeUsers), prev: prevData ? segPrev(prevData.activeUsers) : null },
    { label: 'Tasks Posted', val: applySegment(data.tasksPosted), num: applySegment(data.tasksPosted), prev: prevData ? segPrev(prevData.tasksPosted) : null },
    { label: 'Contributions Received', val: applySegment(data.contributionsReceived), num: applySegment(data.contributionsReceived), prev: prevData ? segPrev(prevData.contributionsReceived) : null },
    { label: 'New Sign-ups (Quarter)', val: applySegment(data.newSignups), num: applySegment(data.newSignups), prev: prevData ? segPrev(prevData.newSignups) : null },
  ];

  return (
    <div className="page">
      <div className="page-header">
        <div>
          <div className="page-eyebrow">Translation Department</div>
          <h1 className="page-title">Community <em>dashboard</em></h1>
          <p className="page-subtitle">Monitor health, growth, and engagement across all language communities. Compare quarters and drill into community segments.</p>
        </div>
        <div style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
          <select className="form-select" style={{ minWidth: 140 }} value={quarter} onChange={(e) => setQuarter(e.target.value)}>
            {QUARTERS.map(q => <option key={q} value={q}>{q.replace('-', ' ')}</option>)}
          </select>
          <select className="form-select" style={{ minWidth: 160 }} value={segment} onChange={(e) => setSegment(e.target.value)}>
            <option value="All">All communities</option>
            <option value="Chinese">Chinese 中文</option>
            <option value="Malay">Malay Melayu</option>
            <option value="Tamil">Tamil தமிழ்</option>
          </select>
        </div>
      </div>

      <div className="kpi-grid">
        {metrics.map((m) => {
          const delta = m.prev ? calcDelta(m.num, m.prev) : null;
          return (
            <div className="kpi" key={m.label}>
              <div className="kpi__label">{m.label}</div>
              <div className="kpi__value">{typeof m.val === 'number' ? formatNumber(m.val) : m.val}</div>
              {delta && (
                <div className={`kpi__delta kpi__delta--${delta.dir}`}>
                  {delta.dir === 'up' ? '▲' : '▼'} {Math.abs(delta.pct)}%
                  <span className="kpi__delta-period">vs {prevQuarter.replace('-', ' ')}</span>
                </div>
              )}
            </div>
          );
        })}
      </div>

      <div className="dash-row">
        <div className="card">
          <div className="card-eyebrow">Engagement quality</div>
          <h3 className="card-title">Operational metrics</h3>
          <div style={{ marginTop: 16 }}>
            <DialMetric label="Task completion rate" value={data.taskCompletionRate} suffix="%" max={100} prev={prevData?.taskCompletionRate} />
            <DialMetric label="Repeat contributor rate" value={data.repeatContributorRate} suffix="%" max={100} prev={prevData?.repeatContributorRate} />
            <DialMetric label="Avg turnaround time" value={data.avgTurnaroundDays} suffix=" days" max={14} prev={prevData?.avgTurnaroundDays} invertDelta />
          </div>
        </div>

        <div className="card">
          <div className="card-eyebrow">Reach by language</div>
          <h3 className="card-title">Active CTs by language</h3>
          <div className="bar-chart">
            {['Chinese', 'Malay', 'Tamil'].map(lang => {
              const max = Math.max(...Object.values(data.activeCTsByLanguage));
              const val = data.activeCTsByLanguage[lang];
              return (
                <div className="bar-row" key={lang}>
                  <div className="bar-row__label">{lang === 'Chinese' ? '中文' : lang === 'Malay' ? 'Melayu' : 'தமிழ்'}</div>
                  <div className="bar-row__track">
                    <div className={`bar-row__fill bar-row__fill--${lang === 'Chinese' ? 'cn' : lang === 'Malay' ? 'ml' : 'ta'}`} style={{ width: `${(val/max)*100}%` }} />
                  </div>
                  <div className="bar-row__value">{val}</div>
                </div>
              );
            })}
          </div>

          <h3 className="card-title" style={{ marginTop: 24 }}>Feedback volume by language</h3>
          <div className="bar-chart">
            {['Chinese', 'Malay', 'Tamil'].map(lang => {
              const max = Math.max(...Object.values(data.feedbackByLanguage));
              const val = data.feedbackByLanguage[lang];
              return (
                <div className="bar-row" key={lang}>
                  <div className="bar-row__label">{lang === 'Chinese' ? '中文' : lang === 'Malay' ? 'Melayu' : 'தமிழ்'}</div>
                  <div className="bar-row__track">
                    <div className={`bar-row__fill bar-row__fill--${lang === 'Chinese' ? 'cn' : lang === 'Malay' ? 'ml' : 'ta'}`} style={{ width: `${(val/max)*100}%` }} />
                  </div>
                  <div className="bar-row__value">{val}</div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      <div className="dash-row">
        <div className="card">
          <div className="card-eyebrow">Recognition</div>
          <h3 className="card-title">Badge distribution</h3>
          <div className="bar-chart">
            {Object.entries(data.badgeDistribution).sort((a,b) => b[1]-a[1]).map(([name, count]) => {
              const max = Math.max(...Object.values(data.badgeDistribution));
              return (
                <div className="bar-row" key={name}>
                  <div className="bar-row__label" style={{ fontSize: 12 }}>{name}</div>
                  <div className="bar-row__track">
                    <div className="bar-row__fill bar-row__fill--neutral" style={{ width: `${(count/max)*100}%` }} />
                  </div>
                  <div className="bar-row__value">{count}</div>
                </div>
              );
            })}
          </div>
        </div>

        <div className="card">
          <div className="card-eyebrow">Community share</div>
          <h3 className="card-title">Active CTs — share of total</h3>
          <Donut data={data.activeCTsByLanguage} />
        </div>
      </div>
    </div>
  );
}

function DialMetric({ label, value, suffix, max, prev, invertDelta }) {
  const pct = (value / max) * 100;
  let delta = null;
  if (prev != null) {
    const rawDelta = ((value - prev) / prev) * 100;
    const dir = invertDelta ? (rawDelta < 0 ? 'up' : 'down') : (rawDelta >= 0 ? 'up' : 'down');
    delta = { pct: Math.round(Math.abs(rawDelta) * 10) / 10, dir };
  }

  return (
    <div style={{ marginBottom: 18 }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: 6 }}>
        <span style={{ fontSize: 13, fontWeight: 600, color: 'var(--text-soft)' }}>{label}</span>
        <span style={{ fontFamily: 'var(--font-display)', fontSize: 24, fontWeight: 500 }}>
          {value}{suffix}
          {delta && (
            <span className={`kpi__delta kpi__delta--${delta.dir}`} style={{ fontSize: 11, marginLeft: 8 }}>
              {delta.dir === 'up' ? '▲' : '▼'} {delta.pct}%
            </span>
          )}
        </span>
      </div>
      <div className="bar-row__track" style={{ height: 8 }}>
        <div className="bar-row__fill bar-row__fill--neutral" style={{ width: `${pct}%` }} />
      </div>
    </div>
  );
}

function Donut({ data }) {
  const total = Object.values(data).reduce((a, b) => a + b, 0);
  const colors = { Chinese: 'var(--terracotta)', Malay: 'var(--teal)', Tamil: 'var(--gold)' };
  const radius = 60;
  const stroke = 24;
  const circumference = 2 * Math.PI * radius;
  let offset = 0;

  return (
    <div className="donut-wrap">
      <svg className="donut" viewBox="0 0 160 160">
        <circle cx={80} cy={80} r={radius} fill="none" stroke="var(--paper-warm)" strokeWidth={stroke} />
        {Object.entries(data).map(([k, v]) => {
          const len = (v / total) * circumference;
          const el = (
            <circle
              key={k}
              cx={80} cy={80} r={radius}
              fill="none"
              stroke={colors[k]}
              strokeWidth={stroke}
              strokeDasharray={`${len} ${circumference - len}`}
              strokeDashoffset={-offset}
              transform="rotate(-90 80 80)"
              style={{ transition: 'stroke-dasharray 0.6s ease' }}
            />
          );
          offset += len;
          return el;
        })}
        <text x={80} y={78} textAnchor="middle" fill="var(--ink)" style={{ fontFamily: 'var(--font-display)', fontSize: 24, fontWeight: 500 }}>{total}</text>
        <text x={80} y={96} textAnchor="middle" fill="var(--muted)" style={{ fontSize: 10, letterSpacing: 1, textTransform: 'uppercase' }}>CTs total</text>
      </svg>
      <div className="donut-legend">
        {Object.entries(data).map(([k, v]) => (
          <div className="legend-item" key={k}>
            <span className="legend-dot" style={{ background: colors[k] }} />
            <span className="legend-label">{k === 'Chinese' ? '中文 Chinese' : k === 'Malay' ? 'Bahasa Melayu' : 'தமிழ் Tamil'}</span>
            <span className="legend-value">{Math.round((v/total)*100)}%</span>
          </div>
        ))}
      </div>
    </div>
  );
}

// ----------------------------------------------------------------------------
// QUIZ PAGE
// ----------------------------------------------------------------------------
function QuizPage() {
  const { quizHistory, setQuizHistory, quizDoneToday, setQuizDoneToday, showToast } = useApp();
  const [stage, setStage] = useState('overview'); // overview | playing | done
  const [lang, setLang] = useState(null);
  const [idx, setIdx] = useState(0);
  const [selected, setSelected] = useState(null);
  const [correct, setCorrect] = useState(0);
  const [answers, setAnswers] = useState([]);

  const totalAnswered = quizHistory.reduce((s, h) => s + h.total, 0);
  const totalCorrect = quizHistory.reduce((s, h) => s + h.correct, 0);
  const accuracyOverall = totalAnswered ? Math.round((totalCorrect / totalAnswered) * 100) : 0;

  const accuracyByLang = ['Chinese', 'Malay', 'Tamil'].map(l => {
    const recs = quizHistory.filter(h => h.language === l);
    const t = recs.reduce((s, r) => s + r.total, 0);
    const c = recs.reduce((s, r) => s + r.correct, 0);
    return { lang: l, pct: t ? Math.round((c/t)*100) : 0, total: t };
  });

  const startQuiz = (selLang) => {
    if (quizDoneToday) return;
    setLang(selLang);
    setIdx(0); setCorrect(0); setSelected(null); setAnswers([]);
    setStage('playing');
  };

  const questions = lang ? SEED_QUIZ[lang].slice(0, 10) : [];
  const currentQ = questions[idx];

  const handlePick = (optIdx) => {
    if (selected !== null) return;
    setSelected(optIdx);
    const isCorrect = optIdx === currentQ.correct;
    setAnswers(prev => [...prev, { question: currentQ.english, picked: optIdx, correct: currentQ.correct, isCorrect }]);
    if (isCorrect) setCorrect(c => c + 1);
    setTimeout(() => {
      if (idx + 1 < questions.length) {
        setIdx(i => i + 1);
        setSelected(null);
      } else {
        // Finish
        const finalCorrect = correct + (isCorrect ? 1 : 0);
        const newRec = { date: '2026-05-14', language: lang, correct: finalCorrect, total: questions.length };
        setQuizHistory(h => [newRec, ...h]);
        setQuizDoneToday(true);
        setStage('done');
        if (finalCorrect === questions.length) showToast('Perfect score! Quiz Master badge unlocked.');
      }
    }, 850);
  };

  if (stage === 'playing') {
    return (
      <div className="page">
        <div style={{ marginBottom: 16 }}>
          <button className="btn btn--text" onClick={() => setStage('overview')}>← Quit quiz</button>
        </div>
        <div className="quiz-card">
          <div className="page-eyebrow">Question {idx + 1} of {questions.length} · English → {lang}</div>
          <div className="quiz-progress">
            {questions.map((_, i) => (
              <div key={i} className={`quiz-progress__dot ${i < idx ? 'quiz-progress__dot--done' : ''} ${i === idx ? 'quiz-progress__dot--current' : ''}`} />
            ))}
          </div>
          <div className="quiz-question">Translate: "{currentQ.english}"</div>
          {currentQ.options.map((opt, i) => {
            let cls = 'quiz-option';
            if (selected !== null) {
              if (i === currentQ.correct) cls += ' quiz-option--correct';
              else if (i === selected) cls += ' quiz-option--wrong';
            }
            return (
              <button key={i} className={`${cls} ${textLangClass(lang)}`} disabled={selected !== null} onClick={() => handlePick(i)}>
                {opt}
              </button>
            );
          })}
          <div style={{ marginTop: 16, fontSize: 13, color: 'var(--muted)' }}>Score so far: <strong style={{ color: 'var(--ink)' }}>{correct}</strong> / {idx + (selected !== null ? 1 : 0)}</div>
        </div>
      </div>
    );
  }

  if (stage === 'done') {
    const score = correct;
    const pct = Math.round((score / questions.length) * 100);
    return (
      <div className="page">
        <div className="quiz-card" style={{ textAlign: 'center' }}>
          <div className="page-eyebrow">Today&rsquo;s quiz · English → {lang}</div>
          <div style={{ fontSize: 80, margin: '8px 0' }}>{pct === 100 ? '🏆' : pct >= 70 ? '🎉' : '👏'}</div>
          <h2 className="page-title" style={{ fontSize: 36 }}>You scored <em>{score}/{questions.length}</em></h2>
          <p style={{ color: 'var(--text-soft)', marginTop: 0 }}>
            {pct === 100 ? 'A perfect run! You\'ve unlocked the Quiz Master badge.' :
              pct >= 70 ? 'Strong performance. Come back tomorrow for fresh questions.' :
              'Good effort. Practice strengthens fluency — see you tomorrow.'}
          </p>
          <button className="btn btn--primary btn--lg" style={{ marginTop: 16 }} onClick={() => setStage('overview')}>Back to overview</button>
        </div>
      </div>
    );
  }

  return (
    <div className="page">
      <div className="page-header">
        <div>
          <div className="page-eyebrow">Daily training</div>
          <h1 className="page-title">Sharpen your <em>fluency</em></h1>
          <p className="page-subtitle">Ten quick questions a day — one language at a time. Build a streak, climb the leaderboard, and earn the Quiz Master badge with a perfect score.</p>
        </div>
      </div>

      <div className="kpi-grid" style={{ marginBottom: 24 }}>
        <div className="kpi">
          <div className="kpi__label">Questions answered (all-time)</div>
          <div className="kpi__value">{totalAnswered}</div>
        </div>
        <div className="kpi">
          <div className="kpi__label">Overall accuracy</div>
          <div className="kpi__value">{accuracyOverall}<span className="kpi__value-sub">%</span></div>
        </div>
        <div className="kpi">
          <div className="kpi__label">Today&rsquo;s status</div>
          <div className="kpi__value" style={{ fontSize: 22, lineHeight: 1.3 }}>{quizDoneToday ? '✓ Completed' : '○ Not yet'}</div>
          <div className="kpi__delta" style={{ color: 'var(--muted)' }}>{quizDoneToday ? 'Come back tomorrow for fresh questions.' : 'You have 10 questions remaining today.'}</div>
        </div>
      </div>

      <div className="dash-row">
        <div className="card">
          <div className="card-eyebrow">Pick a language</div>
          <h3 className="card-title">Today&rsquo;s quiz</h3>
          <p style={{ color: 'var(--text-soft)', marginBottom: 16 }}>You can complete one quiz per day. {quizDoneToday && <strong style={{ color: 'var(--success)' }}>Today&rsquo;s quiz is complete.</strong>}</p>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))', gap: 10 }}>
            {['Chinese', 'Malay', 'Tamil'].map(l => (
              <button
                key={l}
                className="btn btn--ghost btn--lg"
                disabled={quizDoneToday}
                onClick={() => startQuiz(l)}
                style={{ flexDirection: 'column', padding: '20px 16px', height: 'auto', alignItems: 'center', justifyContent: 'center', gap: 4 }}
              >
                <div style={{ fontFamily: 'var(--font-display)', fontSize: 22, fontWeight: 500 }}>
                  {l === 'Chinese' ? '中文' : l === 'Malay' ? 'Melayu' : 'தமிழ்'}
                </div>
                <div style={{ fontSize: 12, color: 'var(--muted)', fontWeight: 500 }}>English → {l}</div>
              </button>
            ))}
          </div>
        </div>

        <div className="card">
          <div className="card-eyebrow">Performance</div>
          <h3 className="card-title">Accuracy by language</h3>
          <div className="bar-chart">
            {accuracyByLang.map(a => (
              <div className="bar-row" key={a.lang}>
                <div className="bar-row__label">{a.lang === 'Chinese' ? '中文' : a.lang === 'Malay' ? 'Melayu' : 'தமிழ்'}</div>
                <div className="bar-row__track">
                  <div className={`bar-row__fill bar-row__fill--${a.lang === 'Chinese' ? 'cn' : a.lang === 'Malay' ? 'ml' : 'ta'}`} style={{ width: `${a.pct}%` }} />
                </div>
                <div className="bar-row__value">{a.pct}%</div>
              </div>
            ))}
          </div>
          <div style={{ fontSize: 12, color: 'var(--muted)', marginTop: 12 }}>Based on your last {quizHistory.length} sessions.</div>
        </div>
      </div>

      <div className="card" style={{ marginTop: 20 }}>
        <div className="card-eyebrow">Recent activity</div>
        <h3 className="card-title">Quiz history</h3>
        <table className="tbl" style={{ marginTop: 8 }}>
          <thead>
            <tr><th>Date</th><th>Language</th><th>Score</th><th>Accuracy</th></tr>
          </thead>
          <tbody>
            {quizHistory.slice(0, 10).map((h, i) => (
              <tr key={i}>
                <td>{formatDate(h.date)}</td>
                <td><span className={`chip ${langClass(h.language)}`}>{h.language}</span></td>
                <td><strong>{h.correct}</strong> / {h.total}</td>
                <td>{Math.round((h.correct/h.total)*100)}%</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

// ----------------------------------------------------------------------------
// FOOTER
// ----------------------------------------------------------------------------
function Footer() {
  return (
    <footer className="app-footer">
      V.O.I.C.E. — Volunteer · Ownership · Impact · Community · Engagement · A prototype portal for whole-of-government community translation engagement
    </footer>
  );
}

// ----------------------------------------------------------------------------
// ROUTER
// ----------------------------------------------------------------------------
function Router() {
  const { route, currentUser } = useApp();

  // Role guard helper
  const ensure = (roles, fallback = 'home') => {
    if (!roles.includes(currentUser.role)) return null;
    return true;
  };

  switch (route.name) {
    case 'home': return <HomePage />;
    case 'tasks': return <TasksPage />;
    case 'my-tasks':
      if (currentUser.role !== 'WOG') return <HomePage />;
      return <TasksPage filterByCurrentWog={true} />;
    case 'task-detail': return <TaskDetailPage />;
    case 'review-result': return <ReviewResultPage />;
    case 'contributions': return <ContributionsPage />;
    case 'profile':
      if (currentUser.role !== 'CT') return <HomePage />;
      return <ProfilePage />;
    case 'post-task':
      if (!['WOG', 'Administrator'].includes(currentUser.role)) return <HomePage />;
      return <PostTaskPage />;
    case 'dashboard':
      if (!['TD', 'Administrator'].includes(currentUser.role)) return <HomePage />;
      return <DashboardPage />;
    case 'quiz':
      if (currentUser.role !== 'CT') return <HomePage />;
      return <QuizPage />;
    default: return <HomePage />;
  }
}

// ----------------------------------------------------------------------------
// APP ROOT
// ----------------------------------------------------------------------------
function App() {
  return (
    <AppProvider>
      <Header />
      <main>
        <Router />
      </main>
      <Footer />
    </AppProvider>
  );
}

ReactDOM.createRoot(document.getElementById('root')).render(<App />);
