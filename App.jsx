import React, { useState, useEffect, useRef, useMemo } from 'react';
import {
  Home, Calendar as CalendarIcon, CheckSquare, BarChart3, User, Plus, X,
  Bell, Moon, Sun, Sparkles, Droplets, Trash2, Send, Volume2,
  ArrowUpRight, ArrowDownLeft, ArrowLeftRight, CheckCircle2, Briefcase,
  Clock, BookHeart, Lock, ShieldCheck, Award, Settings, Edit3, Copy,
  Utensils, CalendarHeart, Search, Play, Pause, Square, RotateCcw,
  Pin, Image as ImageIcon, Star, Compass, Heart, GraduationCap,
  ChevronUp, ChevronDown, Eye, EyeOff, Download, Upload, RefreshCw, ExternalLink
} from 'lucide-react';

// --- SAFE BACKWARD-COMPATIBLE LOCALSTORAGE HOOK ---
function usePersistentState(key, defaultValue) {
  const [state, setState] = useState(() => {
    try {
      const saved = localStorage.getItem(key);
      return saved !== null ? JSON.parse(saved) : defaultValue;
    } catch {
      return defaultValue;
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(key, JSON.stringify(state));
    } catch (e) {
      console.error('Storage save error:', e);
    }
  }, [key, state]);

  return [state, setState];
}

// --- ASIA/KOLKATA DATE HELPERS ---
function getISTDateString(offsetDays = 0) {
  const now = new Date(Date.now() + offsetDays * 86400000);
  const parts = new Intl.DateTimeFormat('en-CA', {
    timeZone: 'Asia/Kolkata',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit'
  }).formatToParts(now);
  const y = parts.find((p) => p.type === 'year').value;
  const m = parts.find((p) => p.type === 'month').value;
  const d = parts.find((p) => p.type === 'day').value;
  return `${y}-${m}-${d}`;
}

function getISTTimeHHMM() {
  const parts = new Intl.DateTimeFormat('en-GB', {
    timeZone: 'Asia/Kolkata',
    hour: '2-digit',
    minute: '2-digit',
    hour12: false
  }).formatToParts(new Date());
  const h = parts.find((p) => p.type === 'hour').value;
  const m = parts.find((p) => p.type === 'minute').value;
  return `${h}:${m}`;
}

function getDaysLeft(dateStr) {
  if (!dateStr) return null;
  const todayStr = getISTDateString(0);
  const t1 = new Date(`${todayStr}T00:00:00+05:30`);
  const t2 = new Date(`${dateStr}T00:00:00+05:30`);
  return Math.ceil((t2 - t1) / 86400000);
}

// --- SHA-256 SALTED PIN HASHING (NEVER STORES PLAIN TEXT PIN) ---
async function hashPinWithSalt(pin, salt) {
  const enc = new TextEncoder().encode(`${salt}:${pin}`);
  const buf = await crypto.subtle.digest('SHA-256', enc);
  return Array.from(new Uint8Array(buf))
    .map((b) => b.toString(16).padStart(2, '0'))
    .join('');
}

// --- STELLA MARIS COLLEGE ACADEMIC CALENDAR (DEC 2026 - APR 2027) ---
const SMC_ACADEMIC_CALENDAR = {
  '2026-12-01': { dayOrder: 'Day Order 4', event: '' },
  '2026-12-02': { dayOrder: 'Day Order 5', event: 'No Phone Day' },
  '2026-12-03': { dayOrder: 'Day Order 6', event: '' },
  '2026-12-04': { dayOrder: 'Day Order 1', event: '' },
  '2026-12-05': { dayOrder: 'Holiday', event: 'Saturday Holiday' },
  '2026-12-06': { dayOrder: 'Holiday', event: 'Sunday' },
  '2026-12-07': { dayOrder: 'Day Order 2', event: '' },
  '2026-12-08': { dayOrder: 'Day Order 3', event: '' },
  '2026-12-09': { dayOrder: 'Day Order 4', event: '' },
  '2026-12-10': { dayOrder: 'Day Order 5', event: '' },
  '2026-12-11': { dayOrder: 'Day Order 6', event: '' },
  '2026-12-12': { dayOrder: 'Day Order 1', event: 'Working Saturday • Christmas Fete' },
  '2026-12-13': { dayOrder: 'Holiday', event: 'Sunday' },
  '2026-12-14': { dayOrder: 'Day Order 2', event: '' },
  '2026-12-15': { dayOrder: 'Day Order 3', event: 'Mentoring Day' },
  '2026-12-16': { dayOrder: 'Day Order 4', event: '' },
  '2026-12-17': { dayOrder: 'Day Order 5', event: 'Ethos Day' },
  '2026-12-18': { dayOrder: 'Day Order 6', event: '' },
  '2026-12-19': { dayOrder: 'Holiday', event: 'Saturday Holiday' },
  '2026-12-20': { dayOrder: 'Holiday', event: 'Sunday' },
  '2026-12-21': { dayOrder: 'Day Order 1', event: 'Christmas Celebrations' },
  '2026-12-22': { dayOrder: 'Holiday', event: 'Christmas Holidays' },
  '2026-12-23': { dayOrder: 'Holiday', event: 'Christmas Holidays' },
  '2026-12-24': { dayOrder: 'Holiday', event: 'Christmas Holidays' },
  '2026-12-25': { dayOrder: 'Holiday', event: 'Christmas' },
  '2026-12-26': { dayOrder: 'Holiday', event: 'Christmas Holidays' },
  '2026-12-27': { dayOrder: 'Holiday', event: 'Sunday' },
  '2026-12-28': { dayOrder: 'Holiday', event: 'Christmas Holidays' },
  '2026-12-29': { dayOrder: 'Holiday', event: 'Christmas Holidays' },
  '2026-12-30': { dayOrder: 'Holiday', event: 'Christmas Holidays' },
  '2026-12-31': { dayOrder: 'Holiday', event: 'New Year Eve Holiday' },
  '2027-01-01': { dayOrder: 'Holiday', event: 'New Year' },
  '2027-01-04': { dayOrder: 'Day Order 2', event: 'College Reopens' },
  '2027-01-05': { dayOrder: 'Day Order 3', event: '' },
  '2027-01-06': { dayOrder: 'Day Order 4', event: 'Foundation Day' },
  '2027-01-07': { dayOrder: 'CA 1 Test', event: 'CA 1 Exam' },
  '2027-01-08': { dayOrder: 'CA 1 Test', event: 'CA 1 Exam' },
  '2027-01-09': { dayOrder: 'CA 1 Test', event: 'CA 1 Exam (Working Saturday)' },
  '2027-01-11': { dayOrder: 'CA 1 Test', event: 'CA 1 Exam' },
  '2027-01-12': { dayOrder: 'CA 1 Test', event: 'CA 1 Exam' },
  '2027-01-13': { dayOrder: 'Day Order 5', event: 'No Phone Day' },
  '2027-01-14': { dayOrder: 'Day Order 6', event: 'Pongal Celebration' },
  '2027-01-18': { dayOrder: 'Day Order 1', event: '' },
  '2027-01-19': { dayOrder: 'Day Order 2', event: 'Ethos Day' },
  '2027-01-20': { dayOrder: 'Day Order 3', event: 'Sports Day' },
  '2027-01-21': { dayOrder: 'Day Order 4', event: '' },
  '2027-01-25': { dayOrder: 'Day Order 5', event: '' },
  '2027-01-27': { dayOrder: 'Day Order 6', event: '' },
  '2027-01-28': { dayOrder: 'Day Order 1', event: 'Ethnic Day' },
  '2027-01-29': { dayOrder: 'Day Order 2', event: 'Industry Connect' },
  '2027-01-30': { dayOrder: 'Day Order 3', event: 'Working Saturday' },
  '2027-02-01': { dayOrder: 'Day Order 4', event: 'No Phone Day' },
  '2027-02-02': { dayOrder: 'Day Order 5', event: '' },
  '2027-02-03': { dayOrder: 'Day Order 6', event: 'Mentoring Day' },
  '2027-02-04': { dayOrder: 'Day Order 1', event: '' },
  '2027-02-05': { dayOrder: 'Day Order 2', event: '' },
  '2027-02-08': { dayOrder: 'Day Order 3', event: 'Ethos Day' },
  '2027-02-09': { dayOrder: 'Day Order 4', event: 'Prelude To Aquilae' },
  '2027-02-10': { dayOrder: 'Day Order 5', event: 'Ash Wednesday' },
  '2027-02-11': { dayOrder: 'Day Order 6', event: 'NCC Day' },
  '2027-02-12': { dayOrder: 'Day Order 1', event: '' },
  '2027-02-13': { dayOrder: 'Day Order 2', event: 'Working Saturday • Aquilae' },
  '2027-02-15': { dayOrder: 'Day Order 3', event: '' },
  '2027-02-16': { dayOrder: 'Day Order 4', event: 'NSS/YRC/RRC Day' },
  '2027-02-17': { dayOrder: 'Day Order 5', event: 'Election Campaign' },
  '2027-02-18': { dayOrder: 'Day Order 6', event: 'Sports Day' },
  '2027-02-19': { dayOrder: 'Day Order 1', event: 'Students Union Elections' },
  '2027-02-22': { dayOrder: 'Day Order 2', event: '' },
  '2027-02-23': { dayOrder: 'Day Order 3', event: '' },
  '2027-02-24': { dayOrder: 'Day Order 4', event: '' },
  '2027-02-25': { dayOrder: 'CA 2 Test', event: 'CA 2 Exam' },
  '2027-02-26': { dayOrder: 'CA 2 Test', event: 'CA 2 Exam' },
  '2027-02-27': { dayOrder: 'CA 2 Test', event: 'CA 2 Exam (Working Saturday)' },
  '2027-03-01': { dayOrder: 'CA 2 Test', event: 'CA 2 Exam' },
  '2027-03-02': { dayOrder: 'CA 2 Test', event: 'CA 2 Exam' },
  '2027-03-03': { dayOrder: 'Day Order 5', event: '' },
  '2027-03-04': { dayOrder: 'Day Order 6', event: '' },
  '2027-03-05': { dayOrder: 'Day Order 1', event: '' },
  '2027-03-06': { dayOrder: 'Day Order 2', event: 'Working Saturday' },
  '2027-03-08': { dayOrder: 'Day Order 3', event: "International Women's Day" },
  '2027-03-09': { dayOrder: 'Day Order 4', event: 'Union Day' },
  '2027-03-11': { dayOrder: 'Day Order 5', event: 'Mentoring Day • No Phone Day' },
  '2027-03-12': { dayOrder: 'Day Order 6', event: '' },
  '2027-03-15': { dayOrder: 'Day Order 1', event: 'Last Date for III Component!' },
  '2027-03-16': { dayOrder: 'Day Order 2', event: 'Farewell' },
  '2027-03-17': { dayOrder: 'Day Order 3', event: 'Valedictory' },
  '2027-03-18': { dayOrder: 'Day Order 4', event: 'Thanksgiving Mass' },
  '2027-03-19': { dayOrder: 'Day Order 5', event: 'Practical Exam Begins' },
  '2027-03-20': { dayOrder: 'Day Order 6', event: 'Working Saturday' },
  '2027-03-22': { dayOrder: 'Day Order 1', event: 'Ethos Day' },
  '2027-03-23': { dayOrder: 'Day Order 2', event: 'Submission of Projects / Dissertations' },
  '2027-03-24': { dayOrder: 'Day Order 3', event: '' },
  '2027-03-31': { dayOrder: 'End Semester', event: 'End Semester Exams Begin!' }
};

// --- PRESERVED COLLEGE TIMETABLE (DAY ORDER 1-6, PERIODS 6-10) ---
const DEFAULT_TIMETABLE = {
  'Day Order 1': [
    { id: 'd1_6', period: 'Period 6', timing: '1:30 PM', subject: 'FC-LN', materials: 'FC-LN Notebook' },
    { id: 'd1_7', period: 'Period 7', timing: '2:25 PM', subject: 'FC-EL', materials: 'FC-EL Book & Notes' },
    { id: 'd1_8', period: 'Period 8', timing: '3:20 PM', subject: 'FC-LN', materials: 'FC-LN Notebook' },
    { id: 'd1_9', period: 'Period 9', timing: '4:15 PM', subject: 'MC HR-RD', materials: 'HR-RD Text & Case Notes' },
    { id: 'd1_10', period: 'Period 10', timing: '5:05 PM', subject: 'SEC (GE)', materials: 'SEC (GE) File' }
  ],
  'Day Order 2': [
    { id: 'd2_6', period: 'Period 6', timing: '1:30 PM', subject: 'MC HR-RD', materials: 'HR-RD Text & Case Notes' },
    { id: 'd2_7', period: 'Period 7', timing: '2:25 PM', subject: 'MC PI-DS', materials: 'PI-DS Notebook & Calculator' },
    { id: 'd2_8', period: 'Period 8', timing: '3:20 PM', subject: 'ME / ME', materials: 'ME Notebook' },
    { id: 'd2_9', period: 'Period 9', timing: '4:15 PM', subject: 'II SE ST', materials: 'II SE ST Notes' },
    { id: 'd2_10', period: 'Period 10', timing: '5:05 PM', subject: 'FC EL', materials: 'FC-EL Book' }
  ],
  'Day Order 3': [
    { id: 'd3_6', period: 'Period 6', timing: '1:30 PM', subject: 'ME / ME', materials: 'ME Notebook' },
    { id: 'd3_7', period: 'Period 7', timing: '2:25 PM', subject: 'FC-EL', materials: 'FC-EL Book & Notes' },
    { id: 'd3_8', period: 'Period 8', timing: '3:20 PM', subject: 'FC-LN', materials: 'FC-LN Notebook' },
    { id: 'd3_9', period: 'Period 9', timing: '4:15 PM', subject: 'MC PI-DS', materials: 'PI-DS Notebook & Calculator' },
    { id: 'd3_10', period: 'Period 10', timing: '5:05 PM', subject: 'MC PI-DS', materials: 'PI-DS Notebook & Calculator' }
  ],
  'Day Order 4': [
    { id: 'd4_6', period: 'Period 6', timing: '1:30 PM', subject: 'FC-EL', materials: 'FC-EL Book & Notes' },
    { id: 'd4_7', period: 'Period 7', timing: '2:25 PM', subject: 'MC PI-DS', materials: 'PI-DS Notebook & Calculator' },
    { id: 'd4_8', period: 'Period 8', timing: '3:20 PM', subject: 'MC HR-RD', materials: 'HR-RD Text & Case Notes' },
    { id: 'd4_9', period: 'Period 9', timing: '4:15 PM', subject: 'FC-LN', materials: 'FC-LN Notebook' },
    { id: 'd4_10', period: 'Period 10', timing: '5:05 PM', subject: 'VE', materials: 'Value Education (VE) Book' }
  ],
  'Day Order 5': [
    { id: 'd5_6', period: 'Period 6', timing: '1:30 PM', subject: 'FC-LN', materials: 'FC-LN Notebook' },
    { id: 'd5_7', period: 'Period 7', timing: '2:25 PM', subject: 'SEC (GE)', materials: 'SEC (GE) File' },
    { id: 'd5_8', period: 'Period 8', timing: '3:20 PM', subject: 'FC-EL', materials: 'FC-EL Book & Notes' },
    { id: 'd5_9', period: 'Period 9', timing: '4:15 PM', subject: 'ME / ME', materials: 'ME Notebook' },
    { id: 'd5_10', period: 'Period 10', timing: '5:05 PM', subject: 'MC HR-RD', materials: 'HR-RD Text & Case Notes' }
  ],
  'Day Order 6': [
    { id: 'd6_6', period: 'Period 6', timing: '1:30 PM', subject: 'FC-LN', materials: 'FC-LN Notebook' },
    { id: 'd6_7', period: 'Period 7', timing: '2:25 PM', subject: 'VE', materials: 'Value Education (VE) Book' },
    { id: 'd6_8', period: 'Period 8', timing: '3:20 PM', subject: 'MC HR-RD', materials: 'HR-RD Text & Case Notes' },
    { id: 'd6_9', period: 'Period 9', timing: '4:15 PM', subject: 'MC PI-DS', materials: 'PI-DS Notebook & Calculator' },
    { id: 'd6_10', period: 'Period 10', timing: '5:05 PM', subject: 'FC EL', materials: 'FC-EL Book & Notes' }
  ]
};

// --- WEB AUDIO LOUD RINGTONE ENGINE ---
function playLoudAlarmTone(type = 'siren') {
  try {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    const notes = type === 'gentle' ? [523.25, 659.25, 783.99, 1046.5] : [880, 1174.66, 880, 1174.66, 1318.5];
    notes.forEach((freq, idx) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = type === 'gentle' ? 'sine' : 'sawtooth';
      osc.frequency.setValueAtTime(freq, ctx.currentTime + idx * 0.2);
      gain.gain.setValueAtTime(0.01, ctx.currentTime + idx * 0.2);
      gain.gain.exponentialRampToValueAtTime(0.95, ctx.currentTime + idx * 0.2 + 0.03);
      gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + idx * 0.2 + 0.42);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(ctx.currentTime + idx * 0.2);
      osc.stop(ctx.currentTime + idx * 0.2 + 0.45);
    });
  } catch (e) {
    console.warn('Audio blocked:', e);
  }
}

// --- PASTEL THEME PRESETS ---
const PASTEL_THEMES = {
  lavender: {
    name: 'Soft Lavender',
    bgLight: 'bg-[#F8F5FF]',
    heroGrad: 'from-[#A78BFA] via-[#C084FC] to-[#F472B6]',
    accentBtn: 'bg-[#7C3AED] text-white',
    pillActive: 'bg-[#EDE9FE] text-[#5B21B6]'
  },
  babypink: {
    name: 'Baby Pink Diary',
    bgLight: 'bg-[#FFF5F8]',
    heroGrad: 'from-[#F472B6] via-[#FB7185] to-[#FBBF24]',
    accentBtn: 'bg-[#DB2777] text-white',
    pillActive: 'bg-[#FCE7F3] text-[#9D174D]'
  },
  lightblue: {
    name: 'Pastel Sky & Mint',
    bgLight: 'bg-[#F2F9FF]',
    heroGrad: 'from-[#38BDF8] via-[#818CF8] to-[#34D399]',
    accentBtn: 'bg-[#0284C7] text-white',
    pillActive: 'bg-[#E0F2FE] text-[#075985]'
  },
  cream: {
    name: 'Warm Cream & Rose',
    bgLight: 'bg-[#FDFBF7]',
    heroGrad: 'from-[#D97706] via-[#F43F5E] to-[#8B5CF6]',
    accentBtn: 'bg-[#B45309] text-white',
    pillActive: 'bg-[#FEF3C7] text-[#92400E]'
  }
};

const DEFAULT_WIDGETS = [
  { id: 'timetable', label: "Today's College Timetable & Day Order", visible: true },
  { id: 'reminders', label: "Today's Reminders & Upcoming Events", visible: true },
  { id: 'upsc', label: 'UPSC Preparation Progress', visible: true },
  { id: 'todos', label: "Today's To-Do & Completion %", visible: true },
  { id: 'components', label: 'Upcoming Components & Projects', visible: true },
  { id: 'water', label: 'Water Intake Reminder Status', visible: true },
  { id: 'study', label: "Today's Study Hours", visible: true },
  { id: 'internship', label: 'Internship Status & Reminders', visible: true },
  { id: 'birthdays', label: 'Upcoming Birthdays & Occasions', visible: true },
  { id: 'goals', label: 'Personal Goals & Daily Priorities', visible: true }
];

const EXPENSE_CATEGORIES = [
  'Food',
  'Travel',
  'College',
  'Shopping',
  'Personal Care',
  'Entertainment',
  'Stationery & Books',
  'Other Expenses'
];

export default function App() {
  // Navigation: HOME | CALENDAR | TASKS | TRACKER | PROFILE + Sub-views
  const [mainTab, setMainTab] = useState('HOME');
  const [subView, setSubView] = useState('main'); // routes to specific sub-modules cleanly
  const [darkMode, setDarkMode] = usePersistentState('oviverse_dark', false);
  const [themeKey, setThemeKey] = usePersistentState('oviverse_pastel_theme', 'lavender');
  const [fontStyle, setFontStyle] = usePersistentState('oviverse_font_style', 'sans'); // 'sans' | 'serif' | 'mono'

  const todayStr = getISTDateString(0);
  const tomorrowStr = getISTDateString(1);
  const theme = PASTEL_THEMES[themeKey] || PASTEL_THEMES.lavender;

  // Profile & Salted PIN Security
  const [profile, setProfile] = usePersistentState('oviverse_profile', {
    name: 'Ovi',
    waterGoal: 2500,
    calorieGoal: 2000,
    pinHash: '',
    pinSalt: '',
    lockJournal: true,
    morningBriefingTime: '09:00',
    googleClientId: '',
    googleIcalUrl: ''
  });

  // 1. VIRTUAL COMPANION (EDITABLE NAME, CHARACTER, OUTFIT, HAIR, ROOM, EXPRESSIONS)
  const [companion, setCompanion] = usePersistentState('oviverse_companion', {
    name: 'Mimi',
    character: '🐰 Bunny Scholar',
    hair: '🎀 Pastel Ribbon',
    outfit: '👗 Lavender Blazer',
    accessory: '📚 Mini UPSC Book',
    room: '🌸 Pastel Study Desk'
  });
  const [showCompanionModal, setShowCompanionModal] = useState(false);

  // 2. HOME WIDGET ORDER & VISIBILITY
  const [widgets, setWidgets] = usePersistentState('oviverse_home_widgets', DEFAULT_WIDGETS);
  const [showWidgetEditor, setShowWidgetEditor] = useState(false);

  // 3. MOOD & ENERGY TRACKER
  const [moodOptions, setMoodOptions] = usePersistentState('oviverse_mood_options', [
    { emoji: '😊', label: 'Happy' },
    { emoji: '😌', label: 'Calm' },
    { emoji: '🤩', label: 'Excited' },
    { emoji: '🔥', label: 'Motivated' },
    { emoji: '😴', label: 'Tired' },
    { emoji: '😰', label: 'Anxious' },
    { emoji: '😢', label: 'Sad' }
  ]);
  const [moodLogs, setMoodLogs] = usePersistentState('oviverse_mood_logs_v2', {});
  const todayMoodObj = moodLogs[todayStr] || { mood: '😊 Happy', energy: 4, note: '' };

  // 4. COLLEGE TIMETABLE & DAY-ORDER SYSTEM (WITH EXCEPTIONAL OVERRIDES & FULL CRUD)
  const [dayOrderSchedule, setDayOrderSchedule] = usePersistentState('oviverse_do_schedule_v2', DEFAULT_TIMETABLE);
  const [exceptionalOverrides, setExceptionalOverrides] = usePersistentState('oviverse_do_overrides', {});
  const [selectedDoEdit, setSelectedDoEdit] = useState('Day Order 1');
  const [packedToday, setPackedToday] = usePersistentState('oviverse_packed_today', {});

  const resolveDayOrderForDate = (dateStr) => {
    if (exceptionalOverrides[dateStr]) {
      return { dayOrder: exceptionalOverrides[dateStr], event: 'Exceptional Override' };
    }
    return SMC_ACADEMIC_CALENDAR[dateStr] || { dayOrder: 'Day Order 1', event: '' };
  };

  const todayCollegeInfo = resolveDayOrderForDate(todayStr);
  const tomorrowCollegeInfo = resolveDayOrderForDate(tomorrowStr);
  const todaysClasses = dayOrderSchedule[todayCollegeInfo.dayOrder] || [];
  const tomorrowsClasses = dayOrderSchedule[tomorrowCollegeInfo.dayOrder] || [];

  // Period Add/Edit Form
  const [periodForm, setPeriodForm] = useState({ id: null, period: '', timing: '', subject: '', materials: '' });

  // 5. CALENDAR, BIRTHDAYS & SPECIAL OCCASIONS
  const [events, setEvents] = usePersistentState('oviverse_calendar_events', [
    { id: 'ev1', title: 'End Semester Exams Begin', date: '2027-03-31', time: '09:30', category: 'College Exam', reminderDays: 3 }
  ]);
  const [birthdays, setBirthdays] = usePersistentState('oviverse_birthdays', [
    { id: 'b1', name: 'Best Friend', date: '2026-12-18', relationship: 'College Friend', reminderDays: 1 }
  ]);
  const [calFilterDate, setCalFilterDate] = useState(todayStr);
  const [eventForm, setEventForm] = useState({ id: null, title: '', date: todayStr, time: '10:00', category: 'Personal', reminderDays: 1 });
  const [bdayForm, setBdayForm] = useState({ id: null, name: '', date: '', relationship: 'Friend', reminderDays: 1 });

  // 6. COMPONENTS (PROJECTS & ACTIVITIES - FULL FIELDS + CRUD)
  const [components, setComponents] = usePersistentState('oviverse_components_v3', [
    {
      id: 'comp1',
      title: 'English Component Presentation',
      subject: 'FC-EL',
      chapter: 'Unit 2 Prose & Communication',
      description: 'Prepare slides and speaker notes',
      assignedDate: '2026-11-28',
      submissionDate: '2026-12-14',
      status: 'In Progress',
      priority: 'High',
      notes: 'Carry printed handout',
      reminderDateTime: '2026-12-13T18:00'
    },
    {
      id: 'comp2',
      title: 'III Component Final Submission',
      subject: 'All Core Subjects',
      chapter: 'CIA III Component',
      description: 'Final submission per SMC calendar',
      assignedDate: '2027-02-01',
      submissionDate: '2027-03-15',
      status: 'Not Started',
      priority: 'High',
      notes: 'Verify cover page format',
      reminderDateTime: '2027-03-12T09:00'
    }
  ]);
  const [compFilter, setCompFilter] = useState('active'); // 'active' | 'completed' | 'all'
  const [compForm, setCompForm] = useState({
    id: null, title: '', subject: '', chapter: '', description: '',
    assignedDate: todayStr, submissionDate: '', status: 'Not Started', priority: 'Medium', notes: '', reminderDateTime: ''
  });

  // 7. DAILY TASKS, RECURRING ROUTINES & MONTHLY CHECKLIST MATRIX
  const [dailyTodos, setDailyTodos] = usePersistentState('oviverse_daily_todos', [
    { id: 't1', title: 'Pack tomorrow’s Day Order books before sleep', done: false, priority: 'High' },
    { id: 't2', title: 'Read The Hindu editorial + 15 mins vocabulary', done: false, priority: 'Medium' }
  ]);
  const [todoForm, setTodoForm] = useState({ id: null, title: '', priority: 'Medium' });

  const [routines, setRoutines] = usePersistentState('oviverse_routines', [
    { id: 'r1', title: 'Morning 9 AM College & Bag Check', time: '09:00', days: 'Mon–Sat', active: true },
    { id: 'r2', title: 'Evening UPSC Revision & Current Affairs', time: '19:30', days: 'Daily', active: true }
  ]);
  const [routineForm, setRoutineForm] = useState({ id: null, title: '', time: '08:00', days: 'Daily', active: true });

  // Monthly Matrix (Auto 28/29/30/31 days, marks missed past days X, never future)
  const [matrixYear, setMatrixYear] = useState(2026);
  const [matrixMonth, setMatrixMonth] = useState(11); // Dec 2026
  const [matrixTasks, setMatrixTasks] = usePersistentState('oviverse_matrix_tasks', [
    { id: 'm1', title: 'Drink 2.5L Water (3-Hr Schedule)' },
    { id: 'm2', title: 'Eat 3 Full Meals + Healthy Snacks' },
    { id: 'm3', title: 'College Revision / Component Work' },
    { id: 'm4', title: 'UPSC Syllabus Topic + Newspaper' }
  ]);
  const [matrixLogs, setMatrixLogs] = usePersistentState('oviverse_matrix_logs', {});
  const [newMatrixHabit, setNewMatrixHabit] = useState('');

  // 8. PERSONAL FINANCE (SEPARATE BANK & CASH IN HAND + NON-DOUBLE-COUNTED TRANSFERS)
  const [bankBalance, setBankBalance] = usePersistentState('oviverse_bank_bal', 3500);
  const [cashBalance, setCashBalance] = usePersistentState('oviverse_cash_bal', 850);
  const [transactions, setTransactions] = usePersistentState('oviverse_finance_tx', [
    { id: 'tx1', kind: 'income', account: 'bank', category: 'Money from Parents', amount: 1500, description: 'Given by parents for college & books', date: todayStr },
    { id: 'tx2', kind: 'expense', account: 'cash', category: 'Food', amount: 90, description: 'College canteen lunch & fruit', date: todayStr }
  ]);
  const [txForm, setTxForm] = useState({
    id: null, kind: 'expense', account: 'cash', toAccount: 'bank', category: 'Food', amount: '', description: '', date: todayStr
  });

  // 9. STUDY MODE & FOCUS TIMER
  const [studySessions, setStudySessions] = usePersistentState('oviverse_study_sessions', []);
  const [studySubject, setStudySubject] = useState('Financial Management (BBA)');
  const [studyTopic, setStudyTopic] = useState('Capital Budgeting Problems');
  const [pomodoroMins, setPomodoroMins] = useState(25);
  const [secondsLeft, setSecondsLeft] = useState(25 * 60);
  const [isTimerRunning, setIsTimerRunning] = useState(false);
  const [sessionStartTime, setSessionStartTime] = useState(null);

  useEffect(() => {
    if (!isTimerRunning) return;
    const id = setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          setIsTimerRunning(false);
          playLoudAlarmTone('gentle');
          const durationMins = pomodoroMins;
          setStudySessions((s) => [
            {
              id: 'st_' + Date.now(),
              date: todayStr,
              subject: studySubject,
              topic: studyTopic,
              startTime: sessionStartTime || getISTTimeHHMM(),
              endTime: getISTTimeHHMM(),
              minutes: durationMins
            },
            ...s
          ]);
          return pomodoroMins * 60;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(id);
  }, [isTimerRunning, pomodoroMins, studySubject, studyTopic, sessionStartTime, todayStr]);

  // 10. 3-HOUR WATER REMINDERS (8 AM - 11 PM) & FOOD DIARY
  const [waterSchedule, setWaterSchedule] = usePersistentState('oviverse_water_sched', {
    enabled: true,
    times: ['08:00', '11:00', '14:00', '17:00', '20:00', '23:00']
  });
  const [waterLogs, setWaterLogs] = usePersistentState('oviverse_water', {});
  const todayWater = waterLogs[todayStr] || 0;

  const [foodDiary, setFoodDiary] = usePersistentState('oviverse_food_diary', [
    { id: 'fd1', date: todayStr, meal: 'Breakfast', food: '2 Dosas + Sambar + Pomegranate + Milk', quantity: '1 plate + 1 glass', time: '08:15', description: 'Morning fuel before college' }
  ]);
  const [foodDateView, setFoodDateView] = useState(todayStr);
  const [foodForm, setFoodForm] = useState({
    id: null, date: todayStr, meal: 'Breakfast', food: '', quantity: '', time: '08:30', description: ''
  });

  // 11. UPSC PREPARATION TRACKER
  const [upscTopics, setUpscTopics] = usePersistentState('oviverse_upsc_v2', [
    { id: 'u1', subject: 'Indian Polity', chapter: 'Laxmikanth Part I–III', topic: 'Fundamental Rights, DPSP & Parliament', status: 'Completed', revised: true, notes: 'Short notes ready' },
    { id: 'u2', subject: 'Modern History', chapter: 'Spectrum 1857–1947', topic: 'National Movement & Gandhian Era', status: 'In Progress', revised: false, notes: 'Revise timelines' },
    { id: 'u3', subject: 'Indian Economy', chapter: 'Macroeconomics NCERT + Budget', topic: 'Monetary Policy & Banking', status: 'Pending', revised: false, notes: '' },
    { id: 'u4', subject: 'CSAT Paper II', chapter: 'Comprehension & Quant', topic: 'Number System & Logical Reasoning', status: 'In Progress', revised: false, notes: '' }
  ]);
  const [upscMocks, setUpscMocks] = usePersistentState('oviverse_upsc_mocks', [
    { id: 'mk1', title: 'GS Prelims Mock Test 1', date: '2026-11-24', score: '96 / 200', notes: 'Accuracy improved in Polity' }
  ]);
  const [newspaperLogs, setNewspaperLogs] = usePersistentState('oviverse_newspaper', {});
  const [upscForm, setUpscForm] = useState({ id: null, subject: '', chapter: '', topic: '', status: 'Pending', revised: false, notes: '' });
  const [mockForm, setMockForm] = useState({ id: null, title: '', date: todayStr, score: '', notes: '' });

  // 12. INTERNSHIP TRACKER (TOGGLEABLE ACTIVE/INACTIVE)
  const [internship, setInternship] = usePersistentState('oviverse_internship', {
    active: true,
    company: 'George Oaks Company / Summer Corporate Internship',
    department: 'Business Administration & Operations',
    position: 'BBA Intern',
    startDate: '2026-06-01',
    endDate: '2027-05-30',
    workingDays: 'Mon – Fri (Flexible)',
    workingHours: '10:00 AM – 4:00 PM',
    tasksAssigned: 'Market analysis report & client coordination',
    tasksCompleted: 'Completed competitor pricing sheet',
    notes: 'Keep daily work log updated for resume bullets'
  });
  const [internshipLogs, setInternshipLogs] = usePersistentState('oviverse_internship_logs', [
    { id: 'il1', date: todayStr, attended: true, learning: 'Learned structured Excel reporting and stakeholder follow-ups.' }
  ]);
  const [newInternLearning, setNewInternLearning] = useState('');

  // 13. QUICK NOTES, WELLNESS (2x/WEEK EXERCISE), 2027 VISION BOARD, SOMEDAY & JOURNEY TIMELINE
  const [notes, setNotes] = usePersistentState('oviverse_notes', [
    { id: 'n1', title: 'BBA Exam Formula Sheet', category: 'College', content: 'NPV = PV of Inflows - Initial Outlay', pinned: true, date: todayStr }
  ]);
  const [noteForm, setNoteForm] = useState({ id: null, title: '', category: 'Personal', content: '', pinned: false });

  const [exerciseLogs, setExerciseLogs] = usePersistentState('oviverse_exercise', [
    { id: 'ex_w1', date: todayStr, activity: 'Brisk Walk & Stretching', duration: '30 mins', completed: true, notes: 'Felt energized' }
  ]);
  const [selfCareItems, setSelfCareItems] = usePersistentState('oviverse_selfcare', [
    { id: 'sc1', title: 'Sunscreen & Skincare Routine', done: true },
    { id: 'sc2', title: '8 Hours Sleep & No Late Screen', done: false }
  ]);

  const [visionGoals, setVisionGoals] = usePersistentState('oviverse_vision_2027', [
    { id: 'vg1', title: 'Score First Class Distinction in BBA Semesters', category: 'Education', targetDate: '2027-05-15', quote: 'Consistency beats intensity.', completed: false },
    { id: 'vg2', title: 'Complete 100% UPSC Prelims Foundation Syllabus', category: 'UPSC', targetDate: '2027-12-31', quote: 'One NCERT chapter at a time.', completed: false }
  ]);
  const [visionForm, setVisionForm] = useState({ id: null, title: '', category: 'Education', targetDate: '2027-12-31', quote: '' });

  const [somedayItems, setSomedayItems] = usePersistentState('oviverse_someday', [
    { id: 'sd1', title: 'Solo Sunrise Trip to Munnar & Kodaikanal', category: 'Places I want to visit', notes: 'After semester exams' },
    { id: 'sd2', title: 'Read Atomic Habits & Wings of Fire', category: 'Books I want to read', notes: '' }
  ]);
  const [somedayForm, setSomedayForm] = useState({ id: null, title: '', category: 'Places I want to visit', notes: '' });

  const [timelineMilestones, setTimelineMilestones] = usePersistentState('oviverse_timeline', [
    { id: 'tm1', date: '2026-06-30', category: 'Internships', title: 'Completed Internship at George Oaks Company', description: 'Gained hands-on corporate exposure in operations & administration.' },
    { id: 'tm2', date: '2026-11-20', category: 'Competitions', title: "Women's Entrepreneurship Day Quiz at Stella Maris", description: 'Represented BBA department in entrepreneurship quiz.' }
  ]);
  const [timelineForm, setTimelineForm] = useState({ id: null, date: todayStr, category: 'Academic achievements', title: '', description: '' });

  // Menstrual Cycle Log (Discreet Tile from Home)
  const [cycleLogs, setCycleLogs] = usePersistentState('oviverse_cycle_logs', [
    { id: 'cy1', startDate: '2025-08-15', note: 'August 2025 baseline' }
  ]);
  const [cycleDateInput, setCycleDateInput] = useState(todayStr);
  const [cycleNoteInput, setCycleNoteInput] = useState('');

  // 14. PRIVATE BOOK JOURNAL (SALTED SHA-256 PIN LOCK + RULED PAPER + COVERS)
  const [journalEntries, setJournalEntries] = usePersistentState('oviverse_journal_v2', [
    {
      id: 'j1',
      date: todayStr,
      title: 'My New Digital World',
      content: 'Grateful for having my Stella Maris timetable, UPSC tracker, finances, and private diary all in one calm pastel space.',
      mood: '😊 Happy'
    }
  ]);
  const [journalUnlocked, setJournalUnlocked] = useState(false);
  const [pinAttempt, setPinAttempt] = useState('');
  const [pinSetupInput, setPinSetupInput] = useState('');
  const [pinError, setPinError] = useState('');
  const [bookCover, setBookCover] = usePersistentState('oviverse_book_cover', 'rose'); // 'rose' | 'lavender' | 'emerald'
  const [paperStyle, setPaperStyle] = usePersistentState('oviverse_paper_style', 'lined'); // 'lined' | 'dotted' | 'plain'
  const [journalSearch, setJournalSearch] = useState('');
  const [journalForm, setJournalForm] = useState({ id: null, date: todayStr, title: '', content: '', mood: '😊 Happy' });

  // 15. ALARMS, NOTIFICATION CENTRE, UNIVERSAL SEARCH, QUICK ADD & ASK MY AI
  const [alarms, setAlarms] = usePersistentState('oviverse_alarms', [
    { id: 'al1', title: '9:00 AM Stella Maris Day Order Briefing', date: todayStr, time: '09:00', repeat: 'Daily', active: true }
  ]);
  const [alarmForm, setAlarmForm] = useState({ id: null, title: '', date: todayStr, time: '09:00', repeat: 'Once' });
  const [ringingAlarm, setRingingAlarm] = useState(null);
  const [lastTriggeredKey, setLastTriggeredKey] = useState('');
  const ringLoopRef = useRef(null);

  const [notificationsInbox, setNotificationsInbox] = usePersistentState('oviverse_notif_inbox', [
    {
      id: 'nt1',
      category: 'College',
      title: `Good morning! Today is ${todayCollegeInfo.dayOrder}.`,
      body: `Subjects: ${todaysClasses.map((c) => c.subject).join(', ') || 'Check timetable'}. Carry: ${todaysClasses.map((c) => c.materials).join(', ') || 'Notebooks'}.`,
      time: '09:00 AM',
      read: false
    }
  ]);

  const [showNotifDrawer, setShowNotifDrawer] = useState(false);
  const [showSearchModal, setShowSearchModal] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [recentSearches, setRecentSearches] = usePersistentState('oviverse_recent_searches', []);

  const [showQuickAdd, setShowQuickAdd] = useState(false);
  const [quickAddType, setQuickAddType] = useState('task');
  const [quickAddTitle, setQuickAddTitle] = useState('');
  const [quickAddExtra, setQuickAddExtra] = useState('');

  const [showAiChat, setShowAiChat] = useState(false);
  const [aiPermissions, setAiPermissions] = usePersistentState('oviverse_ai_perms', {
    allowFinance: false,
    allowJournal: false
  });
  const [aiMessages, setAiMessages] = usePersistentState('oviverse_ai_history', [
    {
      id: 'm_init',
      role: 'assistant',
      text: `Hi ${profile.name}! I'm Ask My AI. Ask me about today's Day Order, books to pack, UPSC progress, study hours, or study strategies!`
    }
  ]);
  const [aiInput, setAiInput] = useState('');

  // --- SCHEDULER: 9:00 AM COLLEGE BRIEFING, 3-HR WATER & ALARMS (ASIA/KOLKATA) ---
  useEffect(() => {
    const interval = setInterval(() => {
      const hhmm = getISTTimeHHMM();
      const key = `${todayStr}_${hhmm}`;
      if (key === lastTriggeredKey) return;

      // 1. 9:00 AM Daily College Day-Order Notification
      if (hhmm === (profile.morningBriefingTime || '09:00')) {
        setLastTriggeredKey(key);
        const subjText = todaysClasses.map((c) => `${c.subject} (${c.period})`).join(', ') || 'No regular periods';
        const booksText = todaysClasses.map((c) => c.materials).join(', ') || 'Standard notebook';
        const dueText = components.filter((c) => c.status !== 'Completed' && getDaysLeft(c.submissionDate) <= 3).map((c) => c.title).join(', ') || 'None due soon';
        const title = `Good morning! Today is ${todayCollegeInfo.dayOrder}.`;
        const body = `Subjects: ${subjText} | Carry: ${booksText} | Due Soon: ${dueText}`;
        pushNotification('College 9 AM', title, body);
        return;
      }

      // 2. 3-Hour Water Reminders (8 AM - 11 PM, never midnight-8 AM)
      if (waterSchedule.enabled && waterSchedule.times.includes(hhmm)) {
        setLastTriggeredKey(key);
        pushNotification('Water Reminder', 'Hydration Check 💧', `Time for a glass of water, ${profile.name}! Logged: ${todayWater}/${profile.waterGoal} ml.`);
        return;
      }

      // 3. Custom Alarms
      const dueAlarm = alarms.find((a) => a.active && a.time === hhmm && (a.repeat === 'Daily' || a.date === todayStr));
      if (dueAlarm) {
        setLastTriggeredKey(key);
        setRingingAlarm(dueAlarm);
        playLoudAlarmTone('siren');
        if (navigator.vibrate) navigator.vibrate([500, 200, 500, 200, 700]);
        if (ringLoopRef.current) clearInterval(ringLoopRef.current);
        ringLoopRef.current = setInterval(() => playLoudAlarmTone('siren'), 2500);
        pushNotification('Alarm', dueAlarm.title, `Scheduled for ${dueAlarm.time}`);
      }
    }, 5000);
    return () => clearInterval(interval);
  }, [todayStr, lastTriggeredKey, profile, todaysClasses, components, waterSchedule, todayWater, alarms, todayCollegeInfo]);

  const pushNotification = async (category, title, body) => {
    setNotificationsInbox((prev) => [{ id: 'nt_' + Date.now(), category, title, body, time: getISTTimeHHMM(), read: false }, ...prev]);
    try {
      if ('Notification' in window) {
        if (Notification.permission === 'default') await Notification.requestPermission();
        if (Notification.permission === 'granted') {
          if ('serviceWorker' in navigator) {
            const reg = await navigator.serviceWorker.ready;
            if (reg?.showNotification) {
              reg.showNotification(title, { body, vibrate: [300, 150, 300] });
              return;
            }
          }
          new Notification(title, { body });
        }
      }
    } catch (e) {
      console.warn('Notification permission pending:', e);
    }
  };

  const stopRinging = () => {
    if (ringLoopRef.current) clearInterval(ringLoopRef.current);
    setRingingAlarm(null);
  };

  // --- DERIVED STATS (100% CALCULATED FROM REAL ENTRIES) ---
  const todayStudyMins = studySessions.filter((s) => s.date === todayStr).reduce((sum, s) => sum + Number(s.minutes || 0), 0);
  const completedTodoCount = dailyTodos.filter((t) => t.done).length;
  const todoPercent = dailyTodos.length > 0 ? Math.round((completedTodoCount / dailyTodos.length) * 100) : 0;

  const upscCompletedCount = upscTopics.filter((u) => u.status === 'Completed').length;
  const upscPercent = upscTopics.length > 0 ? Math.round((upscCompletedCount / upscTopics.length) * 100) : 0;

  const totalAvailableMoney = Number(bankBalance || 0) + Number(cashBalance || 0);
  const unreadNotifsCount = notificationsInbox.filter((n) => !n.read).length;

  // Companion Dynamic Expression & Message
  const companionState = useMemo(() => {
    if (todayStudyMins >= 60 || completedTodoCount >= 2) {
      return { expr: '🤩 Proud & Sparkling', msg: `Amazing focus today, ${profile.name}! You've logged ${todayStudyMins} mins of study & ${todoPercent}% of your tasks!` };
    }
    if (todayMoodObj.mood.includes('Tired') || todayMoodObj.mood.includes('Sad') || todayMoodObj.mood.includes('Anxious')) {
      return { expr: '🤗 Cozy & Gentle', msg: `Take a deep breath, ${profile.name}. One small sip of water and one tiny step is more than enough right now.` };
    }
    return { expr: '😊 Cheerful & Ready', msg: `Today is ${todayCollegeInfo.dayOrder}! Let's pack your bag and take today gently one step at a time.` };
  }, [todayStudyMins, completedTodoCount, todoPercent, todayMoodObj, profile.name, todayCollegeInfo.dayOrder]);

  // --- UNIVERSAL SEARCH ACROSS ALL MODULES ---
  const searchResults = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return [];
    const results = [];

    Object.entries(dayOrderSchedule).forEach(([doName, list]) => {
      list.forEach((p) => {
        if (`${doName} ${p.subject} ${p.materials}`.toLowerCase().includes(q)) {
          results.push({ cat: 'Timetable', title: `${doName} • ${p.subject}`, sub: `Carry: ${p.materials}`, nav: () => { setMainTab('CALENDAR'); setSubView('college'); } });
        }
      });
    });

    components.forEach((c) => {
      if (`${c.title} ${c.subject} ${c.chapter}`.toLowerCase().includes(q)) {
        results.push({ cat: 'Component', title: c.title, sub: `${c.subject} • Due ${c.submissionDate}`, nav: () => { setMainTab('TASKS'); setSubView('components'); } });
      }
    });

    upscTopics.forEach((u) => {
      if (`${u.subject} ${u.chapter} ${u.topic}`.toLowerCase().includes(q)) {
        results.push({ cat: 'UPSC', title: `${u.subject}: ${u.topic}`, sub: u.status, nav: () => { setMainTab('TRACKER'); setSubView('upsc'); } });
      }
    });

    notes.forEach((n) => {
      if (`${n.title} ${n.content}`.toLowerCase().includes(q)) {
        results.push({ cat: 'Note', title: n.title, sub: n.category, nav: () => { setMainTab('TASKS'); setSubView('notes'); } });
      }
    });

    transactions.forEach((t) => {
      if (`${t.category} ${t.description}`.toLowerCase().includes(q)) {
        results.push({ cat: 'Finance', title: `${t.category} (₹${t.amount})`, sub: t.description, nav: () => { setMainTab('TRACKER'); setSubView('finance'); } });
      }
    });

    // Respect Journal PIN Lock in Universal Search
    if (!profile.pinHash || journalUnlocked) {
      journalEntries.forEach((j) => {
        if (`${j.title} ${j.content}`.toLowerCase().includes(q)) {
          results.push({ cat: 'Journal', title: j.title, sub: j.date, nav: () => { setMainTab('PROFILE'); setSubView('journal'); } });
        }
      });
    }

    return results;
  }, [searchQuery, dayOrderSchedule, components, upscTopics, notes, transactions, journalEntries, profile.pinHash, journalUnlocked]);

  // --- ASK MY AI HANDLER ---
  const handleAskAi = (e) => {
    e.preventDefault();
    const prompt = aiInput.trim();
    if (!prompt) return;
    setAiMessages((prev) => [...prev, { id: 'u_' + Date.now(), role: 'user', text: prompt }]);
    setAiInput('');

    const low = prompt.toLowerCase();
    let answer = '';

    if (low.includes('day order') || low.includes('timetable') || low.includes('book') || low.includes('carry') || low.includes('class')) {
      const list = todaysClasses.map((c) => `• ${c.period} (${c.timing}): ${c.subject} — Carry: ${c.materials}`).join('\n');
      answer = `Today (${todayStr}) is **${todayCollegeInfo.dayOrder}**.\n${list || 'No regular periods scheduled today!'}\n\nTomorrow (${tomorrowStr}) is **${tomorrowCollegeInfo.dayOrder}**.`;
    } else if (low.includes('component') || low.includes('assignment') || low.includes('deadline')) {
      const active = components.filter((c) => c.status !== 'Completed');
      answer = active.length
        ? `You have ${active.length} active components:\n` + active.map((c) => `• ${c.title} (${c.subject}) — Due ${c.submissionDate} (${getDaysLeft(c.submissionDate)}d left)`).join('\n')
        : 'All your components are marked Completed!';
    } else if (low.includes('upsc') || low.includes('syllabus')) {
      const pending = upscTopics.filter((u) => u.status !== 'Completed');
      answer = `UPSC Progress: **${upscPercent}%** (${upscCompletedCount}/${upscTopics.length} topics completed).\nNext pending topics: ${pending.slice(0, 3).map((p) => `${p.subject} (${p.topic})`).join(', ') || 'All done!'}`;
    } else if (low.includes('money') || low.includes('balance') || low.includes('expense')) {
      answer = aiPermissions.allowFinance
        ? `Available Total: **₹${totalAvailableMoney}** (Bank: ₹${bankBalance} + Cash in Hand: ₹${cashBalance}).`
        : 'Finance access is currently locked for Ask My AI. Enable "Allow Finance Access" at the top of this chat window if you want me to read your balances.';
    } else if (low.includes('journal') || low.includes('diary')) {
      answer = aiPermissions.allowJournal
        ? `You have ${journalEntries.length} private journal entries saved.`
        : 'Private Journal access is locked for Ask My AI to protect your privacy.';
    } else if (low.includes('plan') || low.includes('suggest') || low.includes('today')) {
      answer = `Here is a balanced plan based on your "${todayMoodObj.mood}" mood:\n1. Pack for ${todayCollegeInfo.dayOrder}: ${todaysClasses.map((c) => c.materials).join(', ') || 'Standard books'}.\n2. Complete 1 top task: "${dailyTodos.find((t) => !t.done)?.title || 'Review notes'}".\n3. Run one ${pomodoroMins}-min Focus Session on ${upscTopics.find((u) => u.status !== 'Completed')?.subject || 'UPSC'}.`;
    } else {
      answer = `I checked your OviVerse records for ${todayStr}:\n• College: ${todayCollegeInfo.dayOrder}\n• Tasks: ${todoPercent}% done\n• UPSC Syllabus: ${upscPercent}% covered\n• Water: ${todayWater}/${profile.waterGoal} ml\n• Study Today: ${todayStudyMins} mins\nAsk me anything specific about your schedule, UPSC, or study strategies!`;
    }

    setTimeout(() => {
      setAiMessages((prev) => [...prev, { id: 'a_' + Date.now(), role: 'assistant', text: answer }]);
    }, 200);
  };

  // --- MONTHLY CHECKLIST HELPERS ---
  const daysInMonth = new Date(matrixYear, matrixMonth + 1, 0).getDate();
  const matrixMonthKey = `${matrixYear}-${String(matrixMonth + 1).padStart(2, '0')}`;
  const isPastCalendarDay = (dayNum) => {
    const cellDateStr = `${matrixYear}-${String(matrixMonth + 1).padStart(2, '0')}-${String(dayNum).padStart(2, '0')}`;
    return cellDateStr < todayStr;
  };

  // --- FINANCE SUBMIT (PREVENTS DOUBLE-COUNTING TRANSFERS) ---
  const handleSaveFinanceTx = (e) => {
    e.preventDefault();
    const amt = Number(txForm.amount);
    if (!amt || amt <= 0) return;

    if (txForm.id) {
      setTransactions((prev) => prev.map((t) => (t.id === txForm.id ? { ...txForm, amount: amt } : t)));
    } else {
      if (txForm.kind === 'income') {
        if (txForm.account === 'bank') setBankBalance((b) => Number(b) + amt);
        else setCashBalance((c) => Number(c) + amt);
      } else if (txForm.kind === 'expense') {
        if (txForm.account === 'bank') setBankBalance((b) => Math.max(0, Number(b) - amt));
        else setCashBalance((c) => Math.max(0, Number(c) - amt));
      } else if (txForm.kind === 'transfer') {
        // Internal transfer: moves between Bank and Cash without inflating Income or Expense totals
        if (txForm.account === 'bank' && txForm.toAccount === 'cash') {
          setBankBalance((b) => Math.max(0, Number(b) - amt));
          setCashBalance((c) => Number(c) + amt);
        } else if (txForm.account === 'cash' && txForm.toAccount === 'bank') {
          setCashBalance((c) => Math.max(0, Number(c) - amt));
          setBankBalance((b) => Number(b) + amt);
        }
      }
      setTransactions((prev) => [{ ...txForm, id: 'tx_' + Date.now(), amount: amt }, ...prev]);
    }
    setTxForm({ id: null, kind: 'expense', account: 'cash', toAccount: 'bank', category: 'Food', amount: '', description: '', date: todayStr });
  };

  const fontClass = fontStyle === 'serif' ? 'font-serif' : fontStyle === 'mono' ? 'font-mono' : 'font-sans';
  const bgPage = darkMode ? 'bg-slate-950 text-slate-100' : `${theme.bgLight} text-slate-900`;
  const cardBg = darkMode ? 'bg-slate-900 border-slate-800' : 'bg-white border-purple-100/80 shadow-sm';

  const getGreeting = () => {
    const h = Number(getISTTimeHHMM().split(':')[0]);
    if (h < 12) return 'Good morning';
    if (h < 17) return 'Good afternoon';
    return 'Good evening';
  };

  return (
    <div className={`min-h-screen pb-24 transition-colors duration-200 ${bgPage} ${fontClass}`}>
      {/* FULL-SCREEN ALARM OVERLAY */}
      {ringingAlarm && (
        <div className="fixed inset-0 z-50 flex flex-col items-center justify-between bg-gradient-to-br from-rose-500 via-purple-700 to-indigo-900 p-8 text-white">
          <div className="mt-12 text-center">
            <div className="mx-auto mb-6 flex h-24 w-24 items-center justify-center rounded-full bg-white/20 animate-bounce">
              <Bell className="h-12 w-12 text-amber-200" />
            </div>
            <p className="text-xs font-extrabold uppercase tracking-widest text-pink-200">OviVerse Reminder</p>
            <h1 className="mt-2 text-6xl font-extrabold">{ringingAlarm.time}</h1>
            <p className="mt-4 text-xl font-bold">{ringingAlarm.title}</p>
          </div>
          <div className="w-full max-w-sm space-y-3 mb-8">
            <button
              onClick={() => {
                const future = new Date(Date.now() + 5 * 60000);
                const sTime = `${String(future.getHours()).padStart(2, '0')}:${String(future.getMinutes()).padStart(2, '0')}`;
                setAlarms((p) => [...p, { id: 'al_' + Date.now(), title: `Snoozed: ${ringingAlarm.title}`, date: todayStr, time: sTime, repeat: 'Once', active: true }]);
                stopRinging();
              }}
              className="w-full rounded-2xl bg-amber-300 py-4 text-base font-extrabold text-slate-950"
            >
              Snooze (5 mins)
            </button>
            <button onClick={stopRinging} className="w-full rounded-2xl bg-white py-4 text-base font-extrabold text-rose-700">
              Dismiss
            </button>
          </div>
        </div>
      )}

      {/* TOP BAR: BRAND, SEARCH, NOTIFICATIONS, AI & THEME */}
      <header className={`sticky top-0 z-30 border-b px-4 py-3 backdrop-blur-md ${darkMode ? 'bg-slate-900/90 border-slate-800' : 'bg-white/90 border-purple-100'}`}>
        <div className="mx-auto flex max-w-2xl items-center justify-between">
          <button onClick={() => { setMainTab('PROFILE'); setSubView('settings'); }} className="flex items-center gap-2.5 text-left">
            <div className={`flex h-10 w-10 items-center justify-center rounded-2xl bg-gradient-to-tr ${theme.heroGrad} font-extrabold text-white shadow-sm`}>
              Ovi
            </div>
            <div>
              <span className="font-extrabold text-base tracking-tight">OviVerse</span>
              <p className="text-[10px] font-semibold text-purple-500">Personal Life Companion</p>
            </div>
          </button>

          <div className="flex items-center gap-1.5">
            <button onClick={() => setShowSearchModal(true)} className={`rounded-full p-2 ${darkMode ? 'bg-slate-800' : 'bg-purple-50 text-purple-700'}`} title="Universal Search">
              <Search className="h-4 w-4" />
            </button>
            <button onClick={() => setShowNotifDrawer(true)} className={`relative rounded-full p-2 ${darkMode ? 'bg-slate-800' : 'bg-pink-50 text-pink-700'}`} title="Notification Centre">
              <Bell className="h-4 w-4" />
              {unreadNotifsCount > 0 && (
                <span className="absolute -top-0.5 -right-0.5 flex h-4 w-4 items-center justify-center rounded-full bg-rose-500 text-[9px] font-extrabold text-white">
                  {unreadNotifsCount}
                </span>
              )}
            </button>
            <button onClick={() => setShowAiChat(true)} className={`flex items-center gap-1 rounded-full px-3 py-1.5 text-xs font-extrabold ${theme.accentBtn} shadow-sm`}>
              <Sparkles className="h-3.5 w-3.5" /> Ask My AI
            </button>
            <button onClick={() => setDarkMode(!darkMode)} className={`rounded-full p-2 ${darkMode ? 'bg-slate-800 text-amber-300' : 'bg-slate-100 text-slate-700'}`}>
              {darkMode ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
            </button>
          </div>
        </div>
      </header>

      {/* MAIN VIEWPORT */}
      <main className="mx-auto max-w-2xl space-y-4 p-4">
        {/* =========================================================
            TAB 1: HOME – PERSONAL DASHBOARD & VIRTUAL COMPANION
           ========================================================= */}
        {mainTab === 'HOME' && (
          <>
            {/* Top Greeting, Date & Expressive Mood Section */}
            <div className={`rounded-3xl bg-gradient-to-br ${theme.heroGrad} p-5 text-white shadow-lg`}>
              <div className="flex items-center justify-between text-xs text-white/90">
                <span>
                  {new Date().toLocaleDateString('en-IN', { timeZone: 'Asia/Kolkata', weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })}
                </span>
                <button onClick={() => setShowWidgetEditor(true)} className="rounded-full bg-white/20 px-2.5 py-1 text-[10px] font-extrabold backdrop-blur-xs">
                  ⚙️ Customize Home
                </button>
              </div>
              <h1 className="mt-1 text-2xl font-extrabold">
                {getGreeting()}, {profile.name}! 🌸
              </h1>

              {/* Mood & Energy Selector */}
              <div className="mt-3 rounded-2xl bg-white/15 p-3 backdrop-blur-xs">
                <div className="flex items-center justify-between text-[11px] font-bold">
                  <span>Current Mood & Energy ({todayMoodObj.energy}/5):</span>
                  <span className="rounded-full bg-white/25 px-2 py-0.5">{todayMoodObj.mood}</span>
                </div>
                <div className="mt-2 flex gap-1.5 overflow-x-auto pb-1">
                  {moodOptions.map((m, i) => {
                    const label = `${m.emoji} ${m.label}`;
                    const active = todayMoodObj.mood === label;
                    return (
                      <button
                        key={i}
                        onClick={() => setMoodLogs((p) => ({ ...p, [todayStr]: { ...todayMoodObj, mood: label } }))}
                        className={`flex shrink-0 flex-col items-center rounded-xl px-2.5 py-1.5 text-xs transition ${
                          active ? 'bg-white text-purple-900 font-extrabold shadow-xs' : 'bg-white/10 text-white'
                        }`}
                      >
                        <span className="text-base">{m.emoji}</span>
                        <span className="text-[9px] mt-0.5">{m.label}</span>
                      </button>
                    );
                  })}
                </div>
                <div className="mt-2 flex items-center gap-2 text-[10px]">
                  <span>Energy:</span>
                  {[1, 2, 3, 4, 5].map((lvl) => (
                    <button
                      key={lvl}
                      onClick={() => setMoodLogs((p) => ({ ...p, [todayStr]: { ...todayMoodObj, energy: lvl } }))}
                      className={`h-5 w-6 rounded-md font-extrabold ${todayMoodObj.energy >= lvl ? 'bg-amber-300 text-slate-950' : 'bg-white/20 text-white'}`}
                    >
                      {lvl}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* INTERACTIVE VIRTUAL COMPANION CARD */}
            <div className={`rounded-3xl border p-4 ${cardBg}`}>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="flex h-16 w-16 flex-col items-center justify-center rounded-2xl bg-gradient-to-br from-pink-100 via-purple-100 to-sky-100 text-3xl shadow-inner border border-pink-200">
                    {companion.character.split(' ')[0]}
                    <span className="text-[9px] font-extrabold text-purple-800 mt-0.5">{companion.accessory.split(' ')[0]} {companion.hair.split(' ')[0]}</span>
                  </div>
                  <div>
                    <div className="flex items-center gap-1.5">
                      <h2 className="text-sm font-extrabold text-purple-700 dark:text-purple-300">{companion.name}</h2>
                      <span className="rounded-full bg-pink-100 px-2 py-0.5 text-[10px] font-bold text-pink-800">{companionState.expr}</span>
                    </div>
                    <p className="text-[11px] text-slate-500">{companion.room} • {companion.outfit}</p>
                    <p className="mt-1 text-xs font-medium leading-snug">{companionState.msg}</p>
                  </div>
                </div>
                <button onClick={() => setShowCompanionModal(true)} className="rounded-xl bg-purple-100 px-2.5 py-1.5 text-[11px] font-extrabold text-purple-800">
                  Dress Up
                </button>
              </div>
            </div>

            {/* QUICK ACTION COMPARTMENT CHIPS */}
            <div className="grid grid-cols-4 gap-2 text-center text-[11px] font-extrabold">
              <button onClick={() => { setMainTab('TRACKER'); setSubView('study'); }} className="rounded-2xl border border-indigo-200 bg-indigo-50/80 p-2.5 text-indigo-900">
                ⏱️ Focus Mode
              </button>
              <button onClick={() => { setMainTab('TRACKER'); setSubView('food'); }} className="rounded-2xl border border-amber-200 bg-amber-50/80 p-2.5 text-amber-900">
                🍱 Food Diary
              </button>
              <button onClick={() => { setMainTab('PROFILE'); setSubView('journal'); }} className="rounded-2xl border border-rose-200 bg-rose-50/80 p-2.5 text-rose-900">
                📖 Book Diary
              </button>
              <button onClick={() => { setMainTab('PROFILE'); setSubView('vision'); }} className="rounded-2xl border border-sky-200 bg-sky-50/80 p-2.5 text-sky-900">
                ✨ 2027 Vision
              </button>
            </div>

            {/* CUSTOMIZABLE 10 HOME WIDGETS */}
            <div className="space-y-3">
              {widgets.filter((w) => w.visible).map((w) => {
                if (w.id === 'timetable') {
                  return (
                    <div key={w.id} onClick={() => { setMainTab('CALENDAR'); setSubView('college'); }} className={`cursor-pointer rounded-2xl border p-4 ${cardBg}`}>
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-extrabold text-purple-600">🎓 Today: {todayCollegeInfo.dayOrder}</span>
                        <span className="text-[11px] font-bold text-slate-400">Tomorrow: {tomorrowCollegeInfo.dayOrder}</span>
                      </div>
                      <p className="mt-1 text-xs font-semibold">
                        {todaysClasses.length > 0 ? todaysClasses.map((c) => `${c.subject} (${c.period})`).join(' • ') : todayCollegeInfo.event || 'No classes today'}
                      </p>
                      {todaysClasses.length > 0 && (
                        <p className="mt-1 text-[11px] text-purple-700 dark:text-purple-300">
                          🎒 Carry: {todaysClasses.map((c) => c.materials).join(', ')}
                        </p>
                      )}
                    </div>
                  );
                }
                if (w.id === 'reminders') {
                  return (
                    <div key={w.id} onClick={() => { setMainTab('TASKS'); setSubView('alarms'); }} className={`cursor-pointer rounded-2xl border p-4 ${cardBg}`}>
                      <span className="text-xs font-extrabold text-rose-600">⏰ Today’s Reminders & Alarms</span>
                      <p className="mt-1 text-xs">{alarms.filter((a) => a.active).slice(0, 2).map((a) => `${a.time} — ${a.title}`).join(' | ') || 'No active alarms'}</p>
                    </div>
                  );
                }
                if (w.id === 'upsc') {
                  return (
                    <div key={w.id} onClick={() => { setMainTab('TRACKER'); setSubView('upsc'); }} className={`cursor-pointer rounded-2xl border p-4 ${cardBg}`}>
                      <div className="flex items-center justify-between text-xs font-extrabold text-sky-600">
                        <span>🏛️ UPSC Preparation Progress</span>
                        <span>{upscPercent}% ({upscCompletedCount}/{upscTopics.length})</span>
                      </div>
                      <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-sky-100">
                        <div className="h-full bg-sky-500" style={{ width: `${upscPercent}%` }} />
                      </div>
                    </div>
                  );
                }
                if (w.id === 'todos') {
                  return (
                    <div key={w.id} onClick={() => { setMainTab('TASKS'); setSubView('todos'); }} className={`cursor-pointer rounded-2xl border p-4 ${cardBg}`}>
                      <div className="flex items-center justify-between text-xs font-extrabold text-emerald-600">
                        <span>✅ Today’s To-Do Completion</span>
                        <span>{todoPercent}% ({completedTodoCount}/{dailyTodos.length})</span>
                      </div>
                      <p className="mt-1 text-xs text-slate-500 truncate">{dailyTodos.find((t) => !t.done)?.title || 'All tasks completed!'}</p>
                    </div>
                  );
                }
                if (w.id === 'components') {
                  const activeComps = components.filter((c) => c.status !== 'Completed');
                  return (
                    <div key={w.id} onClick={() => { setMainTab('TASKS'); setSubView('components'); }} className={`cursor-pointer rounded-2xl border p-4 ${cardBg}`}>
                      <span className="text-xs font-extrabold text-pink-600">📂 Upcoming Components ({activeComps.length})</span>
                      <p className="mt-1 text-xs">{activeComps.slice(0, 2).map((c) => `${c.title} (${getDaysLeft(c.submissionDate)}d left)`).join(' • ') || 'No pending components'}</p>
                    </div>
                  );
                }
                if (w.id === 'water') {
                  return (
                    <div key={w.id} onClick={() => { setMainTab('TRACKER'); setSubView('water'); }} className={`cursor-pointer rounded-2xl border p-4 ${cardBg} flex items-center justify-between`}>
                      <div>
                        <span className="text-xs font-extrabold text-cyan-600">💧 Water Intake (Every 3 Hrs)</span>
                        <p className="mt-0.5 text-sm font-extrabold">{todayWater} / {profile.waterGoal} ml</p>
                      </div>
                      <button
                        onClick={(e) => { e.stopPropagation(); setWaterLogs((p) => ({ ...p, [todayStr]: (p[todayStr] || 0) + 250 })); }}
                        className="rounded-xl bg-cyan-600 px-3 py-1.5 text-xs font-extrabold text-white"
                      >
                        +250ml
                      </button>
                    </div>
                  );
                }
                if (w.id === 'study') {
                  return (
                    <div key={w.id} onClick={() => { setMainTab('TRACKER'); setSubView('study'); }} className={`cursor-pointer rounded-2xl border p-4 ${cardBg} flex items-center justify-between`}>
                      <div>
                        <span className="text-xs font-extrabold text-indigo-600">⏱️ Today’s Study Hours</span>
                        <p className="mt-0.5 text-sm font-extrabold">{(todayStudyMins / 60).toFixed(1)} hrs ({todayStudyMins} mins)</p>
                      </div>
                      <span className="rounded-xl bg-indigo-100 px-3 py-1.5 text-xs font-extrabold text-indigo-800">Start Session →</span>
                    </div>
                  );
                }
                if (w.id === 'internship') {
                  return (
                    <div key={w.id} onClick={() => { setMainTab('TRACKER'); setSubView('internship'); }} className={`cursor-pointer rounded-2xl border p-4 ${cardBg}`}>
                      <div className="flex items-center justify-between text-xs font-extrabold text-teal-600">
                        <span>💼 Internship Status</span>
                        <span className={`rounded-full px-2 py-0.5 text-[10px] ${internship.active ? 'bg-emerald-100 text-emerald-800' : 'bg-slate-200 text-slate-600'}`}>
                          {internship.active ? 'Active' : 'Inactive'}
                        </span>
                      </div>
                      <p className="mt-1 text-xs font-semibold">{internship.company} — {internship.position}</p>
                    </div>
                  );
                }
                if (w.id === 'birthdays') {
                  return (
                    <div key={w.id} onClick={() => { setMainTab('CALENDAR'); setSubView('birthdays'); }} className={`cursor-pointer rounded-2xl border p-4 ${cardBg}`}>
                      <span className="text-xs font-extrabold text-amber-600">🎂 Upcoming Birthdays & Occasions</span>
                      <p className="mt-1 text-xs">{birthdays.slice(0, 2).map((b) => `${b.name} (${b.relationship} • ${b.date})`).join(' | ') || 'No birthdays added'}</p>
                    </div>
                  );
                }
                if (w.id === 'goals') {
                  return (
                    <div key={w.id} onClick={() => { setMainTab('PROFILE'); setSubView('vision'); }} className={`cursor-pointer rounded-2xl border p-4 ${cardBg}`}>
                      <span className="text-xs font-extrabold text-purple-600">🎯 2027 Personal Goals</span>
                      <p className="mt-1 text-xs">{visionGoals.filter((g) => !g.completed).slice(0, 2).map((g) => g.title).join(' • ') || 'All 2027 goals achieved!'}</p>
                    </div>
                  );
                }
                return null;
              })}
            </div>
          </>
        )}

        {/* =========================================================
            TAB 2: CALENDAR (COLLEGE DAY-ORDER SYSTEM, EVENTS, BIRTHDAYS & GOOGLE SYNC)
           ========================================================= */}
        {mainTab === 'CALENDAR' && (
          <div className="space-y-4">
            <div className="flex gap-1.5 overflow-x-auto pb-1">
              {[
                { id: 'college', label: 'College Timetable & Day Order' },
                { id: 'events', label: 'Calendar & Google Sync' },
                { id: 'birthdays', label: 'Birthdays & Occasions' }
              ].map((t) => (
                <button
                  key={t.id}
                  onClick={() => setSubView(t.id)}
                  className={`whitespace-nowrap rounded-full px-3.5 py-2 text-xs font-extrabold ${
                    (subView === 'main' ? 'college' : subView) === t.id ? theme.accentBtn : theme.pillActive
                  }`}
                >
                  {t.label}
                </button>
              ))}
            </div>

            {/* COLLEGE DAY-ORDER & TIMETABLE */}
            {(subView === 'main' || subView === 'college') && (
              <div className="space-y-4">
                <div className={`rounded-2xl border p-4 ${cardBg}`}>
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-[11px] font-bold text-purple-500">Today ({todayStr}) • Asia/Kolkata</p>
                      <h2 className="text-lg font-extrabold text-purple-700">{todayCollegeInfo.dayOrder}</h2>
                      <p className="text-xs text-slate-500">Tomorrow ({tomorrowStr}): <b>{tomorrowCollegeInfo.dayOrder}</b></p>
                    </div>
                    <button
                      onClick={() => pushNotification('College 9 AM', `Good morning! Today is ${todayCollegeInfo.dayOrder}.`, `Subjects: ${todaysClasses.map((c) => c.subject).join(', ')}. Carry: ${todaysClasses.map((c) => c.materials).join(', ')}`)}
                      className="rounded-xl bg-amber-400 px-3 py-2 text-xs font-extrabold text-slate-950"
                    >
                      🔔 Test 9:00 AM Alert
                    </button>
                  </div>

                  {/* Exceptional Day-Order Override Without Disturbing Regular Rotation */}
                  <div className="mt-3 flex items-center justify-between rounded-xl bg-purple-50/80 dark:bg-slate-800 p-2.5 text-xs">
                    <span className="font-bold">Exceptional Override for Today:</span>
                    <select
                      value={exceptionalOverrides[todayStr] || ''}
                      onChange={(e) => {
                        const val = e.target.value;
                        setExceptionalOverrides((prev) => {
                          const copy = { ...prev };
                          if (!val) delete copy[todayStr];
                          else copy[todayStr] = val;
                          return copy;
                        });
                      }}
                      className="rounded-lg bg-white px-2 py-1 font-extrabold text-purple-900"
                    >
                      <option value="">Use Academic Calendar ({SMC_ACADEMIC_CALENDAR[todayStr]?.dayOrder || 'Regular'})</option>
                      {['Day Order 1', 'Day Order 2', 'Day Order 3', 'Day Order 4', 'Day Order 5', 'Day Order 6', 'Holiday', 'Special Class'].map((o) => (
                        <option key={o} value={o}>{o}</option>
                      ))}
                    </select>
                  </div>
                </div>

                {/* Editable Day Order 1-6 Timetable */}
                <div className={`rounded-2xl border p-4 ${cardBg}`}>
                  <div className="flex items-center justify-between">
                    <h3 className="text-sm font-extrabold text-purple-600">Edit Timetable & Required Books</h3>
                    <select value={selectedDoEdit} onChange={(e) => setSelectedDoEdit(e.target.value)} className="rounded-xl bg-purple-100 px-3 py-1 text-xs font-extrabold text-purple-900">
                      {['Day Order 1', 'Day Order 2', 'Day Order 3', 'Day Order 4', 'Day Order 5', 'Day Order 6'].map((d) => (
                        <option key={d} value={d}>{d}</option>
                      ))}
                    </select>
                  </div>

                  <div className="mt-3 space-y-2">
                    {(dayOrderSchedule[selectedDoEdit] || []).map((p) => {
                      const packKey = `${todayStr}_${p.id}`;
                      const packed = !!packedToday[packKey];
                      return (
                        <div key={p.id} className="rounded-xl border border-purple-100 bg-purple-50/40 dark:bg-slate-800/60 p-3 text-xs">
                          <div className="flex items-center justify-between">
                            <span className="font-extrabold">{p.period} ({p.timing}) • {p.subject}</span>
                            <div className="flex items-center gap-2">
                              <button onClick={() => setPackedToday((prev) => ({ ...prev, [packKey]: !packed }))} className={`rounded-full px-2 py-0.5 text-[10px] font-bold ${packed ? 'bg-emerald-600 text-white' : 'bg-amber-100 text-amber-900'}`}>
                                {packed ? 'Packed ✓' : 'Pack'}
                              </button>
                              <button onClick={() => setPeriodForm(p)} className="text-indigo-600" title="Edit"><Edit3 className="h-3.5 w-3.5" /></button>
                              <button
                                onClick={() => setDayOrderSchedule((prev) => ({ ...prev, [selectedDoEdit]: [...prev[selectedDoEdit], { ...p, id: 'p_' + Date.now() }] }))}
                                className="text-teal-600"
                                title="Duplicate"
                              >
                                <Copy className="h-3.5 w-3.5" />
                              </button>
                              <button
                                onClick={() => {
                                  if (window.confirm('Delete this period?')) {
                                    setDayOrderSchedule((prev) => ({ ...prev, [selectedDoEdit]: prev[selectedDoEdit].filter((x) => x.id !== p.id) }));
                                  }
                                }}
                                className="text-rose-500"
                              >
                                <Trash2 className="h-3.5 w-3.5" />
                              </button>
                            </div>
                          </div>
                          <p className="mt-1 text-[11px] text-slate-600 dark:text-slate-300">📚 Books/Notebooks: <b>{p.materials}</b></p>
                        </div>
                      );
                    })}
                  </div>

                  {/* Add / Edit Period Form */}
                  <form
                    onSubmit={(e) => {
                      e.preventDefault();
                      if (!periodForm.subject.trim()) return;
                      if (periodForm.id) {
                        setDayOrderSchedule((prev) => ({
                          ...prev,
                          [selectedDoEdit]: prev[selectedDoEdit].map((x) => (x.id === periodForm.id ? periodForm : x))
                        }));
                      } else {
                        setDayOrderSchedule((prev) => ({
                          ...prev,
                          [selectedDoEdit]: [...(prev[selectedDoEdit] || []), { ...periodForm, id: 'p_' + Date.now() }]
                        }));
                      }
                      setPeriodForm({ id: null, period: '', timing: '', subject: '', materials: '' });
                    }}
                    className="mt-3 space-y-2 border-t pt-3 border-slate-200 dark:border-slate-800"
                  >
                    <div className="grid grid-cols-3 gap-2">
                      <input type="text" placeholder="Period (Period 6)" value={periodForm.period} onChange={(e) => setPeriodForm({ ...periodForm, period: e.target.value })} className="rounded-xl border border-slate-200 bg-transparent px-2.5 py-2 text-xs" />
                      <input type="text" placeholder="Timing (1:30 PM)" value={periodForm.timing} onChange={(e) => setPeriodForm({ ...periodForm, timing: e.target.value })} className="rounded-xl border border-slate-200 bg-transparent px-2.5 py-2 text-xs" />
                      <input type="text" placeholder="Subject" value={periodForm.subject} onChange={(e) => setPeriodForm({ ...periodForm, subject: e.target.value })} className="rounded-xl border border-slate-200 bg-transparent px-2.5 py-2 text-xs" required />
                    </div>
                    <div className="flex gap-2">
                      <input type="text" placeholder="Books & notebooks required" value={periodForm.materials} onChange={(e) => setPeriodForm({ ...periodForm, materials: e.target.value })} className="flex-1 rounded-xl border border-slate-200 bg-transparent px-3 py-2 text-xs" />
                      <button type="submit" className={`rounded-xl px-4 py-2 text-xs font-extrabold ${theme.accentBtn}`}>
                        {periodForm.id ? 'Save' : '+ Add'}
                      </button>
                      {periodForm.id && (
                        <button type="button" onClick={() => setPeriodForm({ id: null, period: '', timing: '', subject: '', materials: '' })} className="rounded-xl bg-slate-200 px-3 py-2 text-xs font-bold text-slate-800">
                          Cancel
                        </button>
                      )}
                    </div>
                  </form>
                </div>
              </div>
            )}

            {/* GOOGLE CALENDAR & EVENTS */}
            {subView === 'events' && (
              <div className={`rounded-2xl border p-4 space-y-4 ${cardBg}`}>
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="text-sm font-extrabold text-indigo-600">Schedule & Google Calendar Sync</h3>
                    <p className="text-[11px] text-slate-500">Add events, sync with Google Calendar, or export directly.</p>
                  </div>
                  <input type="date" value={calFilterDate} onChange={(e) => setCalFilterDate(e.target.value)} className="rounded-xl border border-slate-200 bg-transparent px-2.5 py-1.5 text-xs font-bold" />
                </div>

                {/* Google Calendar OAuth / iCal Config */}
                <div className="rounded-xl bg-indigo-50/70 dark:bg-slate-800 p-3 text-xs space-y-2">
                  <p className="font-extrabold text-indigo-800 dark:text-indigo-300">Google Calendar Connection</p>
                  <input
                    type="text"
                    placeholder="Optional: Paste Google OAuth Client ID or Private .ics Feed URL"
                    value={profile.googleIcalUrl || ''}
                    onChange={(e) => setProfile((p) => ({ ...p, googleIcalUrl: e.target.value }))}
                    className="w-full rounded-lg border border-indigo-200 bg-white px-2.5 py-1.5 text-slate-900"
                  />
                </div>

                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    if (!eventForm.title.trim()) return;
                    if (eventForm.id) setEvents((p) => p.map((ev) => (ev.id === eventForm.id ? eventForm : ev)));
                    else setEvents((p) => [{ ...eventForm, id: 'ev_' + Date.now() }, ...p]);
                    setEventForm({ id: null, title: '', date: todayStr, time: '10:00', category: 'Personal', reminderDays: 1 });
                  }}
                  className="space-y-2"
                >
                  <div className="grid grid-cols-2 gap-2">
                    <input type="text" placeholder="Event Title" value={eventForm.title} onChange={(e) => setEventForm({ ...eventForm, title: e.target.value })} className="rounded-xl border border-slate-200 bg-transparent px-3 py-2 text-xs" required />
                    <select value={eventForm.category} onChange={(e) => setEventForm({ ...eventForm, category: e.target.value })} className="rounded-xl border border-slate-200 bg-transparent px-2.5 py-2 text-xs">
                      {['College Event', 'Internship Meeting', 'Examination', 'Assignment Deadline', 'Personal Event'].map((c) => (
                        <option key={c} value={c} className="text-slate-900">{c}</option>
                      ))}
                    </select>
                  </div>
                  <div className="grid grid-cols-3 gap-2">
                    <input type="date" value={eventForm.date} onChange={(e) => setEventForm({ ...eventForm, date: e.target.value })} className="rounded-xl border border-slate-200 bg-transparent px-2.5 py-2 text-xs font-bold" />
                    <input type="time" value={eventForm.time} onChange={(e) => setEventForm({ ...eventForm, time: e.target.value })} className="rounded-xl border border-slate-200 bg-transparent px-2.5 py-2 text-xs font-bold" />
                    <button type="submit" className={`rounded-xl px-3 py-2 text-xs font-extrabold ${theme.accentBtn}`}>
                      {eventForm.id ? 'Save' : '+ Add Event'}
                    </button>
                  </div>
                </form>

                <div className="space-y-2">
                  {events.map((ev) => {
                    const gcalUrl = `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${encodeURIComponent(ev.title)}&dates=${ev.date.replace(/-/g, '')}/${ev.date.replace(/-/g, '')}`;
                    return (
                      <div key={ev.id} className="flex items-center justify-between rounded-xl bg-slate-500/5 p-3 text-xs">
                        <div>
                          <span className="rounded bg-indigo-100 px-2 py-0.5 text-[10px] font-bold text-indigo-800">{ev.category}</span>
                          <p className="mt-1 font-extrabold">{ev.title}</p>
                          <p className="text-[10px] text-slate-500">{ev.date} at {ev.time}</p>
                        </div>
                        <div className="flex items-center gap-2">
                          <a href={gcalUrl} target="_blank" rel="noreferrer" className="rounded-lg bg-emerald-100 px-2 py-1 text-[10px] font-bold text-emerald-800">
                            Sync GCal ↗
                          </a>
                          <button onClick={() => setEventForm(ev)} className="text-indigo-600"><Edit3 className="h-3.5 w-3.5" /></button>
                          <button onClick={() => { if (window.confirm('Delete event?')) setEvents((p) => p.filter((x) => x.id !== ev.id)); }} className="text-rose-500"><Trash2 className="h-3.5 w-3.5" /></button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            {/* BIRTHDAYS & SPECIAL OCCASIONS */}
            {subView === 'birthdays' && (
              <div className={`rounded-2xl border p-4 space-y-3 ${cardBg}`}>
                <h3 className="text-sm font-extrabold text-pink-600">🎂 Birthdays & Special Occasions</h3>
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    if (!bdayForm.name.trim() || !bdayForm.date) return;
                    if (bdayForm.id) setBirthdays((p) => p.map((b) => (b.id === bdayForm.id ? bdayForm : b)));
                    else setBirthdays((p) => [{ ...bdayForm, id: 'b_' + Date.now() }, ...p]);
                    setBdayForm({ id: null, name: '', date: '', relationship: 'Friend', reminderDays: 1 });
                  }}
                  className="grid grid-cols-2 gap-2"
                >
                  <input type="text" placeholder="Person's Name" value={bdayForm.name} onChange={(e) => setBdayForm({ ...bdayForm, name: e.target.value })} className="rounded-xl border border-slate-200 bg-transparent px-3 py-2 text-xs" required />
                  <input type="text" placeholder="Relationship (Friend / Family)" value={bdayForm.relationship} onChange={(e) => setBdayForm({ ...bdayForm, relationship: e.target.value })} className="rounded-xl border border-slate-200 bg-transparent px-3 py-2 text-xs" />
                  <input type="date" value={bdayForm.date} onChange={(e) => setBdayForm({ ...bdayForm, date: e.target.value })} className="rounded-xl border border-slate-200 bg-transparent px-3 py-2 text-xs font-bold" required />
                  <button type="submit" className="rounded-xl bg-pink-600 py-2 text-xs font-extrabold text-white">
                    {bdayForm.id ? 'Update' : '+ Save Birthday'}
                  </button>
                </form>

                <div className="space-y-2">
                  {birthdays.map((b) => (
                    <div key={b.id} className="flex items-center justify-between rounded-xl bg-pink-50/70 dark:bg-slate-800 p-3 text-xs">
                      <div>
                        <p className="font-extrabold">🎂 {b.name} <span className="font-normal text-slate-500">({b.relationship})</span></p>
                        <p className="text-[11px] text-pink-700">{b.date}</p>
                      </div>
                      <div className="flex gap-2">
                        <button onClick={() => setBdayForm(b)} className="text-indigo-600"><Edit3 className="h-3.5 w-3.5" /></button>
                        <button onClick={() => setBirthdays((p) => p.filter((x) => x.id !== b.id))} className="text-rose-500"><Trash2 className="h-3.5 w-3.5" /></button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}

        {/* =========================================================
            TAB 3: TASKS (COMPONENTS, MONTHLY MATRIX, TO-DOS, ROUTINES, ALARMS & NOTES)
           ========================================================= */}
        {mainTab === 'TASKS' && (
          <div className="space-y-4">
            <div className="flex gap-1.5 overflow-x-auto pb-1">
              {[
                { id: 'components', label: 'Components' },
                { id: 'matrix', label: 'Monthly Matrix' },
                { id: 'todos', label: 'To-Dos & Routines' },
                { id: 'alarms', label: 'Alarms & Reminders' },
                { id: 'notes', label: 'Quick Notes' }
              ].map((t) => (
                <button
                  key={t.id}
                  onClick={() => setSubView(t.id)}
                  className={`whitespace-nowrap rounded-full px-3.5 py-2 text-xs font-extrabold ${
                    (subView === 'main' ? 'components' : subView) === t.id ? theme.accentBtn : theme.pillActive
                  }`}
                >
                  {t.label}
                </button>
              ))}
            </div>

            {/* 1. COMPONENTS SECTION (FULL METADATA + CRUD) */}
            {(subView === 'main' || subView === 'components') && (
              <div className={`rounded-2xl border p-4 space-y-3 ${cardBg}`}>
                <div className="flex items-center justify-between">
                  <h2 className="text-sm font-extrabold text-pink-600">📂 Components (Projects & Activities)</h2>
                  <div className="flex gap-1 text-[10px] font-bold">
                    {['active', 'completed', 'all'].map((f) => (
                      <button key={f} onClick={() => setCompFilter(f)} className={`rounded-lg px-2 py-1 capitalize ${compFilter === f ? 'bg-pink-600 text-white' : 'bg-pink-50 text-pink-800'}`}>
                        {f}
                      </button>
                    ))}
                  </div>
                </div>

                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    if (!compForm.title.trim()) return;
                    if (compForm.id) setComponents((p) => p.map((c) => (c.id === compForm.id ? compForm : c)));
                    else setComponents((p) => [{ ...compForm, id: 'comp_' + Date.now() }, ...p]);
                    setCompForm({ id: null, title: '', subject: '', chapter: '', description: '', assignedDate: todayStr, submissionDate: '', status: 'Not Started', priority: 'Medium', notes: '', reminderDateTime: '' });
                  }}
                  className="space-y-2 rounded-2xl bg-pink-50/50 dark:bg-slate-800/60 p-3"
                >
                  <div className="grid grid-cols-2 gap-2">
                    <input type="text" placeholder="Component Title" value={compForm.title} onChange={(e) => setCompForm({ ...compForm, title: e.target.value })} className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs text-slate-900" required />
                    <input type="text" placeholder="Subject Name" value={compForm.subject} onChange={(e) => setCompForm({ ...compForm, subject: e.target.value })} className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs text-slate-900" required />
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    <input type="text" placeholder="Chapter / Topic" value={compForm.chapter} onChange={(e) => setCompForm({ ...compForm, chapter: e.target.value })} className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs text-slate-900" />
                    <input type="text" placeholder="Description / Notes" value={compForm.description} onChange={(e) => setCompForm({ ...compForm, description: e.target.value })} className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs text-slate-900" />
                  </div>
                  <div className="grid grid-cols-3 gap-2">
                    <input type="date" title="Submission Date" value={compForm.submissionDate} onChange={(e) => setCompForm({ ...compForm, submissionDate: e.target.value })} className="rounded-xl border border-slate-200 bg-white px-2 py-2 text-xs font-bold text-slate-900" />
                    <select value={compForm.status} onChange={(e) => setCompForm({ ...compForm, status: e.target.value })} className="rounded-xl border border-slate-200 bg-white px-2 py-2 text-xs font-bold text-slate-900">
                      <option value="Not Started">Not Started</option>
                      <option value="In Progress">In Progress</option>
                      <option value="Completed">Completed</option>
                    </select>
                    <select value={compForm.priority} onChange={(e) => setCompForm({ ...compForm, priority: e.target.value })} className="rounded-xl border border-slate-200 bg-white px-2 py-2 text-xs font-bold text-slate-900">
                      <option value="High">High Priority</option>
                      <option value="Medium">Medium</option>
                      <option value="Low">Low</option>
                    </select>
                  </div>
                  <div className="flex gap-2">
                    <button type="submit" className="flex-1 rounded-xl bg-pink-600 py-2 text-xs font-extrabold text-white">
                      {compForm.id ? 'Save Component Changes' : '+ Add Component'}
                    </button>
                    {compForm.id && (
                      <button type="button" onClick={() => setCompForm({ id: null, title: '', subject: '', chapter: '', description: '', assignedDate: todayStr, submissionDate: '', status: 'Not Started', priority: 'Medium', notes: '', reminderDateTime: '' })} className="rounded-xl bg-slate-200 px-3 py-2 text-xs font-bold text-slate-800">
                        Cancel
                      </button>
                    )}
                  </div>
                </form>

                <div className="space-y-2.5">
                  {components
                    .filter((c) => (compFilter === 'active' ? c.status !== 'Completed' : compFilter === 'completed' ? c.status === 'Completed' : true))
                    .map((c) => (
                      <div key={c.id} className="rounded-2xl border border-pink-100 bg-white dark:bg-slate-800/80 p-3.5 text-xs shadow-2xs">
                        <div className="flex items-center justify-between">
                          <span className="rounded-full bg-purple-100 px-2.5 py-0.5 text-[10px] font-extrabold text-purple-800">{c.subject}</span>
                          <div className="flex items-center gap-2">
                            <span className={`rounded-full px-2 py-0.5 text-[10px] font-bold ${c.status === 'Completed' ? 'bg-emerald-100 text-emerald-800' : 'bg-amber-100 text-amber-800'}`}>
                              {c.status}
                            </span>
                            <button onClick={() => setCompForm(c)} className="text-indigo-600"><Edit3 className="h-3.5 w-3.5" /></button>
                            <button onClick={() => setComponents((p) => [{ ...c, id: 'comp_' + Date.now(), title: `${c.title} (Copy)` }, ...p])} className="text-teal-600"><Copy className="h-3.5 w-3.5" /></button>
                            <button onClick={() => { if (window.confirm('Delete this component?')) setComponents((p) => p.filter((x) => x.id !== c.id)); }} className="text-rose-500"><Trash2 className="h-3.5 w-3.5" /></button>
                          </div>
                        </div>
                        <p className="mt-1.5 text-sm font-extrabold">{c.title}</p>
                        {c.chapter && <p className="text-[11px] text-slate-500">Chapter: {c.chapter}</p>}
                        {c.description && <p className="mt-0.5 text-[11px] text-slate-600 dark:text-slate-300">{c.description}</p>}
                        <div className="mt-2 flex items-center justify-between text-[10px] font-bold text-slate-500">
                          <span>Due: {c.submissionDate || 'No date'} ({c.submissionDate ? `${getDaysLeft(c.submissionDate)}d left` : ''})</span>
                          <button
                            onClick={() => setComponents((p) => p.map((x) => (x.id === c.id ? { ...x, status: x.status === 'Completed' ? 'In Progress' : 'Completed' } : x)))}
                            className="text-emerald-600 underline"
                          >
                            {c.status === 'Completed' ? 'Reopen' : 'Mark Completed ✓'}
                          </button>
                        </div>
                      </div>
                    ))}
                </div>
              </div>
            )}

            {/* 2. MONTHLY CHECKLIST MATRIX (28/29/30/31 DAYS + AUTO X ON MISSED PAST DAYS) */}
            {subView === 'matrix' && (
              <div className={`rounded-2xl border p-4 space-y-3 ${cardBg}`}>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <h2 className="text-sm font-extrabold text-indigo-600">Monthly Habit & Task Matrix ({daysInMonth} Days)</h2>
                    <p className="text-[11px] text-slate-500">Past missed days auto-mark ✕. Tap any box to tick or restore.</p>
                  </div>
                  <div className="flex gap-1">
                    <select value={matrixMonth} onChange={(e) => setMatrixMonth(Number(e.target.value))} className="rounded-xl bg-indigo-50 px-2.5 py-1 text-xs font-bold text-indigo-900">
                      {['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'].map((m, i) => (
                        <option key={m} value={i}>{m}</option>
                      ))}
                    </select>
                    <select value={matrixYear} onChange={(e) => setMatrixYear(Number(e.target.value))} className="rounded-xl bg-indigo-50 px-2.5 py-1 text-xs font-bold text-indigo-900">
                      {[2026, 2027].map((y) => <option key={y} value={y}>{y}</option>)}
                    </select>
                  </div>
                </div>

                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    if (!newMatrixHabit.trim()) return;
                    setMatrixTasks((p) => [...p, { id: 'm_' + Date.now(), title: newMatrixHabit.trim() }]);
                    setNewMatrixHabit('');
                  }}
                  className="flex gap-2"
                >
                  <input type="text" placeholder="Add monthly habit row..." value={newMatrixHabit} onChange={(e) => setNewMatrixHabit(e.target.value)} className="flex-1 rounded-xl border border-slate-200 bg-transparent px-3 py-2 text-xs" />
                  <button type="submit" className="rounded-xl bg-indigo-600 px-3 py-2 text-xs font-extrabold text-white">+ Row</button>
                </form>

                <div className="overflow-x-auto rounded-xl border border-slate-200 dark:border-slate-800">
                  <table className="w-full border-collapse text-left text-xs">
                    <thead>
                      <tr className="bg-indigo-600 text-white">
                        <th className="sticky left-0 z-10 min-w-[130px] bg-indigo-600 px-3 py-2">Habit</th>
                        {Array.from({ length: daysInMonth }, (_, i) => i + 1).map((d) => (
                          <th key={d} className="min-w-[28px] border-l border-indigo-500 px-1 py-2 text-center">{d}</th>
                        ))}
                        <th className="min-w-[54px] border-l border-indigo-500 px-2 py-2 text-center">%</th>
                      </tr>
                    </thead>
                    <tbody>
                      {matrixTasks.map((task) => {
                        const row = matrixLogs[matrixMonthKey]?.[task.id] || {};
                        const doneCount = Object.values(row).filter(Boolean).length;
                        const pct = Math.round((doneCount / daysInMonth) * 100);
                        return (
                          <tr key={task.id} className="border-t border-slate-200 dark:border-slate-800">
                            <td className={`sticky left-0 z-10 flex items-center justify-between px-2.5 py-2 font-medium ${darkMode ? 'bg-slate-900' : 'bg-white'}`}>
                              <span className="truncate max-w-[100px]">{task.title}</span>
                              <button onClick={() => setMatrixTasks((p) => p.filter((x) => x.id !== task.id))} className="text-slate-400"><Trash2 className="h-3 w-3" /></button>
                            </td>
                            {Array.from({ length: daysInMonth }, (_, i) => i + 1).map((day) => {
                              const checked = !!row[day];
                              const missed = !checked && isPastCalendarDay(day);
                              return (
                                <td
                                  key={day}
                                  onClick={() =>
                                    setMatrixLogs((prev) => ({
                                      ...prev,
                                      [matrixMonthKey]: {
                                        ...(prev[matrixMonthKey] || {}),
                                        [task.id]: { ...row, [day]: !checked }
                                      }
                                    }))
                                  }
                                  className="cursor-pointer border-l border-slate-200 dark:border-slate-800 p-1 text-center"
                                >
                                  {checked ? (
                                    <span className="inline-flex h-5 w-5 items-center justify-center rounded-md bg-emerald-500 text-white font-bold">✓</span>
                                  ) : missed ? (
                                    <span className="inline-flex h-5 w-5 items-center justify-center rounded-md bg-rose-100 text-rose-600 font-bold">✕</span>
                                  ) : (
                                    <span className="inline-flex h-5 w-5 items-center justify-center rounded-md border border-slate-300 dark:border-slate-700" />
                                  )}
                                </td>
                              );
                            })}
                            <td className="border-l border-slate-200 dark:border-slate-800 px-2 py-2 text-center font-extrabold text-indigo-600">{pct}%</td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {/* 3. TO-DOS & RECURRING ROUTINES */}
            {subView === 'todos' && (
              <div className="space-y-4">
                <div className={`rounded-2xl border p-4 space-y-3 ${cardBg}`}>
                  <h3 className="text-sm font-extrabold text-emerald-600">Daily To-Do List ({todoPercent}%)</h3>
                  <form
                    onSubmit={(e) => {
                      e.preventDefault();
                      if (!todoForm.title.trim()) return;
                      if (todoForm.id) setDailyTodos((p) => p.map((t) => (t.id === todoForm.id ? { ...t, title: todoForm.title, priority: todoForm.priority } : t)));
                      else setDailyTodos((p) => [{ id: 't_' + Date.now(), title: todoForm.title, priority: todoForm.priority, done: false }, ...p]);
                      setTodoForm({ id: null, title: '', priority: 'Medium' });
                    }}
                    className="flex gap-2"
                  >
                    <input type="text" placeholder="Add task..." value={todoForm.title} onChange={(e) => setTodoForm({ ...todoForm, title: e.target.value })} className="flex-1 rounded-xl border border-slate-200 bg-transparent px-3 py-2 text-xs" required />
                    <button type="submit" className="rounded-xl bg-emerald-600 px-3.5 py-2 text-xs font-extrabold text-white">{todoForm.id ? 'Save' : '+ Add'}</button>
                  </form>
                  <div className="space-y-2">
                    {dailyTodos.map((t) => (
                      <div key={t.id} className="flex items-center justify-between rounded-xl bg-slate-500/5 px-3 py-2 text-xs">
                        <button onClick={() => setDailyTodos((p) => p.map((x) => (x.id === t.id ? { ...x, done: !x.done } : x)))} className={`flex items-center gap-2 font-medium ${t.done ? 'line-through text-slate-400' : ''}`}>
                          <CheckCircle2 className={`h-4 w-4 ${t.done ? 'text-emerald-500' : 'text-slate-300'}`} />
                          {t.title}
                        </button>
                        <div className="flex gap-2">
                          <button onClick={() => setTodoForm(t)} className="text-indigo-600"><Edit3 className="h-3.5 w-3.5" /></button>
                          <button onClick={() => setDailyTodos((p) => p.filter((x) => x.id !== t.id))} className="text-rose-500"><Trash2 className="h-3.5 w-3.5" /></button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Recurring Routines */}
                <div className={`rounded-2xl border p-4 space-y-3 ${cardBg}`}>
                  <h3 className="text-sm font-extrabold text-purple-600">🔁 Recurring Routines</h3>
                  <form
                    onSubmit={(e) => {
                      e.preventDefault();
                      if (!routineForm.title.trim()) return;
                      if (routineForm.id) setRoutines((p) => p.map((r) => (r.id === routineForm.id ? routineForm : r)));
                      else setRoutines((p) => [...p, { ...routineForm, id: 'r_' + Date.now() }]);
                      setRoutineForm({ id: null, title: '', time: '08:00', days: 'Daily', active: true });
                    }}
                    className="grid grid-cols-3 gap-2"
                  >
                    <input type="text" placeholder="Routine name" value={routineForm.title} onChange={(e) => setRoutineForm({ ...routineForm, title: e.target.value })} className="rounded-xl border border-slate-200 bg-transparent px-2.5 py-2 text-xs" required />
                    <input type="time" value={routineForm.time} onChange={(e) => setRoutineForm({ ...routineForm, time: e.target.value })} className="rounded-xl border border-slate-200 bg-transparent px-2 py-2 text-xs font-bold" />
                    <button type="submit" className="rounded-xl bg-purple-600 py-2 text-xs font-extrabold text-white">{routineForm.id ? 'Save' : '+ Routine'}</button>
                  </form>
                  {routines.map((r) => (
                    <div key={r.id} className="flex items-center justify-between rounded-xl bg-purple-50/50 dark:bg-slate-800 p-2.5 text-xs">
                      <span><b>{r.time}</b> • {r.title} ({r.days})</span>
                      <div className="flex gap-2">
                        <button onClick={() => setRoutines((p) => p.map((x) => (x.id === r.id ? { ...x, active: !x.active } : x)))} className="font-bold text-purple-700">{r.active ? 'Active' : 'Paused'}</button>
                        <button onClick={() => setRoutineForm(r)} className="text-indigo-600"><Edit3 className="h-3.5 w-3.5" /></button>
                        <button onClick={() => setRoutines((p) => p.filter((x) => x.id !== r.id))} className="text-rose-500"><Trash2 className="h-3.5 w-3.5" /></button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* 4. ALARMS & PERSONAL REMINDERS */}
            {subView === 'alarms' && (
              <div className={`rounded-2xl border p-4 space-y-3 ${cardBg}`}>
                <div className="flex items-center justify-between">
                  <h3 className="text-sm font-extrabold text-rose-600">⏰ Alarms & Personal Reminders</h3>
                  <button onClick={() => setRingingAlarm({ time: getISTTimeHHMM(), title: 'Test Full-Screen Alarm' })} className="rounded-xl bg-rose-600 px-3 py-1.5 text-xs font-extrabold text-white">
                    Test Loud Alarm
                  </button>
                </div>
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    if (!alarmForm.title.trim()) return;
                    if (alarmForm.id) setAlarms((p) => p.map((a) => (a.id === alarmForm.id ? alarmForm : a)));
                    else setAlarms((p) => [...p, { ...alarmForm, id: 'al_' + Date.now(), active: true }]);
                    setAlarmForm({ id: null, title: '', date: todayStr, time: '09:00', repeat: 'Once' });
                  }}
                  className="grid grid-cols-2 gap-2"
                >
                  <input type="text" placeholder="Reminder title (e.g., Meeting at 6 PM)" value={alarmForm.title} onChange={(e) => setAlarmForm({ ...alarmForm, title: e.target.value })} className="col-span-2 rounded-xl border border-slate-200 bg-transparent px-3 py-2 text-xs" required />
                  <input type="date" value={alarmForm.date} onChange={(e) => setAlarmForm({ ...alarmForm, date: e.target.value })} className="rounded-xl border border-slate-200 bg-transparent px-2.5 py-2 text-xs font-bold" />
                  <input type="time" value={alarmForm.time} onChange={(e) => setAlarmForm({ ...alarmForm, time: e.target.value })} className="rounded-xl border border-slate-200 bg-transparent px-2.5 py-2 text-xs font-bold" />
                  <select value={alarmForm.repeat} onChange={(e) => setAlarmForm({ ...alarmForm, repeat: e.target.value })} className="rounded-xl border border-slate-200 bg-transparent px-2.5 py-2 text-xs">
                    <option value="Once" className="text-slate-900">Once</option>
                    <option value="Daily" className="text-slate-900">Daily</option>
                  </select>
                  <button type="submit" className="rounded-xl bg-rose-600 py-2 text-xs font-extrabold text-white">{alarmForm.id ? 'Save' : '+ Set Reminder'}</button>
                </form>

                {alarms.map((al) => (
                  <div key={al.id} className="flex items-center justify-between rounded-xl bg-slate-500/5 p-3 text-xs">
                    <div>
                      <p className="font-extrabold">{al.time} • {al.title}</p>
                      <p className="text-[10px] text-slate-500">{al.repeat} • {al.date}</p>
                    </div>
                    <div className="flex gap-2">
                      <button onClick={() => setAlarmForm(al)} className="text-indigo-600"><Edit3 className="h-3.5 w-3.5" /></button>
                      <button onClick={() => setAlarms((p) => p.filter((x) => x.id !== al.id))} className="text-rose-500"><Trash2 className="h-3.5 w-3.5" /></button>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* 5. PERSONAL NOTES */}
            {subView === 'notes' && (
              <div className={`rounded-2xl border p-4 space-y-3 ${cardBg}`}>
                <h3 className="text-sm font-extrabold text-amber-600">📝 Personal Notes</h3>
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    if (!noteForm.title.trim()) return;
                    if (noteForm.id) setNotes((p) => p.map((n) => (n.id === noteForm.id ? { ...n, ...noteForm } : n)));
                    else setNotes((p) => [{ ...noteForm, id: 'n_' + Date.now(), date: todayStr }, ...p]);
                    setNoteForm({ id: null, title: '', category: 'Personal', content: '', pinned: false });
                  }}
                  className="space-y-2"
                >
                  <input type="text" placeholder="Note Title" value={noteForm.title} onChange={(e) => setNoteForm({ ...noteForm, title: e.target.value })} className="w-full rounded-xl border border-slate-200 bg-transparent px-3 py-2 text-xs" required />
                  <textarea rows="2" placeholder="Write quick note..." value={noteForm.content} onChange={(e) => setNoteForm({ ...noteForm, content: e.target.value })} className="w-full rounded-xl border border-slate-200 bg-transparent p-2.5 text-xs" />
                  <button type="submit" className="w-full rounded-xl bg-amber-500 py-2 text-xs font-extrabold text-white">{noteForm.id ? 'Update Note' : '+ Save Note'}</button>
                </form>

                {notes.map((n) => (
                  <div key={n.id} className="rounded-xl border border-amber-100 bg-amber-50/40 dark:bg-slate-800 p-3 text-xs">
                    <div className="flex items-center justify-between">
                      <span className="font-extrabold">{n.pinned ? '📌 ' : ''}{n.title}</span>
                      <div className="flex gap-2">
                        <button onClick={() => setNotes((p) => p.map((x) => (x.id === n.id ? { ...x, pinned: !x.pinned } : x)))} className="text-amber-600"><Pin className="h-3.5 w-3.5" /></button>
                        <button onClick={() => setNoteForm(n)} className="text-indigo-600"><Edit3 className="h-3.5 w-3.5" /></button>
                        <button onClick={() => setNotes((p) => p.filter((x) => x.id !== n.id))} className="text-rose-500"><Trash2 className="h-3.5 w-3.5" /></button>
                      </div>
                    </div>
                    <p className="mt-1 text-slate-600 dark:text-slate-300">{n.content}</p>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* =========================================================
            TAB 4: TRACKER (UPSC, INTERNSHIP, STUDY MODE, FINANCE, WATER, FOOD, WELLNESS)
           ========================================================= */}
        {mainTab === 'TRACKER' && (
          <div className="space-y-4">
            <div className="flex gap-1.5 overflow-x-auto pb-1">
              {[
                { id: 'upsc', label: 'UPSC Prep' },
                { id: 'internship', label: 'Internship' },
                { id: 'study', label: 'Study Mode' },
                { id: 'finance', label: 'Finance' },
                { id: 'food', label: 'Food Diary' },
                { id: 'water', label: 'Water (3-Hr)' },
                { id: 'wellness', label: 'Wellness' }
              ].map((t) => (
                <button
                  key={t.id}
                  onClick={() => setSubView(t.id)}
                  className={`whitespace-nowrap rounded-full px-3.5 py-2 text-xs font-extrabold ${
                    (subView === 'main' ? 'upsc' : subView) === t.id ? theme.accentBtn : theme.pillActive
                  }`}
                >
                  {t.label}
                </button>
              ))}
            </div>

            {/* 1. UPSC PREPARATION TRACKER */}
            {(subView === 'main' || subView === 'upsc') && (
              <div className="space-y-4">
                <div className={`rounded-2xl border p-4 space-y-3 ${cardBg}`}>
                  <div className="flex items-center justify-between">
                    <div>
                      <h2 className="text-base font-extrabold text-sky-600">🏛️ UPSC Preparation Tracker</h2>
                      <p className="text-[11px] text-slate-500">Calculated strictly from your completed topics.</p>
                    </div>
                    <span className="rounded-xl bg-sky-600 px-3 py-1.5 text-xs font-extrabold text-white">{upscPercent}%</span>
                  </div>
                  <div className="h-2.5 w-full overflow-hidden rounded-full bg-sky-100">
                    <div className="h-full bg-sky-600" style={{ width: `${upscPercent}%` }} />
                  </div>

                  {/* Newspaper Reading Toggle */}
                  <div className="flex items-center justify-between rounded-xl bg-sky-50/70 dark:bg-slate-800 p-2.5 text-xs">
                    <span className="font-bold">📰 Today’s Newspaper & Current Affairs ({todayStr})</span>
                    <button
                      onClick={() => setNewspaperLogs((p) => ({ ...p, [todayStr]: !p[todayStr] }))}
                      className={`rounded-lg px-3 py-1 font-extrabold ${newspaperLogs[todayStr] ? 'bg-emerald-600 text-white' : 'bg-white text-slate-800'}`}
                    >
                      {newspaperLogs[todayStr] ? 'Read ✓' : 'Mark Read'}
                    </button>
                  </div>

                  {/* Add / Edit UPSC Topic */}
                  <form
                    onSubmit={(e) => {
                      e.preventDefault();
                      if (!upscForm.subject.trim() || !upscForm.topic.trim()) return;
                      if (upscForm.id) setUpscTopics((p) => p.map((u) => (u.id === upscForm.id ? upscForm : u)));
                      else setUpscTopics((p) => [...p, { ...upscForm, id: 'u_' + Date.now() }]);
                      setUpscForm({ id: null, subject: '', chapter: '', topic: '', status: 'Pending', revised: false, notes: '' });
                    }}
                    className="space-y-2"
                  >
                    <div className="grid grid-cols-2 gap-2">
                      <input type="text" placeholder="Subject (Polity / Economy)" value={upscForm.subject} onChange={(e) => setUpscForm({ ...upscForm, subject: e.target.value })} className="rounded-xl border border-slate-200 bg-transparent px-3 py-2 text-xs" required />
                      <input type="text" placeholder="Book / Chapter" value={upscForm.chapter} onChange={(e) => setUpscForm({ ...upscForm, chapter: e.target.value })} className="rounded-xl border border-slate-200 bg-transparent px-3 py-2 text-xs" />
                    </div>
                    <div className="flex gap-2">
                      <input type="text" placeholder="Topic name" value={upscForm.topic} onChange={(e) => setUpscForm({ ...upscForm, topic: e.target.value })} className="flex-1 rounded-xl border border-slate-200 bg-transparent px-3 py-2 text-xs" required />
                      <select value={upscForm.status} onChange={(e) => setUpscForm({ ...upscForm, status: e.target.value })} className="rounded-xl border border-slate-200 bg-transparent px-2 py-2 text-xs font-bold">
                        <option value="Pending" className="text-slate-900">Pending</option>
                        <option value="In Progress" className="text-slate-900">In Progress</option>
                        <option value="Completed" className="text-slate-900">Completed</option>
                      </select>
                      <button type="submit" className="rounded-xl bg-sky-600 px-3.5 py-2 text-xs font-extrabold text-white">{upscForm.id ? 'Save' : '+ Add'}</button>
                    </div>
                  </form>

                  <div className="space-y-2">
                    {upscTopics.map((u) => (
                      <div key={u.id} className="flex items-center justify-between rounded-xl border border-sky-100 bg-sky-50/40 dark:bg-slate-800/70 p-3 text-xs">
                        <div>
                          <span className="font-extrabold text-sky-700">{u.subject}</span> • <span className="text-slate-500">{u.chapter}</span>
                          <p className="font-bold mt-0.5">{u.topic}</p>
                        </div>
                        <div className="flex items-center gap-2">
                          <button
                            onClick={() => setUpscTopics((p) => p.map((x) => (x.id === u.id ? { ...x, status: x.status === 'Completed' ? 'Pending' : 'Completed' } : x)))}
                            className={`rounded-lg px-2 py-1 text-[10px] font-bold ${u.status === 'Completed' ? 'bg-emerald-600 text-white' : 'bg-amber-100 text-amber-900'}`}
                          >
                            {u.status}
                          </button>
                          <button onClick={() => setUpscForm(u)} className="text-indigo-600"><Edit3 className="h-3.5 w-3.5" /></button>
                          <button onClick={() => setUpscTopics((p) => p.filter((x) => x.id !== u.id))} className="text-rose-500"><Trash2 className="h-3.5 w-3.5" /></button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Mock Test Records */}
                <div className={`rounded-2xl border p-4 space-y-2 ${cardBg}`}>
                  <h3 className="text-sm font-extrabold text-indigo-600">📊 UPSC Mock Test Scores</h3>
                  <form
                    onSubmit={(e) => {
                      e.preventDefault();
                      if (!mockForm.title.trim()) return;
                      setUpscMocks((p) => [{ ...mockForm, id: 'mk_' + Date.now() }, ...p]);
                      setMockForm({ id: null, title: '', date: todayStr, score: '', notes: '' });
                    }}
                    className="grid grid-cols-3 gap-2"
                  >
                    <input type="text" placeholder="Mock Test Name" value={mockForm.title} onChange={(e) => setMockForm({ ...mockForm, title: e.target.value })} className="rounded-xl border border-slate-200 bg-transparent px-2.5 py-2 text-xs" required />
                    <input type="text" placeholder="Score (e.g. 98/200)" value={mockForm.score} onChange={(e) => setMockForm({ ...mockForm, score: e.target.value })} className="rounded-xl border border-slate-200 bg-transparent px-2.5 py-2 text-xs font-bold" required />
                    <button type="submit" className="rounded-xl bg-indigo-600 py-2 text-xs font-extrabold text-white">+ Score</button>
                  </form>
                  {upscMocks.map((m) => (
                    <div key={m.id} className="flex justify-between rounded-xl bg-slate-500/5 px-3 py-2 text-xs">
                      <span><b>{m.title}</b> ({m.date})</span>
                      <span className="font-extrabold text-indigo-600">{m.score}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* 2. INTERNSHIP TRACKER (ACTIVATE / DEACTIVATE + DAILY LEARNINGS) */}
            {subView === 'internship' && (
              <div className={`rounded-2xl border p-4 space-y-3 ${cardBg}`}>
                <div className="flex items-center justify-between">
                  <h2 className="text-base font-extrabold text-teal-600">💼 Internship Tracker</h2>
                  <button
                    onClick={() => setInternship((p) => ({ ...p, active: !p.active }))}
                    className={`rounded-full px-3 py-1 text-xs font-extrabold ${internship.active ? 'bg-emerald-600 text-white' : 'bg-slate-200 text-slate-700'}`}
                  >
                    {internship.active ? 'Status: ACTIVE' : 'Status: INACTIVE'}
                  </button>
                </div>

                <div className="grid grid-cols-2 gap-2 text-xs">
                  <input type="text" value={internship.company} onChange={(e) => setInternship({ ...internship, company: e.target.value })} placeholder="Company Name" className="rounded-xl border border-slate-200 bg-transparent px-3 py-2 font-bold" />
                  <input type="text" value={internship.position} onChange={(e) => setInternship({ ...internship, position: e.target.value })} placeholder="Position" className="rounded-xl border border-slate-200 bg-transparent px-3 py-2" />
                  <input type="text" value={internship.department} onChange={(e) => setInternship({ ...internship, department: e.target.value })} placeholder="Department" className="rounded-xl border border-slate-200 bg-transparent px-3 py-2" />
                  <input type="text" value={internship.workingHours} onChange={(e) => setInternship({ ...internship, workingHours: e.target.value })} placeholder="Working Hours" className="rounded-xl border border-slate-200 bg-transparent px-3 py-2" />
                </div>

                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    if (!newInternLearning.trim()) return;
                    setInternshipLogs((p) => [{ id: 'il_' + Date.now(), date: todayStr, attended: true, learning: newInternLearning.trim() }, ...p]);
                    setNewInternLearning('');
                  }}
                  className="flex gap-2 pt-2"
                >
                  <input type="text" placeholder="What did you learn or accomplish today?" value={newInternLearning} onChange={(e) => setNewInternLearning(e.target.value)} className="flex-1 rounded-xl border border-slate-200 bg-transparent px-3 py-2 text-xs" />
                  <button type="submit" className="rounded-xl bg-teal-600 px-3.5 py-2 text-xs font-extrabold text-white">+ Log</button>
                </form>

                <div className="space-y-2">
                  {internshipLogs.map((l) => (
                    <div key={l.id} className="flex items-center justify-between rounded-xl bg-teal-50/60 dark:bg-slate-800 p-3 text-xs">
                      <div>
                        <span className="font-bold text-teal-700">{l.date} • Present ✓</span>
                        <p className="mt-0.5">{l.learning}</p>
                      </div>
                      <button onClick={() => setInternshipLogs((p) => p.filter((x) => x.id !== l.id))} className="text-rose-500"><Trash2 className="h-3.5 w-3.5" /></button>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* 3. STUDY MODE & FOCUS TIMER */}
            {subView === 'study' && (
              <div className={`rounded-2xl border p-5 space-y-4 text-center ${cardBg}`}>
                <h2 className="text-base font-extrabold text-indigo-600">⏱️ Study Mode & Focus Timer</h2>
                <div className="grid grid-cols-2 gap-2 text-left text-xs">
                  <input type="text" placeholder="Subject" value={studySubject} onChange={(e) => setStudySubject(e.target.value)} className="rounded-xl border border-slate-200 bg-transparent px-3 py-2 font-bold" />
                  <input type="text" placeholder="Topic studying" value={studyTopic} onChange={(e) => setStudyTopic(e.target.value)} className="rounded-xl border border-slate-200 bg-transparent px-3 py-2" />
                </div>

                <div className="flex justify-center gap-2 text-xs">
                  {[15, 25, 45, 60].map((m) => (
                    <button
                      key={m}
                      onClick={() => { setIsTimerRunning(false); setPomodoroMins(m); setSecondsLeft(m * 60); }}
                      className={`rounded-full px-3 py-1 font-extrabold ${pomodoroMins === m ? 'bg-indigo-600 text-white' : 'bg-indigo-50 text-indigo-800'}`}
                    >
                      {m}m
                    </button>
                  ))}
                </div>

                <div className="py-4">
                  <p className="text-5xl font-extrabold tracking-tight text-indigo-600">
                    {String(Math.floor(secondsLeft / 60)).padStart(2, '0')}:{String(secondsLeft % 60).padStart(2, '0')}
                  </p>
                  <p className="mt-1 text-xs text-slate-500">Focusing on: <b>{studySubject}</b> — {studyTopic}</p>
                </div>

                <div className="flex justify-center gap-2">
                  {!isTimerRunning ? (
                    <button
                      onClick={() => {
                        if (!sessionStartTime) setSessionStartTime(getISTTimeHHMM());
                        setIsTimerRunning(true);
                      }}
                      className="flex items-center gap-1.5 rounded-2xl bg-emerald-600 px-5 py-3 text-xs font-extrabold text-white shadow-sm"
                    >
                      <Play className="h-4 w-4" /> START STUDY SESSION
                    </button>
                  ) : (
                    <button onClick={() => setIsTimerRunning(false)} className="flex items-center gap-1.5 rounded-2xl bg-amber-500 px-5 py-3 text-xs font-extrabold text-white">
                      <Pause className="h-4 w-4" /> Pause
                    </button>
                  )}
                  <button
                    onClick={() => {
                      const elapsedMins = Math.max(1, Math.round((pomodoroMins * 60 - secondsLeft) / 60));
                      if (elapsedMins >= 1 && sessionStartTime) {
                        setStudySessions((s) => [
                          { id: 'st_' + Date.now(), date: todayStr, subject: studySubject, topic: studyTopic, startTime: sessionStartTime, endTime: getISTTimeHHMM(), minutes: elapsedMins },
                          ...s
                        ]);
                      }
                      setIsTimerRunning(false);
                      setSessionStartTime(null);
                      setSecondsLeft(pomodoroMins * 60);
                    }}
                    className="flex items-center gap-1.5 rounded-2xl bg-rose-600 px-4 py-3 text-xs font-extrabold text-white"
                  >
                    <Square className="h-4 w-4" /> Stop & Save
                  </button>
                </div>

                <div className="text-left space-y-1.5 pt-3 border-t border-slate-200 dark:border-slate-800 text-xs">
                  <p className="font-extrabold">Study History (Today: {todayStudyMins} mins)</p>
                  {studySessions.map((s) => (
                    <div key={s.id} className="flex justify-between rounded-lg bg-slate-500/5 px-3 py-2">
                      <span>{s.subject} ({s.startTime}–{s.endTime})</span>
                      <span className="font-extrabold text-indigo-600">{s.minutes} mins</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* 4. PERSONAL FINANCE (BANK BALANCE + CASH IN HAND + NON-DOUBLE-COUNTED TRANSFERS) */}
            {subView === 'finance' && (
              <div className="space-y-4">
                <div className="rounded-3xl bg-gradient-to-br from-emerald-600 to-teal-700 p-5 text-white shadow-md">
                  <p className="text-xs font-bold uppercase text-emerald-100">Total Available Money</p>
                  <h2 className="mt-1 text-4xl font-extrabold">₹{totalAvailableMoney}</h2>
                  <div className="mt-4 grid grid-cols-2 gap-3 text-xs">
                    <div className="rounded-2xl bg-white/15 p-3">
                      <span className="text-emerald-100">🏦 Bank Balance</span>
                      <input
                        type="number"
                        value={bankBalance}
                        onChange={(e) => setBankBalance(Number(e.target.value))}
                        className="mt-1 block w-full rounded-lg bg-white/20 px-2 py-1 text-base font-extrabold text-white"
                      />
                    </div>
                    <div className="rounded-2xl bg-white/15 p-3">
                      <span className="text-emerald-100">💵 Cash in Hand</span>
                      <input
                        type="number"
                        value={cashBalance}
                        onChange={(e) => setCashBalance(Number(e.target.value))}
                        className="mt-1 block w-full rounded-lg bg-white/20 px-2 py-1 text-base font-extrabold text-white"
                      />
                    </div>
                  </div>
                </div>

                <div className={`rounded-2xl border p-4 space-y-3 ${cardBg}`}>
                  <div className="flex gap-1.5 text-xs font-extrabold">
                    {[
                      { id: 'income', label: '+ Money Received' },
                      { id: 'expense', label: '- Expense' },
                      { id: 'transfer', label: '⇄ Bank/Cash Transfer' }
                    ].map((k) => (
                      <button
                        key={k.id}
                        type="button"
                        onClick={() => setTxForm({ ...txForm, kind: k.id })}
                        className={`flex-1 rounded-xl py-2 ${txForm.kind === k.id ? 'bg-emerald-600 text-white' : 'bg-emerald-50 text-emerald-900'}`}
                      >
                        {k.label}
                      </button>
                    ))}
                  </div>

                  <form onSubmit={handleSaveFinanceTx} className="space-y-2">
                    <div className="grid grid-cols-2 gap-2">
                      <select value={txForm.account} onChange={(e) => setTxForm({ ...txForm, account: e.target.value })} className="rounded-xl border border-slate-200 bg-transparent px-2.5 py-2 text-xs font-bold">
                        <option value="bank" className="text-slate-900">{txForm.kind === 'transfer' ? 'From: Bank Account' : 'Account: Bank'}</option>
                        <option value="cash" className="text-slate-900">{txForm.kind === 'transfer' ? 'From: Cash in Hand' : 'Account: Cash in Hand'}</option>
                      </select>

                      {txForm.kind === 'transfer' ? (
                        <select value={txForm.toAccount} onChange={(e) => setTxForm({ ...txForm, toAccount: e.target.value })} className="rounded-xl border border-slate-200 bg-transparent px-2.5 py-2 text-xs font-bold">
                          <option value="cash" className="text-slate-900">To: Cash in Hand</option>
                          <option value="bank" className="text-slate-900">To: Bank Account</option>
                        </select>
                      ) : (
                        <select value={txForm.category} onChange={(e) => setTxForm({ ...txForm, category: e.target.value })} className="rounded-xl border border-slate-200 bg-transparent px-2.5 py-2 text-xs">
                          {txForm.kind === 'income' ? (
                            <>
                              <option value="Money from Parents" className="text-slate-900">Money from Parents</option>
                              <option value="Other Money Received" className="text-slate-900">Other Money Received</option>
                            </>
                          ) : (
                            EXPENSE_CATEGORIES.map((c) => <option key={c} value={c} className="text-slate-900">{c}</option>)
                          )}
                        </select>
                      )}
                    </div>

                    <div className="grid grid-cols-3 gap-2">
                      <input type="text" placeholder="Description" value={txForm.description} onChange={(e) => setTxForm({ ...txForm, description: e.target.value })} className="col-span-2 rounded-xl border border-slate-200 bg-transparent px-3 py-2 text-xs" />
                      <input type="number" placeholder="₹ Amount" value={txForm.amount} onChange={(e) => setTxForm({ ...txForm, amount: e.target.value })} className="rounded-xl border border-slate-200 bg-transparent px-3 py-2 text-xs font-bold" required />
                    </div>
                    <button type="submit" className="w-full rounded-xl bg-emerald-600 py-2.5 text-xs font-extrabold text-white">
                      {txForm.id ? 'Update Record' : 'Save Transaction'}
                    </button>
                  </form>

                  <div className="space-y-2 pt-2">
                    {transactions.map((tx) => (
                      <div key={tx.id} className="flex items-center justify-between rounded-xl bg-slate-500/5 px-3 py-2 text-xs">
                        <div>
                          <p className="font-bold">{tx.kind === 'transfer' ? `Transfer (${tx.account} → ${tx.toAccount})` : tx.category}</p>
                          <p className="text-[10px] text-slate-500">{tx.description} • {tx.date}</p>
                        </div>
                        <div className="flex items-center gap-2">
                          <span className={`font-extrabold ${tx.kind === 'income' ? 'text-emerald-600' : tx.kind === 'expense' ? 'text-rose-600' : 'text-indigo-600'}`}>
                            {tx.kind === 'income' ? `+₹${tx.amount}` : tx.kind === 'expense' ? `-₹${tx.amount}` : `₹${tx.amount}`}
                          </span>
                          <button onClick={() => setTxForm(tx)} className="text-indigo-600"><Edit3 className="h-3.5 w-3.5" /></button>
                          <button onClick={() => setTransactions((p) => p.filter((x) => x.id !== tx.id))} className="text-rose-500"><Trash2 className="h-3.5 w-3.5" /></button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* 5. FOOD DIARY (WHAT I EAT IN A DAY) */}
            {subView === 'food' && (
              <div className={`rounded-2xl border p-4 space-y-3 ${cardBg}`}>
                <div className="flex items-center justify-between">
                  <h2 className="text-sm font-extrabold text-amber-600">🍱 Daily Food Diary</h2>
                  <input type="date" value={foodDateView} onChange={(e) => setFoodDateView(e.target.value)} className="rounded-xl border border-slate-200 bg-transparent px-2.5 py-1 text-xs font-bold" />
                </div>

                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    if (!foodForm.food.trim()) return;
                    if (foodForm.id) setFoodDiary((p) => p.map((f) => (f.id === foodForm.id ? foodForm : f)));
                    else setFoodDiary((p) => [{ ...foodForm, id: 'fd_' + Date.now(), date: foodDateView }, ...p]);
                    setFoodForm({ id: null, date: foodDateView, meal: 'Breakfast', food: '', quantity: '', time: '08:30', description: '' });
                  }}
                  className="space-y-2"
                >
                  <div className="grid grid-cols-2 gap-2">
                    <select value={foodForm.meal} onChange={(e) => setFoodForm({ ...foodForm, meal: e.target.value })} className="rounded-xl border border-slate-200 bg-transparent px-2.5 py-2 text-xs font-bold">
                      {['Breakfast', 'Mid-morning snack', 'Lunch', 'Evening snack', 'Dinner', 'Other meals'].map((m) => (
                        <option key={m} value={m} className="text-slate-900">{m}</option>
                      ))}
                    </select>
                    <input type="time" value={foodForm.time} onChange={(e) => setFoodForm({ ...foodForm, time: e.target.value })} className="rounded-xl border border-slate-200 bg-transparent px-2.5 py-2 text-xs font-bold" />
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    <input type="text" placeholder="Food name (e.g., Dosa + Guava)" value={foodForm.food} onChange={(e) => setFoodForm({ ...foodForm, food: e.target.value })} className="rounded-xl border border-slate-200 bg-transparent px-3 py-2 text-xs" required />
                    <input type="text" placeholder="Quantity (e.g., 2 dosas, 1 cup)" value={foodForm.quantity} onChange={(e) => setFoodForm({ ...foodForm, quantity: e.target.value })} className="rounded-xl border border-slate-200 bg-transparent px-3 py-2 text-xs" />
                  </div>
                  <button type="submit" className="w-full rounded-xl bg-amber-500 py-2 text-xs font-extrabold text-white">
                    {foodForm.id ? 'Save Meal Edit' : '+ Add to Food Timeline'}
                  </button>
                </form>

                <div className="space-y-2">
                  {foodDiary.filter((f) => f.date === foodDateView).map((f) => (
                    <div key={f.id} className="flex items-center justify-between rounded-xl bg-amber-50/60 dark:bg-slate-800 p-3 text-xs">
                      <div>
                        <span className="rounded-full bg-amber-500 px-2 py-0.5 text-[10px] font-bold text-white">{f.meal} • {f.time}</span>
                        <p className="mt-1 font-extrabold">{f.food} <span className="font-normal text-slate-500">({f.quantity})</span></p>
                      </div>
                      <div className="flex gap-2">
                        <button onClick={() => setFoodForm(f)} className="text-indigo-600"><Edit3 className="h-3.5 w-3.5" /></button>
                        <button onClick={() => setFoodDiary((p) => p.filter((x) => x.id !== f.id))} className="text-rose-500"><Trash2 className="h-3.5 w-3.5" /></button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* 6. WATER INTAKE (3-HOUR SCHEDULE: 8 AM - 11 PM) */}
            {subView === 'water' && (
              <div className={`rounded-2xl border p-4 space-y-3 ${cardBg}`}>
                <div className="flex items-center justify-between">
                  <div>
                    <h2 className="text-sm font-extrabold text-cyan-600">💧 3-Hour Water Reminder Schedule</h2>
                    <p className="text-[11px] text-slate-500">8:00 AM – 11:00 PM (Silent midnight to 8 AM)</p>
                  </div>
                  <button
                    onClick={() => setWaterSchedule((p) => ({ ...p, enabled: !p.enabled }))}
                    className={`rounded-full px-3 py-1 text-xs font-extrabold ${waterSchedule.enabled ? 'bg-cyan-600 text-white' : 'bg-slate-200 text-slate-700'}`}
                  >
                    {waterSchedule.enabled ? 'ON' : 'OFF'}
                  </button>
                </div>

                <div className="flex flex-wrap gap-1.5">
                  {waterSchedule.times.map((t) => (
                    <span key={t} className="rounded-full bg-cyan-50 px-3 py-1 text-xs font-extrabold text-cyan-900">⏰ {t}</span>
                  ))}
                </div>

                <div className="flex items-center justify-between rounded-xl bg-cyan-50/70 dark:bg-slate-800 p-3 text-xs">
                  <div>
                    <p className="font-extrabold">Today: {todayWater} / {profile.waterGoal} ml</p>
                    <input
                      type="number"
                      value={profile.waterGoal}
                      onChange={(e) => setProfile((p) => ({ ...p, waterGoal: Number(e.target.value) }))}
                      className="mt-1 w-24 rounded border border-cyan-300 bg-white px-2 py-0.5 font-bold text-slate-900"
                    />
                  </div>
                  <div className="flex gap-1.5">
                    <button onClick={() => setWaterLogs((p) => ({ ...p, [todayStr]: (p[todayStr] || 0) + 250 }))} className="rounded-xl bg-cyan-600 px-3 py-2 font-extrabold text-white">+250ml</button>
                    <button onClick={() => setWaterLogs((p) => ({ ...p, [todayStr]: (p[todayStr] || 0) + 500 }))} className="rounded-xl bg-cyan-100 px-3 py-2 font-extrabold text-cyan-900">+500ml</button>
                  </div>
                </div>
              </div>
            )}

            {/* 7. WELLNESS (2X/WEEK EXERCISE + SELF-CARE + CYCLE TILE) */}
            {subView === 'wellness' && (
              <div className="space-y-4">
                <div className={`rounded-2xl border p-4 space-y-3 ${cardBg}`}>
                  <div className="flex items-center justify-between">
                    <h2 className="text-sm font-extrabold text-rose-600">🧘‍♀️ Exercise Tracker (Target: 2x / Week)</h2>
                    <button
                      onClick={() => setExerciseLogs((p) => [{ id: 'ex_' + Date.now(), date: todayStr, activity: 'Workout / Walk', duration: '30 mins', completed: true }, ...p])}
                      className="rounded-xl bg-rose-600 px-3 py-1.5 text-xs font-extrabold text-white"
                    >
                      + Log Workout
                    </button>
                  </div>
                  {exerciseLogs.map((ex) => (
                    <div key={ex.id} className="flex justify-between rounded-xl bg-rose-50/50 dark:bg-slate-800 px-3 py-2 text-xs">
                      <span>✅ {ex.activity} ({ex.duration})</span>
                      <span className="text-slate-500">{ex.date}</span>
                    </div>
                  ))}
                </div>

                {/* Discreet Menstrual Cycle Logger */}
                <div className={`rounded-2xl border border-pink-200 p-4 space-y-2 ${cardBg}`}>
                  <h3 className="text-sm font-extrabold text-pink-600">🌸 Menstrual Cycle Dates (Since Aug 2025)</h3>
                  <form
                    onSubmit={(e) => {
                      e.preventDefault();
                      setCycleLogs((p) => [{ id: 'cy_' + Date.now(), startDate: cycleDateInput, note: cycleNoteInput || 'Cycle Start' }, ...p]);
                      setCycleNoteInput('');
                    }}
                    className="flex gap-2"
                  >
                    <input type="date" min="2025-08-01" value={cycleDateInput} onChange={(e) => setCycleDateInput(e.target.value)} className="rounded-xl border border-pink-200 bg-transparent px-2.5 py-2 text-xs font-bold" />
                    <input type="text" placeholder="Note" value={cycleNoteInput} onChange={(e) => setCycleNoteInput(e.target.value)} className="flex-1 rounded-xl border border-pink-200 bg-transparent px-2.5 py-2 text-xs" />
                    <button type="submit" className="rounded-xl bg-pink-600 px-3 py-2 text-xs font-extrabold text-white">+ Log</button>
                  </form>
                  {cycleLogs.map((c) => (
                    <div key={c.id} className="flex justify-between rounded-lg bg-pink-50/60 dark:bg-slate-800 px-3 py-1.5 text-xs">
                      <span><b>{c.startDate}</b> — {c.note}</span>
                      <button onClick={() => setCycleLogs((p) => p.filter((x) => x.id !== c.id))} className="text-rose-500">×</button>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}

        {/* =========================================================
            TAB 5: PROFILE (PRIVATE BOOK JOURNAL, 2027 VISION BOARD, SOMEDAY, TIMELINE & THEME SETTINGS)
           ========================================================= */}
        {mainTab === 'PROFILE' && (
          <div className="space-y-4">
            <div className="flex gap-1.5 overflow-x-auto pb-1">
              {[
                { id: 'journal', label: '📖 Book Journal' },
                { id: 'vision', label: '✨ 2027 Vision Board' },
                { id: 'someday', label: '🌈 Someday List' },
                { id: 'timeline', label: '🛤️ Life Timeline' },
                { id: 'settings', label: '🎨 Theme & PIN' }
              ].map((t) => (
                <button
                  key={t.id}
                  onClick={() => setSubView(t.id)}
                  className={`whitespace-nowrap rounded-full px-3.5 py-2 text-xs font-extrabold ${
                    (subView === 'main' ? 'journal' : subView) === t.id ? theme.accentBtn : theme.pillActive
                  }`}
                >
                  {t.label}
                </button>
              ))}
            </div>

            {/* 1. PRIVATE RULED BOOK JOURNAL (SALTED SHA-256 PIN LOCK) */}
            {(subView === 'main' || subView === 'journal') && (
              <>
                {profile.pinHash && !journalUnlocked ? (
                  <form
                    onSubmit={async (e) => {
                      e.preventDefault();
                      const h = await hashPinWithSalt(pinAttempt, profile.pinSalt);
                      if (h === profile.pinHash) {
                        setJournalUnlocked(true);
                        setPinAttempt('');
                        setPinError('');
                      } else {
                        setPinError('Incorrect PIN.');
                        setPinAttempt('');
                      }
                    }}
                    className={`rounded-3xl border p-6 text-center shadow-md ${cardBg}`}
                  >
                    <Lock className="mx-auto mb-2 h-10 w-10 text-rose-600" />
                    <h2 className="text-base font-extrabold">Private Notebook Locked</h2>
                    <p className="text-xs text-slate-500">Protected with salted SHA-256 PIN security</p>
                    <input
                      type="password"
                      maxLength={4}
                      inputMode="numeric"
                      value={pinAttempt}
                      onChange={(e) => setPinAttempt(e.target.value)}
                      placeholder="••••"
                      className="mt-4 w-40 rounded-2xl border border-rose-300 bg-transparent py-2.5 text-center text-2xl font-extrabold tracking-[0.4em]"
                    />
                    {pinError && <p className="mt-2 text-xs font-bold text-rose-500">{pinError}</p>}
                    <button type="submit" className="mt-4 block w-full rounded-2xl bg-rose-600 py-3 text-xs font-extrabold text-white">
                      Unlock Personal Diary
                    </button>
                  </form>
                ) : (
                  <div className="overflow-hidden rounded-3xl border-2 border-amber-900/20 bg-[#FFFDF7] text-slate-800 shadow-xl">
                    {/* Customisable Book Cover Header */}
                    <div
                      className={`flex items-center justify-between px-5 py-4 text-white ${
                        bookCover === 'lavender'
                          ? 'bg-gradient-to-r from-purple-800 to-indigo-700'
                          : bookCover === 'emerald'
                          ? 'bg-gradient-to-r from-emerald-800 to-teal-700'
                          : 'bg-gradient-to-r from-[#6B2D38] to-[#9E4252]'
                      }`}
                    >
                      <div className="flex items-center gap-2.5">
                        <BookHeart className="h-6 w-6 text-amber-200" />
                        <div>
                          <h2 className="font-serif text-base font-bold">{profile.name}’s Private Diary</h2>
                          <p className="text-[10px] text-white/80">Cover & Paper Customisable</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <select value={bookCover} onChange={(e) => setBookCover(e.target.value)} className="rounded-lg bg-white/20 px-2 py-1 text-[10px] font-bold text-white">
                          <option value="rose" className="text-slate-900">Rose Cover</option>
                          <option value="lavender" className="text-slate-900">Lavender Cover</option>
                          <option value="emerald" className="text-slate-900">Emerald Cover</option>
                        </select>
                        <select value={paperStyle} onChange={(e) => setPaperStyle(e.target.value)} className="rounded-lg bg-white/20 px-2 py-1 text-[10px] font-bold text-white">
                          <option value="lined" className="text-slate-900">Lined Paper</option>
                          <option value="dotted" className="text-slate-900">Dotted Paper</option>
                          <option value="plain" className="text-slate-900">Cream Plain</option>
                        </select>
                        {profile.pinHash && (
                          <button onClick={() => setJournalUnlocked(false)} className="rounded-lg bg-white/20 p-1.5">
                            <Lock className="h-3.5 w-3.5" />
                          </button>
                        )}
                      </div>
                    </div>

                    {/* Paper Page Form */}
                    <form
                      onSubmit={(e) => {
                        e.preventDefault();
                        if (!journalForm.content.trim()) return;
                        if (journalForm.id) setJournalEntries((p) => p.map((j) => (j.id === journalForm.id ? journalForm : j)));
                        else setJournalEntries((p) => [{ ...journalForm, id: 'j_' + Date.now() }, ...p]);
                        setJournalForm({ id: null, date: todayStr, title: '', content: '', mood: '😊 Happy' });
                      }}
                      className="relative border-b border-amber-200 pl-10 pr-5 py-4 space-y-2.5"
                      style={{
                        backgroundImage:
                          paperStyle === 'lined'
                            ? 'repeating-linear-gradient(transparent, transparent 27px, #E5E7EB 28px)'
                            : paperStyle === 'dotted'
                            ? 'radial-gradient(#CBD5E1 1px, transparent 1px)'
                            : 'none',
                        backgroundSize: paperStyle === 'dotted' ? '16px 16px' : 'auto'
                      }}
                    >
                      <div className="absolute top-0 bottom-0 left-7 w-[1.5px] bg-rose-400/70" />
                      <div className="flex justify-between text-[11px] font-serif italic text-rose-800">
                        <span>Page Date: {journalForm.date}</span>
                        <span>{journalForm.id ? '✏️ Editing Page' : 'New Page'}</span>
                      </div>
                      <input
                        type="text"
                        placeholder="Entry Title..."
                        value={journalForm.title}
                        onChange={(e) => setJournalForm({ ...journalForm, title: e.target.value })}
                        className="w-full bg-transparent font-serif text-sm font-bold text-slate-900 outline-none"
                      />
                      <textarea
                        rows="4"
                        placeholder="Write your thoughts on this page..."
                        value={journalForm.content}
                        onChange={(e) => setJournalForm({ ...journalForm, content: e.target.value })}
                        className="w-full bg-transparent font-serif text-xs leading-[28px] text-slate-800 outline-none"
                        required
                      />
                      <div className="flex flex-wrap gap-1.5">
                        {moodOptions.map((m, i) => {
                          const lbl = `${m.emoji} ${m.label}`;
                          return (
                            <button
                              key={i}
                              type="button"
                              onClick={() => setJournalForm({ ...journalForm, mood: lbl })}
                              className={`rounded-full px-2.5 py-1 text-xs font-bold ${journalForm.mood === lbl ? 'bg-rose-700 text-white' : 'bg-amber-100 text-slate-800'}`}
                            >
                              {lbl}
                            </button>
                          );
                        })}
                      </div>
                      <button type="submit" className="w-full rounded-xl bg-rose-700 py-2.5 text-xs font-extrabold text-white">
                        {journalForm.id ? 'Update Page' : 'Save Page'}
                      </button>
                    </form>

                    {/* Search & Past Pages */}
                    <div className="p-4 space-y-3">
                      <input
                        type="text"
                        placeholder="🔍 Search diary pages..."
                        value={journalSearch}
                        onChange={(e) => setJournalSearch(e.target.value)}
                        className="w-full rounded-xl border border-amber-200 bg-white px-3 py-1.5 text-xs outline-none"
                      />
                      {journalEntries
                        .filter((j) => `${j.title} ${j.content}`.toLowerCase().includes(journalSearch.toLowerCase()))
                        .map((entry) => (
                          <div key={entry.id} className="relative rounded-2xl border border-amber-200/70 bg-white/80 pl-8 pr-4 py-3 text-xs">
                            <div className="absolute top-0 bottom-0 left-5 w-[1.5px] bg-rose-300" />
                            <div className="flex items-center justify-between">
                              <span className="font-serif font-bold text-rose-900">{entry.date} — {entry.title}</span>
                              <div className="flex items-center gap-2">
                                <span className="rounded-full bg-amber-100 px-2 py-0.5 text-[10px] font-bold">{entry.mood}</span>
                                <button onClick={() => setJournalForm(entry)} className="text-indigo-600"><Edit3 className="h-3.5 w-3.5" /></button>
                                <button onClick={() => { if (window.confirm('Delete page?')) setJournalEntries((p) => p.filter((x) => x.id !== entry.id)); }} className="text-rose-500"><Trash2 className="h-3.5 w-3.5" /></button>
                              </div>
                            </div>
                            <p className="mt-1.5 font-serif leading-relaxed">{entry.content}</p>
                          </div>
                        ))}
                    </div>
                  </div>
                )}
              </>
            )}

            {/* 2. VISION BOARD 2027 + YEAR-END REVIEW */}
            {subView === 'vision' && (
              <div className={`rounded-2xl border p-4 space-y-3 ${cardBg}`}>
                <div className="flex items-center justify-between">
                  <h2 className="text-base font-extrabold text-purple-600">✨ Vision Board — 2027</h2>
                  <span className="rounded-full bg-purple-100 px-3 py-1 text-xs font-extrabold text-purple-900">
                    {visionGoals.filter((g) => g.completed).length}/{visionGoals.length} Achieved
                  </span>
                </div>

                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    if (!visionForm.title.trim()) return;
                    setVisionGoals((p) => [...p, { ...visionForm, id: 'vg_' + Date.now(), completed: false }]);
                    setVisionForm({ id: null, title: '', category: 'Education', targetDate: '2027-12-31', quote: '' });
                  }}
                  className="space-y-2"
                >
                  <input type="text" placeholder="2027 Goal or Dream" value={visionForm.title} onChange={(e) => setVisionForm({ ...visionForm, title: e.target.value })} className="w-full rounded-xl border border-slate-200 bg-transparent px-3 py-2 text-xs" required />
                  <div className="grid grid-cols-2 gap-2">
                    <select value={visionForm.category} onChange={(e) => setVisionForm({ ...visionForm, category: e.target.value })} className="rounded-xl border border-slate-200 bg-transparent px-2.5 py-2 text-xs">
                      {['Education', 'UPSC', 'Career', 'Internship', 'Health & Fitness', 'Financial Goals', 'Travel', 'Personal Dreams'].map((c) => (
                        <option key={c} value={c} className="text-slate-900">{c}</option>
                      ))}
                    </select>
                    <input type="text" placeholder="Motivational quote" value={visionForm.quote} onChange={(e) => setVisionForm({ ...visionForm, quote: e.target.value })} className="rounded-xl border border-slate-200 bg-transparent px-3 py-2 text-xs" />
                  </div>
                  <button type="submit" className={`w-full rounded-xl py-2 text-xs font-extrabold ${theme.accentBtn}`}>+ Pin to 2027 Vision Board</button>
                </form>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                  {visionGoals.map((g) => (
                    <div key={g.id} className="rounded-2xl border border-purple-200 bg-gradient-to-br from-purple-50 to-pink-50 dark:from-slate-800 dark:to-slate-900 p-4 text-xs">
                      <div className="flex justify-between">
                        <span className="rounded-full bg-purple-600 px-2.5 py-0.5 text-[10px] font-bold text-white">{g.category}</span>
                        <button onClick={() => setVisionGoals((p) => p.filter((x) => x.id !== g.id))} className="text-rose-500">×</button>
                      </div>
                      <p className={`mt-2 text-sm font-extrabold ${g.completed ? 'line-through text-emerald-700' : ''}`}>{g.title}</p>
                      {g.quote && <p className="mt-1 italic text-slate-600 dark:text-slate-300">“{g.quote}”</p>}
                      <button
                        onClick={() => setVisionGoals((p) => p.map((x) => (x.id === g.id ? { ...x, completed: !x.completed } : x)))}
                        className={`mt-3 w-full rounded-xl py-1.5 font-extrabold ${g.completed ? 'bg-emerald-600 text-white' : 'bg-white text-purple-900'}`}
                      >
                        {g.completed ? 'Achieved in 2027 🎉' : 'Mark Achieved'}
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* 3. SOMEDAY WISH LIST */}
            {subView === 'someday' && (
              <div className={`rounded-2xl border p-4 space-y-3 ${cardBg}`}>
                <h2 className="text-sm font-extrabold text-pink-600">🌈 Someday — Dreams & Wish List</h2>
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    if (!somedayForm.title.trim()) return;
                    setSomedayItems((p) => [...p, { ...somedayForm, id: 'sd_' + Date.now() }]);
                    setSomedayForm({ id: null, title: '', category: 'Places I want to visit', notes: '' });
                  }}
                  className="space-y-2"
                >
                  <input type="text" placeholder="Dream, book, skill, or place..." value={somedayForm.title} onChange={(e) => setSomedayForm({ ...somedayForm, title: e.target.value })} className="w-full rounded-xl border border-slate-200 bg-transparent px-3 py-2 text-xs" required />
                  <div className="flex gap-2">
                    <select value={somedayForm.category} onChange={(e) => setSomedayForm({ ...somedayForm, category: e.target.value })} className="flex-1 rounded-xl border border-slate-200 bg-transparent px-2.5 py-2 text-xs">
                      {['Places I want to visit', 'Books I want to read', 'Skills I want to learn', 'Things I want to buy', 'Experiences I want to have', 'Career aspirations'].map((c) => (
                        <option key={c} value={c} className="text-slate-900">{c}</option>
                      ))}
                    </select>
                    <button type="submit" className="rounded-xl bg-pink-600 px-3.5 py-2 text-xs font-extrabold text-white">+ Save</button>
                  </div>
                </form>

                {somedayItems.map((item) => (
                  <div key={item.id} className="flex items-center justify-between rounded-xl bg-pink-50/60 dark:bg-slate-800 p-3 text-xs">
                    <div>
                      <span className="text-[10px] font-bold text-pink-600">{item.category}</span>
                      <p className="font-extrabold">{item.title}</p>
                    </div>
                    <button
                      onClick={() => {
                        setVisionGoals((p) => [...p, { id: 'vg_' + Date.now(), title: item.title, category: 'Personal Dreams', targetDate: '2027-12-31', quote: '', completed: false }]);
                        setSubView('vision');
                      }}
                      className="rounded-lg bg-purple-600 px-2.5 py-1 text-[10px] font-bold text-white"
                    >
                      Move to 2027 Vision →
                    </button>
                  </div>
                ))}
              </div>
            )}

            {/* 4. LIFE TIMELINE — MY JOURNEY */}
            {subView === 'timeline' && (
              <div className={`rounded-2xl border p-4 space-y-3 ${cardBg}`}>
                <h2 className="text-sm font-extrabold text-indigo-600">🛤️ Life Timeline — My Journey</h2>
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    if (!timelineForm.title.trim()) return;
                    setTimelineMilestones((p) => [{ ...timelineForm, id: 'tm_' + Date.now() }, ...p]);
                    setTimelineForm({ id: null, date: todayStr, category: 'Academic achievements', title: '', description: '' });
                  }}
                  className="space-y-2"
                >
                  <div className="grid grid-cols-2 gap-2">
                    <input type="date" value={timelineForm.date} onChange={(e) => setTimelineForm({ ...timelineForm, date: e.target.value })} className="rounded-xl border border-slate-200 bg-transparent px-3 py-2 text-xs font-bold" />
                    <select value={timelineForm.category} onChange={(e) => setTimelineForm({ ...timelineForm, category: e.target.value })} className="rounded-xl border border-slate-200 bg-transparent px-2.5 py-2 text-xs">
                      {['Academic achievements', 'Certificates', 'Internships', 'Competitions', 'College memories', 'Personal achievements'].map((c) => (
                        <option key={c} value={c} className="text-slate-900">{c}</option>
                      ))}
                    </select>
                  </div>
                  <input type="text" placeholder="Milestone title" value={timelineForm.title} onChange={(e) => setTimelineForm({ ...timelineForm, title: e.target.value })} className="w-full rounded-xl border border-slate-200 bg-transparent px-3 py-2 text-xs" required />
                  <button type="submit" className="w-full rounded-xl bg-indigo-600 py-2 text-xs font-extrabold text-white">+ Add Milestone</button>
                </form>

                <div className="space-y-2 border-l-2 border-indigo-400 pl-4 ml-2">
                  {[...timelineMilestones]
                    .sort((a, b) => new Date(b.date) - new Date(a.date))
                    .map((m) => (
                      <div key={m.id} className="rounded-xl bg-indigo-50/50 dark:bg-slate-800 p-3 text-xs">
                        <span className="text-[10px] font-extrabold text-indigo-600">{m.date} • {m.category}</span>
                        <p className="font-extrabold mt-0.5">{m.title}</p>
                        {m.description && <p className="text-slate-500 mt-0.5">{m.description}</p>}
                      </div>
                    ))}
                </div>
              </div>
            )}

            {/* 5. THEME STUDIO, SALTED PIN SECURITY & DATA BACKUP */}
            {subView === 'settings' && (
              <div className={`rounded-3xl border p-5 space-y-4 ${cardBg}`}>
                <h2 className="text-base font-extrabold text-purple-600">🎨 Themes, Fonts & Security</h2>

                <div className="space-y-2 text-xs">
                  <p className="font-bold">Pastel Colour Palette:</p>
                  <div className="grid grid-cols-2 gap-2">
                    {Object.entries(PASTEL_THEMES).map(([k, val]) => (
                      <button
                        key={k}
                        onClick={() => setThemeKey(k)}
                        className={`rounded-xl border p-2.5 font-extrabold ${themeKey === k ? 'border-purple-600 bg-purple-50 text-purple-900' : 'border-slate-200'}`}
                      >
                        {val.name}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="flex gap-2 text-xs">
                  {['sans', 'serif', 'mono'].map((f) => (
                    <button key={f} onClick={() => setFontStyle(f)} className={`flex-1 rounded-xl py-2 font-bold capitalize ${fontStyle === f ? theme.accentBtn : 'bg-slate-100 text-slate-800'}`}>
                      {f} Font
                    </button>
                  ))}
                </div>

                {/* Salted SHA-256 PIN Setup */}
                <div className="rounded-2xl bg-rose-50/70 dark:bg-slate-800 p-3.5 space-y-2 text-xs">
                  <p className="font-extrabold text-rose-700">🔒 Salted SHA-256 PIN for Private Book Journal</p>
                  <div className="flex gap-2">
                    <input
                      type="password"
                      maxLength={4}
                      inputMode="numeric"
                      placeholder="New 4-digit PIN"
                      value={pinSetupInput}
                      onChange={(e) => setPinSetupInput(e.target.value.replace(/\D/g, '').slice(0, 4))}
                      className="flex-1 rounded-xl border border-rose-200 bg-white px-3 py-2 text-center font-extrabold text-slate-900"
                    />
                    <button
                      type="button"
                      onClick={async () => {
                        if (pinSetupInput.length !== 4) return;
                        const salt = String(Date.now());
                        const hash = await hashPinWithSalt(pinSetupInput, salt);
                        setProfile((p) => ({ ...p, pinHash: hash, pinSalt: salt }));
                        setPinSetupInput('');
                        setJournalUnlocked(false);
                        alert('Journal PIN saved securely with SHA-256 salted hash!');
                      }}
                      className="rounded-xl bg-rose-600 px-4 py-2 font-extrabold text-white"
                    >
                      Set PIN
                    </button>
                  </div>
                </div>

                {/* Editable Name & Briefing Time */}
                <div className="grid grid-cols-2 gap-2 text-xs">
                  <div>
                    <label className="font-bold text-slate-500">Your Name</label>
                    <input type="text" value={profile.name} onChange={(e) => setProfile((p) => ({ ...p, name: e.target.value }))} className="mt-1 w-full rounded-xl border border-slate-200 bg-transparent px-3 py-2 font-bold" />
                  </div>
                  <div>
                    <label className="font-bold text-slate-500">Daily College Briefing</label>
                    <input type="time" value={profile.morningBriefingTime} onChange={(e) => setProfile((p) => ({ ...p, morningBriefingTime: e.target.value }))} className="mt-1 w-full rounded-xl border border-slate-200 bg-transparent px-3 py-2 font-bold" />
                  </div>
                </div>

                {/* Export Backup */}
                <button
                  onClick={() => {
                    const blob = new Blob([JSON.stringify(localStorage, null, 2)], { type: 'application/json' });
                    const a = document.createElement('a');
                    a.href = URL.createObjectURL(blob);
                    a.download = `OviVerse_Full_Backup_${todayStr}.json`;
                    a.click();
                  }}
                  className="flex w-full items-center justify-center gap-2 rounded-xl bg-emerald-600 py-2.5 text-xs font-extrabold text-white"
                >
                  <Download className="h-4 w-4" /> Export Full Data Backup (JSON)
                </button>
              </div>
            )}
          </div>
        )}
      </main>

      {/* FLOATING UNIVERSAL QUICK ADD (+) BUTTON */}
      <button
        onClick={() => setShowQuickAdd(true)}
        className={`fixed bottom-20 right-4 z-30 flex h-13 w-13 items-center justify-center rounded-full ${theme.accentBtn} shadow-lg active:scale-90 transition`}
        title="Quick Add"
      >
        <Plus className="h-6 w-6" />
      </button>

      {/* QUICK ADD MODAL */}
      {showQuickAdd && (
        <div className="fixed inset-0 z-40 flex items-end sm:items-center justify-center bg-black/50 p-4">
          <div className={`w-full max-w-md rounded-3xl p-5 shadow-xl ${darkMode ? 'bg-slate-900 text-white' : 'bg-white text-slate-900'}`}>
            <div className="flex items-center justify-between">
              <h3 className="text-base font-extrabold text-purple-600">⚡ Universal Quick Add</h3>
              <button onClick={() => setShowQuickAdd(false)}><X className="h-5 w-5 text-slate-400" /></button>
            </div>
            <div className="mt-3 flex flex-wrap gap-1.5 text-xs font-bold">
              {[
                { id: 'task', label: 'Task' },
                { id: 'note', label: 'Note' },
                { id: 'expense', label: 'Expense (₹)' },
                { id: 'income', label: 'Income (₹)' },
                { id: 'food', label: 'Food Entry' },
                { id: 'reminder', label: 'Reminder' }
              ].map((q) => (
                <button key={q.id} onClick={() => setQuickAddType(q.id)} className={`rounded-full px-3 py-1 ${quickAddType === q.id ? theme.accentBtn : theme.pillActive}`}>
                  {q.label}
                </button>
              ))}
            </div>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                if (!quickAddTitle.trim()) return;
                if (quickAddType === 'task') setDailyTodos((p) => [{ id: 't_' + Date.now(), title: quickAddTitle, priority: 'Medium', done: false }, ...p]);
                if (quickAddType === 'note') setNotes((p) => [{ id: 'n_' + Date.now(), title: quickAddTitle, category: 'Quick', content: quickAddExtra, pinned: false, date: todayStr }, ...p]);
                if (quickAddType === 'expense') {
                  const amt = Number(quickAddExtra) || 0;
                  setCashBalance((c) => Math.max(0, Number(c) - amt));
                  setTransactions((p) => [{ id: 'tx_' + Date.now(), kind: 'expense', account: 'cash', category: 'Other Expenses', amount: amt, description: quickAddTitle, date: todayStr }, ...p]);
                }
                if (quickAddType === 'income') {
                  const amt = Number(quickAddExtra) || 0;
                  setCashBalance((c) => Number(c) + amt);
                  setTransactions((p) => [{ id: 'tx_' + Date.now(), kind: 'income', account: 'cash', category: 'Money from Parents', amount: amt, description: quickAddTitle, date: todayStr }, ...p]);
                }
                if (quickAddType === 'food') setFoodDiary((p) => [{ id: 'fd_' + Date.now(), date: todayStr, meal: 'Other meals', food: quickAddTitle, quantity: quickAddExtra || '1 serving', time: getISTTimeHHMM(), description: '' }, ...p]);
                if (quickAddType === 'reminder') setAlarms((p) => [...p, { id: 'al_' + Date.now(), title: quickAddTitle, date: todayStr, time: quickAddExtra || '18:00', repeat: 'Once', active: true }]);
                setQuickAddTitle('');
                setQuickAddExtra('');
                setShowQuickAdd(false);
              }}
              className="mt-3 space-y-2.5"
            >
              <input type="text" placeholder="Title / Food / Description..." value={quickAddTitle} onChange={(e) => setQuickAddTitle(e.target.value)} className="w-full rounded-xl border border-slate-200 bg-transparent px-3 py-2.5 text-xs" required />
              <input
                type="text"
                placeholder={quickAddType === 'expense' || quickAddType === 'income' ? 'Amount in ₹' : quickAddType === 'reminder' ? 'Time (HH:MM e.g. 18:00)' : 'Optional detail / quantity'}
                value={quickAddExtra}
                onChange={(e) => setQuickAddExtra(e.target.value)}
                className="w-full rounded-xl border border-slate-200 bg-transparent px-3 py-2.5 text-xs"
              />
              <button type="submit" className={`w-full rounded-2xl py-3 text-xs font-extrabold ${theme.accentBtn}`}>
                Save Instantly
              </button>
            </form>
          </div>
        </div>
      )}

      {/* VIRTUAL COMPANION DRESS-UP & EDITABLE NAME MODAL */}
      {showCompanionModal && (
        <div className="fixed inset-0 z-40 flex items-end sm:items-center justify-center bg-black/50 p-4">
          <div className={`w-full max-w-md rounded-3xl p-5 space-y-3 shadow-xl ${darkMode ? 'bg-slate-900 text-white' : 'bg-white text-slate-900'}`}>
            <div className="flex items-center justify-between">
              <h3 className="text-base font-extrabold text-purple-600">🎀 Customize Your Virtual Companion</h3>
              <button onClick={() => setShowCompanionModal(false)}><X className="h-5 w-5 text-slate-400" /></button>
            </div>
            <div className="space-y-2 text-xs">
              <label className="font-bold text-slate-500">Companion Name (Editable):</label>
              <input type="text" value={companion.name} onChange={(e) => setCompanion({ ...companion, name: e.target.value })} className="w-full rounded-xl border border-purple-200 bg-transparent px-3 py-2 font-extrabold" />
              <div className="grid grid-cols-2 gap-2 pt-1">
                <select value={companion.character} onChange={(e) => setCompanion({ ...companion, character: e.target.value })} className="rounded-xl border border-slate-200 bg-transparent px-2.5 py-2 font-bold">
                  <option value="🐰 Bunny Scholar" className="text-slate-900">🐰 Bunny Scholar</option>
                  <option value="🐱 Pastel Kitty" className="text-slate-900">🐱 Pastel Kitty</option>
                  <option value="👧 Chibi Student" className="text-slate-900">👧 Chibi Student</option>
                  <option value="🧸 Cozy Bear" className="text-slate-900">🧸 Cozy Bear</option>
                </select>
                <select value={companion.hair} onChange={(e) => setCompanion({ ...companion, hair: e.target.value })} className="rounded-xl border border-slate-200 bg-transparent px-2.5 py-2 font-bold">
                  <option value="🎀 Pastel Ribbon" className="text-slate-900">🎀 Pastel Ribbon</option>
                  <option value="🌸 Sakura Clip" className="text-slate-900">🌸 Sakura Clip</option>
                  <option value="👑 Gold Tiara" className="text-slate-900">👑 Gold Tiara</option>
                </select>
                <select value={companion.outfit} onChange={(e) => setCompanion({ ...companion, outfit: e.target.value })} className="rounded-xl border border-slate-200 bg-transparent px-2.5 py-2 font-bold">
                  <option value="👗 Lavender Blazer" className="text-slate-900">👗 Lavender Blazer</option>
                  <option value="👚 Baby Pink Cardigan" className="text-slate-900">👚 Baby Pink Cardigan</option>
                  <option value="🎓 Convocation Gown" className="text-slate-900">🎓 Convocation Gown</option>
                </select>
                <select value={companion.room} onChange={(e) => setCompanion({ ...companion, room: e.target.value })} className="rounded-xl border border-slate-200 bg-transparent px-2.5 py-2 font-bold">
                  <option value="🌸 Pastel Study Desk" className="text-slate-900">🌸 Pastel Study Desk</option>
                  <option value="📚 Cozy Library" className="text-slate-900">📚 Cozy Library</option>
                  <option value="☁️ Cloud Loft" className="text-slate-900">☁️ Cloud Loft</option>
                </select>
              </div>
            </div>
            <button onClick={() => setShowCompanionModal(false)} className={`w-full rounded-2xl py-2.5 text-xs font-extrabold ${theme.accentBtn}`}>
              Save Look
            </button>
          </div>
        </div>
      )}

      {/* HOME WIDGET CUSTOMIZER MODAL */}
      {showWidgetEditor && (
        <div className="fixed inset-0 z-40 flex items-end sm:items-center justify-center bg-black/50 p-4">
          <div className={`w-full max-w-md rounded-3xl p-5 space-y-3 shadow-xl ${darkMode ? 'bg-slate-900 text-white' : 'bg-white text-slate-900'}`}>
            <div className="flex items-center justify-between">
              <h3 className="text-base font-extrabold text-purple-600">Arrange & Toggle Home Widgets</h3>
              <button onClick={() => setShowWidgetEditor(false)}><X className="h-5 w-5 text-slate-400" /></button>
            </div>
            <div className="max-h-80 space-y-2 overflow-y-auto text-xs">
              {widgets.map((w, idx) => (
                <div key={w.id} className="flex items-center justify-between rounded-xl bg-slate-500/5 px-3 py-2">
                  <span className="font-bold">{w.label}</span>
                  <div className="flex items-center gap-1.5">
                    <button
                      disabled={idx === 0}
                      onClick={() => {
                        const copy = [...widgets];
                        [copy[idx - 1], copy[idx]] = [copy[idx], copy[idx - 1]];
                        setWidgets(copy);
                      }}
                      className="p-1 disabled:opacity-30"
                    >
                      <ChevronUp className="h-4 w-4" />
                    </button>
                    <button
                      disabled={idx === widgets.length - 1}
                      onClick={() => {
                        const copy = [...widgets];
                        [copy[idx + 1], copy[idx]] = [copy[idx], copy[idx + 1]];
                        setWidgets(copy);
                      }}
                      className="p-1 disabled:opacity-30"
                    >
                      <ChevronDown className="h-4 w-4" />
                    </button>
                    <button
                      onClick={() => setWidgets((p) => p.map((x) => (x.id === w.id ? { ...x, visible: !x.visible } : x)))}
                      className={`rounded-lg px-2 py-1 font-bold ${w.visible ? 'bg-emerald-100 text-emerald-800' : 'bg-slate-200 text-slate-600'}`}
                    >
                      {w.visible ? 'Shown' : 'Hidden'}
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* UNIVERSAL SEARCH MODAL */}
      {showSearchModal && (
        <div className="fixed inset-0 z-40 flex items-start justify-center bg-black/50 p-4 pt-16">
          <div className={`w-full max-w-md rounded-3xl p-5 space-y-3 shadow-xl ${darkMode ? 'bg-slate-900 text-white' : 'bg-white text-slate-900'}`}>
            <div className="flex items-center gap-2">
              <Search className="h-4 w-4 text-purple-600" />
              <input
                type="text"
                autoFocus
                placeholder="Search timetable, components, UPSC, notes, finance..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="flex-1 bg-transparent text-xs font-bold outline-none"
              />
              <button onClick={() => setShowSearchModal(false)}><X className="h-5 w-5 text-slate-400" /></button>
            </div>
            <div className="max-h-72 space-y-2 overflow-y-auto text-xs">
              {searchResults.length === 0 ? (
                <p className="py-4 text-center text-slate-400">{searchQuery ? 'No matching records found.' : 'Type a keyword to search across your entire app.'}</p>
              ) : (
                searchResults.map((r, i) => (
                  <button
                    key={i}
                    onClick={() => {
                      r.nav();
                      setShowSearchModal(false);
                    }}
                    className="block w-full rounded-xl bg-purple-50/60 dark:bg-slate-800 p-3 text-left"
                  >
                    <span className="rounded bg-purple-600 px-2 py-0.5 text-[9px] font-bold text-white">{r.cat}</span>
                    <p className="mt-1 font-extrabold">{r.title}</p>
                    <p className="text-[10px] text-slate-500">{r.sub}</p>
                  </button>
                ))
              )}
            </div>
          </div>
        </div>
      )}

      {/* NOTIFICATION CENTRE DRAWER */}
      {showNotifDrawer && (
        <div className="fixed inset-0 z-40 flex items-end sm:items-center justify-center bg-black/50 p-4">
          <div className={`w-full max-w-md rounded-3xl p-5 space-y-3 shadow-xl ${darkMode ? 'bg-slate-900 text-white' : 'bg-white text-slate-900'}`}>
            <div className="flex items-center justify-between">
              <h3 className="text-base font-extrabold text-pink-600">🔔 Smart Notification Centre</h3>
              <button onClick={() => setShowNotifDrawer(false)}><X className="h-5 w-5 text-slate-400" /></button>
            </div>
            <div className="max-h-80 space-y-2 overflow-y-auto text-xs">
              {notificationsInbox.map((n) => (
                <div key={n.id} className={`rounded-xl border p-3 ${n.read ? 'opacity-60 border-slate-200' : 'border-pink-200 bg-pink-50/50 dark:bg-slate-800'}`}>
                  <div className="flex justify-between text-[10px] font-bold text-pink-600">
                    <span>{n.category} • {n.time}</span>
                    <button onClick={() => setNotificationsInbox((p) => p.map((x) => (x.id === n.id ? { ...x, read: true } : x)))}>Mark Read ✓</button>
                  </div>
                  <p className="mt-1 font-extrabold">{n.title}</p>
                  <p className="mt-0.5 text-[11px] text-slate-600 dark:text-slate-300">{n.body}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* ASK MY AI CHATBOT MODAL */}
      {showAiChat && (
        <div className="fixed inset-0 z-40 flex items-end sm:items-center justify-center bg-black/50 p-4">
          <div className={`flex h-[78vh] w-full max-w-md flex-col rounded-3xl p-4 shadow-xl ${darkMode ? 'bg-slate-900 text-white' : 'bg-white text-slate-900'}`}>
            <div className="flex items-center justify-between border-b pb-2.5 border-slate-200 dark:border-slate-800">
              <div>
                <h3 className="text-sm font-extrabold text-purple-600">✨ Ask My AI</h3>
                <div className="flex gap-2 mt-1 text-[10px]">
                  <button
                    onClick={() => setAiPermissions((p) => ({ ...p, allowFinance: !p.allowFinance }))}
                    className={`rounded px-2 py-0.5 font-bold ${aiPermissions.allowFinance ? 'bg-emerald-100 text-emerald-800' : 'bg-slate-100 text-slate-600'}`}
                  >
                    Finance: {aiPermissions.allowFinance ? 'Allowed' : 'Private'}
                  </button>
                  <button
                    onClick={() => setAiPermissions((p) => ({ ...p, allowJournal: !p.allowJournal }))}
                    className={`rounded px-2 py-0.5 font-bold ${aiPermissions.allowJournal ? 'bg-emerald-100 text-emerald-800' : 'bg-slate-100 text-slate-600'}`}
                  >
                    Journal: {aiPermissions.allowJournal ? 'Allowed' : 'Private'}
                  </button>
                </div>
              </div>
              <div className="flex gap-1">
                <button onClick={() => setAiMessages([])} className="rounded-lg bg-slate-100 px-2 py-1 text-[10px] font-bold text-slate-700">Clear</button>
                <button onClick={() => setShowAiChat(false)}><X className="h-5 w-5 text-slate-400" /></button>
              </div>
            </div>

            <div className="flex-1 space-y-2.5 overflow-y-auto py-3 text-xs">
              {aiMessages.map((m) => (
                <div key={m.id} className={`max-w-[85%] rounded-2xl px-3.5 py-2.5 whitespace-pre-line ${m.role === 'user' ? `ml-auto ${theme.accentBtn}` : 'bg-purple-50 dark:bg-slate-800'}`}>
                  {m.text}
                </div>
              ))}
            </div>

            <form onSubmit={handleAskAi} className="mt-2 flex gap-2 border-t pt-2.5 border-slate-200 dark:border-slate-800">
              <input type="text" placeholder="Ask Day Order, books to carry, UPSC, or daily plan..." value={aiInput} onChange={(e) => setAiInput(e.target.value)} className="flex-1 rounded-xl border border-slate-200 bg-transparent px-3 py-2 text-xs outline-none" />
              <button type="submit" className={`rounded-xl px-3.5 py-2 ${theme.accentBtn}`}><Send className="h-4 w-4" /></button>
            </form>
          </div>
        </div>
      )}

      {/* 5-TAB BOTTOM NAVIGATION: HOME | CALENDAR | TASKS | TRACKER | PROFILE */}
      <nav className={`fixed bottom-0 left-0 right-0 z-30 border-t px-2 py-2 backdrop-blur-md ${darkMode ? 'bg-slate-900/95 border-slate-800' : 'bg-white/95 border-purple-100'}`}>
        <div className="mx-auto flex max-w-2xl items-center justify-around">
          {[
            { id: 'HOME', label: 'HOME', icon: Home },
            { id: 'CALENDAR', label: 'CALENDAR', icon: CalendarIcon },
            { id: 'TASKS', label: 'TASKS', icon: CheckSquare },
            { id: 'TRACKER', label: 'TRACKER', icon: BarChart3 },
            { id: 'PROFILE', label: 'PROFILE', icon: User }
          ].map((tab) => {
            const Icon = tab.icon;
            const active = mainTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => { setMainTab(tab.id); setSubView('main'); }}
                className={`flex flex-col items-center rounded-2xl px-3 py-1.5 text-[10px] font-extrabold transition ${
                  active ? theme.pillActive : 'text-slate-400'
                }`}
              >
                <Icon className="h-4 w-4 mb-0.5" />
                {tab.label}
              </button>
            );
          })}
        </div>
      </nav>
    </div>
  );
}
