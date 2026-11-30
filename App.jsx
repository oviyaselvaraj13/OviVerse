import React, { useState, useEffect, useRef } from 'react';
import {
  Home, Calendar, BookOpen, Wallet, Heart, Plus, X,
  Bell, Moon, Sun, Sparkles, Droplets, Flame, Trash2,
  Send, Volume2, ArrowUpRight, ArrowDownLeft,
  Users, CheckCircle2, Download, Briefcase, Clock, AlertTriangle,
  BookHeart, Lock, Unlock, ShieldCheck, Award, Settings, ExternalLink
} from 'lucide-react';

// --- SAFE LOCALSTORAGE HOOK ---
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

// --- STELLA MARIS COLLEGE ACADEMIC CALENDAR (DEC 2026 - APR 2027) ---
const SMC_ACADEMIC_CALENDAR = {
  // December 2026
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

  // January 2027
  '2027-01-01': { dayOrder: 'Holiday', event: 'New Year' },
  '2027-01-02': { dayOrder: 'Holiday', event: 'Saturday Holiday' },
  '2027-01-03': { dayOrder: 'Holiday', event: 'Sunday' },
  '2027-01-04': { dayOrder: 'Day Order 2', event: 'College Reopens' },
  '2027-01-05': { dayOrder: 'Day Order 3', event: '' },
  '2027-01-06': { dayOrder: 'Day Order 4', event: 'Foundation Day' },
  '2027-01-07': { dayOrder: 'CA 1 Test', event: 'CA 1 Exam' },
  '2027-01-08': { dayOrder: 'CA 1 Test', event: 'CA 1 Exam' },
  '2027-01-09': { dayOrder: 'CA 1 Test', event: 'CA 1 Exam (Working Saturday)' },
  '2027-01-10': { dayOrder: 'Holiday', event: 'Sunday' },
  '2027-01-11': { dayOrder: 'CA 1 Test', event: 'CA 1 Exam' },
  '2027-01-12': { dayOrder: 'CA 1 Test', event: 'CA 1 Exam' },
  '2027-01-13': { dayOrder: 'Day Order 5', event: 'No Phone Day' },
  '2027-01-14': { dayOrder: 'Day Order 6', event: 'Pongal Celebration' },
  '2027-01-15': { dayOrder: 'Holiday', event: 'Pongal' },
  '2027-01-16': { dayOrder: 'Holiday', event: 'Thiruvalluvar Day' },
  '2027-01-17': { dayOrder: 'Holiday', event: 'Uzhavar Thirunal' },
  '2027-01-18': { dayOrder: 'Day Order 1', event: '' },
  '2027-01-19': { dayOrder: 'Day Order 2', event: 'Ethos Day' },
  '2027-01-20': { dayOrder: 'Day Order 3', event: 'Sports Day' },
  '2027-01-21': { dayOrder: 'Day Order 4', event: '' },
  '2027-01-22': { dayOrder: 'Holiday', event: 'Thai Poosam' },
  '2027-01-23': { dayOrder: 'Holiday', event: 'Saturday Holiday' },
  '2027-01-24': { dayOrder: 'Holiday', event: 'Sunday' },
  '2027-01-25': { dayOrder: 'Day Order 5', event: '' },
  '2027-01-26': { dayOrder: 'Holiday', event: 'Republic Day' },
  '2027-01-27': { dayOrder: 'Day Order 6', event: '' },
  '2027-01-28': { dayOrder: 'Day Order 1', event: 'Ethnic Day' },
  '2027-01-29': { dayOrder: 'Day Order 2', event: 'Industry Connect • Novera Spotlight' },
  '2027-01-30': { dayOrder: 'Day Order 3', event: 'Working Saturday' },
  '2027-01-31': { dayOrder: 'Holiday', event: 'Sunday' },

  // February 2027
  '2027-02-01': { dayOrder: 'Day Order 4', event: 'No Phone Day' },
  '2027-02-02': { dayOrder: 'Day Order 5', event: '' },
  '2027-02-03': { dayOrder: 'Day Order 6', event: 'Mentoring Day' },
  '2027-02-04': { dayOrder: 'Day Order 1', event: '' },
  '2027-02-05': { dayOrder: 'Day Order 2', event: '' },
  '2027-02-06': { dayOrder: 'Holiday', event: 'Retreat & Workshop III UG' },
  '2027-02-07': { dayOrder: 'Holiday', event: 'Sunday' },
  '2027-02-08': { dayOrder: 'Day Order 3', event: 'Ethos Day • Aquilae Banner Reveal' },
  '2027-02-09': { dayOrder: 'Day Order 4', event: 'Prelude To Aquilae' },
  '2027-02-10': { dayOrder: 'Day Order 5', event: 'Ash Wednesday' },
  '2027-02-11': { dayOrder: 'Day Order 6', event: 'NCC Day' },
  '2027-02-12': { dayOrder: 'Day Order 1', event: '' },
  '2027-02-13': { dayOrder: 'Day Order 2', event: 'Working Saturday • Aquilae' },
  '2027-02-14': { dayOrder: 'Holiday', event: 'Sunday' },
  '2027-02-15': { dayOrder: 'Day Order 3', event: '' },
  '2027-02-16': { dayOrder: 'Day Order 4', event: 'NSS/YRC/RRC Day' },
  '2027-02-17': { dayOrder: 'Day Order 5', event: "Students' Union Election Campaign" },
  '2027-02-18': { dayOrder: 'Day Order 6', event: 'Sports Day' },
  '2027-02-19': { dayOrder: 'Day Order 1', event: "Students' Union Elections" },
  '2027-02-20': { dayOrder: 'Holiday', event: 'College Play' },
  '2027-02-21': { dayOrder: 'Holiday', event: 'College Play (Sunday)' },
  '2027-02-22': { dayOrder: 'Day Order 2', event: '' },
  '2027-02-23': { dayOrder: 'Day Order 3', event: '' },
  '2027-02-24': { dayOrder: 'Day Order 4', event: '' },
  '2027-02-25': { dayOrder: 'CA 2 Test', event: 'CA 2 Exam' },
  '2027-02-26': { dayOrder: 'CA 2 Test', event: 'CA 2 Exam' },
  '2027-02-27': { dayOrder: 'CA 2 Test', event: 'CA 2 Exam (Working Saturday)' },
  '2027-02-28': { dayOrder: 'Holiday', event: 'Sunday' },

  // March 2027
  '2027-03-01': { dayOrder: 'CA 2 Test', event: 'CA 2 Exam' },
  '2027-03-02': { dayOrder: 'CA 2 Test', event: 'CA 2 Exam' },
  '2027-03-03': { dayOrder: 'Day Order 5', event: '' },
  '2027-03-04': { dayOrder: 'Day Order 6', event: '' },
  '2027-03-05': { dayOrder: 'Day Order 1', event: '' },
  '2027-03-06': { dayOrder: 'Day Order 2', event: 'Working Saturday • Student Council Meeting' },
  '2027-03-07': { dayOrder: 'Holiday', event: 'Sunday' },
  '2027-03-08': { dayOrder: 'Day Order 3', event: "International Women's Day" },
  '2027-03-09': { dayOrder: 'Day Order 4', event: 'Union Day' },
  '2027-03-10': { dayOrder: 'Holiday', event: 'Eid-ul Fitr' },
  '2027-03-11': { dayOrder: 'Day Order 5', event: 'Mentoring Day • No Phone Day' },
  '2027-03-12': { dayOrder: 'Day Order 6', event: '' },
  '2027-03-13': { dayOrder: 'Holiday', event: 'College Day' },
  '2027-03-14': { dayOrder: 'Holiday', event: 'Sunday' },
  '2027-03-15': { dayOrder: 'Day Order 1', event: 'Last Date for III Component!' },
  '2027-03-16': { dayOrder: 'Day Order 2', event: 'Farewell' },
  '2027-03-17': { dayOrder: 'Day Order 3', event: 'Valedictory' },
  '2027-03-18': { dayOrder: 'Day Order 4', event: 'Thanksgiving Mass' },
  '2027-03-19': { dayOrder: 'Day Order 5', event: 'Practical Exam Begins' },
  '2027-03-20': { dayOrder: 'Day Order 6', event: 'Working Saturday' },
  '2027-03-21': { dayOrder: 'Holiday', event: 'Sunday' },
  '2027-03-22': { dayOrder: 'Day Order 1', event: 'Ethos Day' },
  '2027-03-23': { dayOrder: 'Day Order 2', event: 'Submission of Projects / Dissertations / Term Papers' },
  '2027-03-24': { dayOrder: 'Day Order 3', event: '' },
  '2027-03-25': { dayOrder: 'Holiday', event: 'Maundy Thursday • Revision Holidays Begin' },
  '2027-03-26': { dayOrder: 'Holiday', event: 'Good Friday' },
  '2027-03-27': { dayOrder: 'Holiday', event: 'Revision Holiday' },
  '2027-03-28': { dayOrder: 'Holiday', event: 'Easter' },
  '2027-03-29': { dayOrder: 'Holiday', event: 'Revision Holiday' },
  '2027-03-30': { dayOrder: 'Holiday', event: 'Revision Holiday' },
  '2027-03-31': { dayOrder: 'End Semester', event: 'End Semester Exams Begin!' },

  // April 2027
  '2027-04-08': { dayOrder: 'Holiday', event: 'Telugu New Year' },
  '2027-04-14': { dayOrder: 'Holiday', event: 'Tamil New Year' },
  '2027-04-19': { dayOrder: 'Holiday', event: 'Mahavir Jayanthi' }
};

// --- YOUR EXACT BOARD TIMETABLE (PERIODS 6 TO 10) ---
const DEFAULT_TIMETABLE = {
  'Day Order 1': [
    { id: 'd1_6', period: 'Period 6', subject: 'FC-LN', materials: 'FC-LN Notebook' },
    { id: 'd1_7', period: 'Period 7', subject: 'FC-EL', materials: 'FC-EL Book & Notes' },
    { id: 'd1_8', period: 'Period 8', subject: 'FC-LN', materials: 'FC-LN Notebook' },
    { id: 'd1_9', period: 'Period 9', subject: 'MC HR-RD', materials: 'HR-RD Text & Case Notes' },
    { id: 'd1_10', period: 'Period 10', subject: 'SEC (GE)', materials: 'SEC (GE) File' }
  ],
  'Day Order 2': [
    { id: 'd2_6', period: 'Period 6', subject: 'MC HR-RD', materials: 'HR-RD Text & Case Notes' },
    { id: 'd2_7', period: 'Period 7', subject: 'MC PI-DS', materials: 'PI-DS Notebook & Calculator' },
    { id: 'd2_8', period: 'Period 8', subject: 'ME / ME', materials: 'ME Notebook' },
    { id: 'd2_9', period: 'Period 9', subject: 'II SE ST', materials: 'II SE ST Notes' },
    { id: 'd2_10', period: 'Period 10', subject: 'FC EL', materials: 'FC-EL Book' }
  ],
  'Day Order 3': [
    { id: 'd3_6', period: 'Period 6', subject: 'ME / ME', materials: 'ME Notebook' },
    { id: 'd3_7', period: 'Period 7', subject: 'FC-EL', materials: 'FC-EL Book & Notes' },
    { id: 'd3_8', period: 'Period 8', subject: 'FC-LN', materials: 'FC-LN Notebook' },
    { id: 'd3_9', period: 'Period 9', subject: 'MC PI-DS', materials: 'PI-DS Notebook & Calculator' },
    { id: 'd3_10', period: 'Period 10', subject: 'MC PI-DS', materials: 'PI-DS Notebook & Calculator' }
  ],
  'Day Order 4': [
    { id: 'd4_6', period: 'Period 6', subject: 'FC-EL', materials: 'FC-EL Book & Notes' },
    { id: 'd4_7', period: 'Period 7', subject: 'MC PI-DS', materials: 'PI-DS Notebook & Calculator' },
    { id: 'd4_8', period: 'Period 8', subject: 'MC HR-RD', materials: 'HR-RD Text & Case Notes' },
    { id: 'd4_9', period: 'Period 9', subject: 'FC-LN', materials: 'FC-LN Notebook' },
    { id: 'd4_10', period: 'Period 10', subject: 'VE', materials: 'Value Education (VE) Book' }
  ],
  'Day Order 5': [
    { id: 'd5_6', period: 'Period 6', subject: 'FC-LN', materials: 'FC-LN Notebook' },
    { id: 'd5_7', period: 'Period 7', subject: 'SEC (GE)', materials: 'SEC (GE) File' },
    { id: 'd5_8', period: 'Period 8', subject: 'FC-EL', materials: 'FC-EL Book & Notes' },
    { id: 'd5_9', period: 'Period 9', subject: 'ME / ME', materials: 'ME Notebook' },
    { id: 'd5_10', period: 'Period 10', subject: 'MC HR-RD', materials: 'HR-RD Text & Case Notes' }
  ],
  'Day Order 6': [
    { id: 'd6_6', period: 'Period 6', subject: 'FC-LN', materials: 'FC-LN Notebook' },
    { id: 'd6_7', period: 'Period 7', subject: 'VE', materials: 'Value Education (VE) Book' },
    { id: 'd6_8', period: 'Period 8', subject: 'MC HR-RD', materials: 'HR-RD Text & Case Notes' },
    { id: 'd6_9', period: 'Period 9', subject: 'MC PI-DS', materials: 'PI-DS Notebook & Calculator' },
    { id: 'd6_10', period: 'Period 10', subject: 'FC EL', materials: 'FC-EL Book & Notes' }
  ]
};

// --- UPSC CSE SYLLABUS STARTER ---
const DEFAULT_UPSC_TOPICS = [
  { id: 'u1', stage: 'Prelims GS-I', subject: 'Indian Polity (Laxmikanth)', topic: 'Fundamental Rights, DPSP & Parliament', done: false },
  { id: 'u2', stage: 'Prelims GS-I', subject: 'Modern Indian History (Spectrum)', topic: '1857 Revolt to Indian Independence', done: false },
  { id: 'u3', stage: 'Prelims GS-I', subject: 'Indian Economy', topic: 'Budget, Monetary Policy & Banking', done: false },
  { id: 'u4', stage: 'Prelims GS-I', subject: 'Geography & Environment', topic: 'NCERT Class 11-12 + Biodiversity & Climate', done: false },
  { id: 'u5', stage: 'Prelims CSAT', subject: 'CSAT Paper II', topic: 'Reading Comprehension & Quantitative Aptitude', done: false },
  { id: 'u6', stage: 'Mains GS-I to IV', subject: 'GS-IV Ethics & Integrity', topic: 'Case Studies & Moral Thinkers', done: false },
  { id: 'u7', stage: 'Mains Essay & Opt', subject: 'Current Affairs & Essay', topic: 'The Hindu / Indian Express Daily Notes', done: false }
];

// --- LOUD BOOSTED WEB AUDIO RINGTONES ---
const RINGTONES = [
  { id: 'loud_siren', name: 'Loud Alarm Siren (Max Volume)', notes: [880, 1174.66, 880, 1174.66, 1318.5] },
  { id: 'sunrise', name: 'Morning Sunrise Chime', notes: [523.25, 659.25, 783.99, 1046.5] },
  { id: 'temple', name: 'Temple Bell Calm', notes: [440, 554.37, 659.25, 880] },
  { id: 'marimba', name: 'Marimba Breeze', notes: [587.33, 739.99, 880, 1174.66] }
];

function playLoudAlarmTone(toneId) {
  try {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    const tone = RINGTONES.find((r) => r.id === toneId) || RINGTONES[0];

    tone.notes.forEach((freq, idx) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = toneId === 'loud_siren' ? 'sawtooth' : 'triangle';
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
    console.warn('Audio playback blocked:', e);
  }
}

// --- ZOMATO / SWIGGY STYLE SMART NUDGES ---
const ZOMATO_STYLE_NUDGES = [
  "Ovi, your brain is burning BBA fuel! Time to sip 250ml water 💧",
  "Psst Ovi! Don't skip lunch—even Dosa, Curd Rice, or a Banana counts toward your goal 🍌",
  "Evening check-in: Have you checked tomorrow's Day Order bag items yet? 🎒",
  "Small reminder from OviVerse: Your future IAS officer self is proud of today's effort ✨",
  "Fuel check! Grab a glass of milk or a handful of nuts to keep your energy up 🥛"
];

// --- INDIAN FOOD QUICK DATABASE ---
const INDIAN_FOOD_DB = [
  { name: 'Dosa (1 Plain)', kcal: 133 },
  { name: 'Masala Dosa (1)', kcal: 250 },
  { name: 'Idli (2 pcs)', kcal: 116 },
  { name: 'Sambar (1 bowl)', kcal: 110 },
  { name: 'Curd Rice (1 bowl)', kcal: 220 },
  { name: 'Chapati / Roti (1)', kcal: 104 },
  { name: 'Steamed Rice (1 cup)', kcal: 205 },
  { name: 'Pomegranate (1 bowl)', kcal: 120 },
  { name: 'Guava (1 medium)', kcal: 68 },
  { name: 'Banana (1 medium)', kcal: 105 },
  { name: 'Full-Cream Milk (1 glass)', kcal: 180 },
  { name: 'Handful of Cashews/Almonds', kcal: 170 },
  { name: 'Boiled Egg (1)', kcal: 78 },
  { name: 'Filter Coffee / Tea (1 cup)', kcal: 90 }
];

const HOME_MOODS = [
  { emoji: '😊', label: 'Happy' },
  { emoji: '😌', label: 'Calm' },
  { emoji: '⚡', label: 'Energetic' },
  { emoji: '😴', label: 'Tired' },
  { emoji: '😟', label: 'Stressed' },
  { emoji: '🥹', label: 'Grateful' }
];

export default function App() {
  const [activeTab, setActiveTab] = useState('home'); // 'home' | 'college' | 'upsc' | 'planner' | 'money' | 'journal' | 'settings'
  const [darkMode, setDarkMode] = usePersistentState('oviverse_dark', false);
  const todayStr = new Date().toISOString().split('T')[0];

  // User Profile & Security PIN
  const [profile, setProfile] = usePersistentState('oviverse_profile', {
    name: 'Ovi',
    waterGoal: 2500,
    calorieGoal: 2000,
    appPin: '', // Optional 4-digit PIN
    lockMode: 'journal' // 'journal' | 'app'
  });

  // PIN Lock Verification State
  const [isUnlocked, setIsUnlocked] = useState(false);
  const [pinInput, setPinInput] = useState('');
  const [pinError, setPinError] = useState('');

  // Home Screen Mood Log
  const [moodLogs, setMoodLogs] = usePersistentState('oviverse_mood_logs', {});
  const todayMood = moodLogs[todayStr] || '';

  // College Calendar & Timetable (Preloaded with SMC Dec 2026 - Apr 2027 + Board Timetable)
  const calendarEntryToday = SMC_ACADEMIC_CALENDAR[todayStr];
  const [manualDayOrder, setManualDayOrder] = usePersistentState('oviverse_manual_do', '');
  const activeDayOrder =
    manualDayOrder ||
    (calendarEntryToday?.dayOrder?.startsWith('Day Order') ? calendarEntryToday.dayOrder : 'Day Order 4');

  const [selectedDoView, setSelectedDoView] = useState('Day Order 1');
  const [collegeSubTab, setCollegeSubTab] = useState('timetable');
  const [dayOrderSchedule, setDayOrderSchedule] = usePersistentState('oviverse_do_schedule_v2', DEFAULT_TIMETABLE);
  const [packedToday, setPackedToday] = usePersistentState('oviverse_packed_today', {});

  const [newPeriodTime, setNewPeriodTime] = useState('');
  const [newPeriodSubject, setNewPeriodSubject] = useState('');
  const [newPeriodMaterials, setNewPeriodMaterials] = useState('');

  // Components & Assignments (Pre-populated with SMC III Component & Project Deadlines)
  const [components, setComponents] = usePersistentState('oviverse_components_v2', [
    { id: 'c_iii', subject: 'All Subjects', title: 'Last Date for III Component Submission', dueDate: '2027-03-15', reminderTime: '07:30', done: false },
    { id: 'c_proj', subject: 'BBA Project', title: 'Submission of Projects / Dissertations / Term Papers', dueDate: '2027-03-23', reminderTime: '07:30', done: false }
  ]);
  const [compSubject, setCompSubject] = useState('');
  const [compTitle, setCompTitle] = useState('');
  const [compDueDate, setCompDueDate] = useState('');
  const [compReminderTime, setCompReminderTime] = useState('07:30');

  // Exam Timetable (Pre-populated with SMC CA 1, CA 2, Practical & End Sem dates)
  const [exams, setExams] = usePersistentState('oviverse_exams_v2', [
    { id: 'ex_ca1', subject: 'CA 1 Examinations (Even Sem)', date: '2027-01-07', session: 'FN', syllabus: 'Jan 7 – Jan 12, 2027' },
    { id: 'ex_ca2', subject: 'CA 2 Examinations (Even Sem)', date: '2027-02-25', session: 'FN', syllabus: 'Feb 25 – Mar 2, 2027' },
    { id: 'ex_prac', subject: 'Practical Examinations Begin', date: '2027-03-19', session: 'FN', syllabus: 'Practical Syllabus' },
    { id: 'ex_end', subject: 'End Semester Examinations Begin', date: '2027-03-31', session: 'FN', syllabus: 'Full Semester Portion' }
  ]);
  const [examSubject, setExamSubject] = useState('');
  const [examDate, setExamDate] = useState('');
  const [examSession, setExamSession] = useState('FN (9:30 AM)');
  const [examSyllabus, setExamSyllabus] = useState('');

  // UPSC CSE Tracker
  const [upscTopics, setUpscTopics] = usePersistentState('oviverse_upsc', DEFAULT_UPSC_TOPICS);
  const [newUpscStage, setNewUpscStage] = useState('Prelims GS-I');
  const [newUpscSubject, setNewUpscSubject] = useState('');
  const [newUpscTopic, setNewUpscTopic] = useState('');

  // Monthly To-Do Matrix (Starts from December 2026 — no past months)
  const [matrixYear, setMatrixYear] = useState(2026);
  const [matrixMonth, setMatrixMonth] = useState(11); // 11 = December 2026
  const [matrixTasks, setMatrixTasks] = usePersistentState('oviverse_matrix_tasks', [
    { id: 'm1', title: 'Wake up before 6:30 AM' },
    { id: 'm2', title: 'Drink 2.5L Water' },
    { id: 'm3', title: 'Eat 3 Full Meals + Healthy Snacks' },
    { id: 'm4', title: 'BBA Study & Component Prep (1 Hr)' },
    { id: 'm5', title: 'UPSC Newspaper & NCERT Reading' }
  ]);
  const [matrixLogs, setMatrixLogs] = usePersistentState('oviverse_matrix_logs', {});
  const [newMatrixTask, setNewMatrixTask] = useState('');

  // Money Manager
  const [startingBalance, setStartingBalance] = usePersistentState('oviverse_start_balance', 2000);
  const [transactions, setTransactions] = usePersistentState('oviverse_transactions', [
    { id: 1, type: 'income', title: 'Pocket Money from Parents', amount: 1500, date: todayStr }
  ]);
  const [txType, setTxType] = useState('expense');
  const [txTitle, setTxTitle] = useState('');
  const [txAmount, setTxAmount] = useState('');

  // Food & Hydration
  const [foodLogs, setFoodLogs] = usePersistentState('oviverse_food_logs', []);
  const [showFoodModal, setShowFoodModal] = useState(false);
  const [mealTag, setMealTag] = useState('Breakfast');
  const [pendingMealItems, setPendingMealItems] = useState([]);
  const [selectedPreset, setSelectedPreset] = useState(INDIAN_FOOD_DB[0].name);
  const [presetQty, setPresetQty] = useState(1);
  const [customFoodName, setCustomFoodName] = useState('');
  const [customFoodKcal, setCustomFoodKcal] = useState('');
  const [waterLogs, setWaterLogs] = usePersistentState('oviverse_water', {});
  const todayWater = waterLogs[todayStr] || 0;

  // PIN-Locked Gratitude Journal
  const [journalEntries, setJournalEntries] = usePersistentState('oviverse_journal', [
    {
      id: 'j1',
      date: todayStr,
      mood: '🥹 Grateful',
      gratitude: 'Grateful for having my Stella Maris timetable and UPSC goals organized in one place.',
      win: 'Set up OviVerse for December 2026 to April 2027!'
    }
  ]);
  const [journalGratitude, setJournalGratitude] = useState('');
  const [journalWin, setJournalWin] = useState('');
  const [journalEndMood, setJournalEndMood] = useState('😊 Happy');

  // Loud Alarms & Smart Notifications
  const [alarms, setAlarms] = usePersistentState('oviverse_alarms', [
    { id: 1, time: '06:30', label: 'Morning College Prep & Bag Check', tone: 'loud_siren', snoozeMins: 5, active: true },
    { id: 2, time: '13:15', label: 'Lunch Break Fuel Reminder 🍱', tone: 'sunrise', snoozeMins: 10, active: true }
  ]);
  const [newAlarmTime, setNewAlarmTime] = useState('08:00');
  const [newAlarmLabel, setNewAlarmLabel] = useState('');
  const [newAlarmTone, setNewAlarmTone] = useState('loud_siren');
  const [newAlarmSnooze, setNewAlarmSnooze] = useState(5);
  const [ringingAlarm, setRingingAlarm] = useState(null);
  const [lastTriggeredMinute, setLastTriggeredMinute] = useState('');
  const [nudgeBanner, setNudgeBanner] = useState('');
  const ringIntervalRef = useRef(null);

  // OviAI Chatbot
  const [showChat, setShowChat] = useState(false);
  const [chatInput, setChatInput] = useState('');
  const [chatMessages, setChatMessages] = usePersistentState('oviverse_chat', [
    {
      role: 'assistant',
      text: 'Vanakkam Ovi! Your Stella Maris Calendar (Dec 2026 – Apr 2027) and Day 1–6 Timetable are loaded. Ask me about today’s classes, bag items, UPSC progress, or upcoming exams!'
    }
  ]);

  // --- SEND SYSTEM NOTIFICATION (ZOMATO STYLE) ---
  const sendSmartNotification = async (title, body) => {
    setNudgeBanner(`${title}: ${body}`);
    try {
      if ('Notification' in window) {
        if (Notification.permission === 'default') {
          await Notification.requestPermission();
        }
        if (Notification.permission === 'granted') {
          if ('serviceWorker' in navigator) {
            const reg = await navigator.serviceWorker.ready;
            if (reg && reg.showNotification) {
              reg.showNotification(title, {
                body,
                vibrate: [300, 150, 300],
                requireInteraction: true
              });
              return;
            }
          }
          new Notification(title, { body });
        }
      }
    } catch (e) {
      console.warn('Notification fallback to banner:', e);
    }
  };

  // --- ALARM CHECKER ---
  useEffect(() => {
    const timer = setInterval(() => {
      const d = new Date();
      const hh = String(d.getHours()).padStart(2, '0');
      const mm = String(d.getMinutes()).padStart(2, '0');
      const currentHHMM = `${hh}:${mm}`;

      if (currentHHMM !== lastTriggeredMinute) {
        const match = alarms.find((a) => a.active && a.time === currentHHMM);
        if (match) {
          setLastTriggeredMinute(currentHHMM);
          triggerFullScreenAlarm(match);
        }
      }
    }, 5000);
    return () => clearInterval(timer);
  }, [alarms, lastTriggeredMinute]);

  const triggerFullScreenAlarm = (alarmObj) => {
    setRingingAlarm(alarmObj);
    playLoudAlarmTone(alarmObj.tone || 'loud_siren');
    sendSmartNotification(`⏰ ${alarmObj.time} — OviVerse Alarm`, alarmObj.label || 'Tap to Snooze or Dismiss');
    if (navigator.vibrate) navigator.vibrate([600, 250, 600, 250, 800]);

    if (ringIntervalRef.current) clearInterval(ringIntervalRef.current);
    ringIntervalRef.current = setInterval(() => {
      playLoudAlarmTone(alarmObj.tone || 'loud_siren');
      if (navigator.vibrate) navigator.vibrate([500, 200, 500]);
    }, 2400);
  };

  const stopAlarmSound = () => {
    if (ringIntervalRef.current) {
      clearInterval(ringIntervalRef.current);
      ringIntervalRef.current = null;
    }
    if (navigator.vibrate) navigator.vibrate(0);
    setRingingAlarm(null);
  };

  const snoozeAlarm = () => {
    if (!ringingAlarm) return;
    const mins = Number(ringingAlarm.snoozeMins) || 5;
    const future = new Date(Date.now() + mins * 60000);
    const snoozeHHMM = `${String(future.getHours()).padStart(2, '0')}:${String(future.getMinutes()).padStart(2, '0')}`;
    setAlarms((prev) => [
      ...prev,
      {
        id: Date.now(),
        time: snoozeHHMM,
        label: `Snoozed: ${ringingAlarm.label}`,
        tone: ringingAlarm.tone,
        snoozeMins: mins,
        active: true
      }
    ]);
    stopAlarmSound();
  };

  // --- CALCULATIONS ---
  const getDaysLeft = (dateStr) => {
    if (!dateStr) return null;
    const target = new Date(dateStr + 'T00:00:00');
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    return Math.ceil((target - today) / (1000 * 60 * 60 * 24));
  };

  const todaysClasses = dayOrderSchedule[activeDayOrder] || [];
  const pendingComponents = components.filter((c) => !c.done);
  const sortedExams = [...exams].sort((a, b) => new Date(a.date) - new Date(b.date));

  const upscCompleted = upscTopics.filter((u) => u.done).length;
  const upscPercent = upscTopics.length > 0 ? Math.round((upscCompleted / upscTopics.length) * 100) : 0;

  const totalIncome = transactions.filter((t) => t.type === 'income').reduce((s, t) => s + Number(t.amount || 0), 0);
  const totalExpense = transactions.filter((t) => t.type === 'expense').reduce((s, t) => s + Number(t.amount || 0), 0);
  const currentBalance = Number(startingBalance || 0) + totalIncome - totalExpense;

  const todayFoods = foodLogs.filter((f) => f.date === todayStr);
  const todayCalories = todayFoods.reduce((s, f) => s + Number(f.totalKcal || 0), 0);

  // Matrix Available Months: Strictly December 2026 to April 2027 (No past months!)
  const ALLOWED_MATRIX_MONTHS = [
    { year: 2026, month: 11, label: 'December 2026' },
    { year: 2027, month: 0, label: 'January 2027' },
    { year: 2027, month: 1, label: 'February 2027' },
    { year: 2027, month: 2, label: 'March 2027' },
    { year: 2027, month: 3, label: 'April 2027' }
  ];
  const daysInSelectedMonth = new Date(matrixYear, matrixMonth + 1, 0).getDate();
  const monthKey = `${matrixYear}-${String(matrixMonth + 1).padStart(2, '0')}`;

  const toggleMatrixCell = (taskId, dayNum) => {
    setMatrixLogs((prev) => {
      const mData = prev[monthKey] || {};
      const tData = mData[taskId] || {};
      return {
        ...prev,
        [monthKey]: { ...mData, [taskId]: { ...tData, [dayNum]: !tData[dayNum] } }
      };
    });
  };

  const isPastDay = (dayNum) => {
    const todayDate = new Date();
    todayDate.setHours(0, 0, 0, 0);
    return new Date(matrixYear, matrixMonth, dayNum) < todayDate;
  };

  // --- FOOD MODAL HANDLERS ---
  const addPresetToPending = () => {
    const found = INDIAN_FOOD_DB.find((item) => item.name === selectedPreset);
    if (!found) return;
    const qty = Math.max(0.5, Number(presetQty) || 1);
    setPendingMealItems((prev) => [
      ...prev,
      { id: Date.now() + Math.random(), name: `${qty} × ${found.name}`, kcal: Math.round(found.kcal * qty) }
    ]);
  };

  const addCustomToPending = () => {
    if (!customFoodName.trim() || !customFoodKcal) return;
    setPendingMealItems((prev) => [
      ...prev,
      { id: Date.now() + Math.random(), name: customFoodName.trim(), kcal: Math.round(Number(customFoodKcal)) }
    ]);
    setCustomFoodName('');
    setCustomFoodKcal('');
  };

  const saveCompleteMeal = () => {
    if (pendingMealItems.length === 0) return;
    const totalKcal = pendingMealItems.reduce((s, i) => s + i.kcal, 0);
    setFoodLogs((prev) => [{ id: Date.now(), date: todayStr, mealTag, items: pendingMealItems, totalKcal }, ...prev]);
    setPendingMealItems([]);
    setShowFoodModal(false);
  };

  // --- PIN CHECK SCREEN ---
  const hasPin = profile.appPin && profile.appPin.length === 4;
  const requiresPinScreen = hasPin && !isUnlocked && (profile.lockMode === 'app' || activeTab === 'journal');

  const handlePinVerify = (e) => {
    e.preventDefault();
    if (pinInput === profile.appPin) {
      setIsUnlocked(true);
      setPinInput('');
      setPinError('');
    } else {
      setPinError('Incorrect 4-digit PIN. Try again.');
      setPinInput('');
    }
  };

  // --- OVIAI CHATBOT ---
  const handleSendChat = (e) => {
    e.preventDefault();
    const q = chatInput.trim();
    if (!q) return;
    setChatMessages((prev) => [...prev, { role: 'user', text: q }]);
    setChatInput('');

    const lower = q.toLowerCase();
    let reply = '';
    if (lower.includes('day order') || lower.includes('timetable') || lower.includes('class') || lower.includes('bag')) {
      const list = todaysClasses.map((c) => `• ${c.period}: ${c.subject} (Pack: ${c.materials})`).join('\n');
      reply = `${activeDayOrder} Schedule:\n${list || 'No classes scheduled today.'}`;
    } else if (lower.includes('upsc')) {
      reply = `UPSC CSE Progress: ${upscCompleted}/${upscTopics.length} topics covered (${upscPercent}%). Keep going!`;
    } else if (lower.includes('exam') || lower.includes('component')) {
      reply = `Next Exam: ${sortedExams[0]?.subject} on ${sortedExams[0]?.date} (${getDaysLeft(sortedExams[0]?.date)} days left).\nPending Components: ${pendingComponents.length}.`;
    } else {
      reply = `Live Summary for ${profile.name}:\n• ${activeDayOrder}\n• UPSC Syllabus: ${upscPercent}% covered\n• Cash Balance: ₹${currentBalance}\n• Today's Fuel: ${todayCalories}/${profile.calorieGoal} kcal`;
    }

    setTimeout(() => {
      setChatMessages((prev) => [...prev, { role: 'assistant', text: reply }]);
    }, 180);
  };

  const bgMain = darkMode ? 'bg-slate-950 text-slate-100' : 'bg-[#F4F7FB] text-slate-900';
  const cardBg = darkMode ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200/70 shadow-sm';

  // FULL APP LOCK IF ENABLED
  if (hasPin && !isUnlocked && profile.lockMode === 'app') {
    return (
      <div className={`min-h-screen flex items-center justify-center p-6 ${bgMain}`}>
        <form onSubmit={handlePinVerify} className={`w-full max-w-xs rounded-3xl border p-6 text-center shadow-xl ${cardBg}`}>
          <div className="mx-auto mb-3 flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-tr from-indigo-600 to-emerald-500 text-white font-extrabold text-xl">
            Ovi
          </div>
          <h2 className="text-lg font-extrabold">OviVerse Locked</h2>
          <p className="mt-1 text-xs text-slate-500">Enter your 4-digit PIN to unlock</p>
          <input
            type="password"
            maxLength={4}
            inputMode="numeric"
            value={pinInput}
            onChange={(e) => setPinInput(e.target.value)}
            placeholder="••••"
            className="mt-4 w-full rounded-2xl border border-indigo-300 bg-transparent py-3 text-center text-2xl font-extrabold tracking-[0.5em] outline-none"
          />
          {pinError && <p className="mt-2 text-xs font-bold text-rose-500">{pinError}</p>}
          <button type="submit" className="mt-4 w-full rounded-2xl bg-indigo-600 py-3 text-xs font-extrabold text-white">
            Unlock OviVerse
          </button>
        </form>
      </div>
    );
  }

  return (
    <div className={`min-h-screen pb-24 transition-colors duration-200 ${bgMain}`}>
      {/* FULL-SCREEN ALARM OVERLAY */}
      {ringingAlarm && (
        <div className="fixed inset-0 z-50 flex flex-col items-center justify-between bg-gradient-to-br from-rose-600 via-indigo-700 to-slate-900 p-8 text-white">
          <div className="mt-10 text-center">
            <div className="mx-auto mb-6 flex h-24 w-24 items-center justify-center rounded-full bg-white/20 backdrop-blur-md animate-bounce">
              <Bell className="h-12 w-12 text-amber-300" />
            </div>
            <p className="text-sm font-semibold uppercase tracking-widest text-amber-200">OviVerse Alarm</p>
            <h1 className="mt-2 text-6xl font-extrabold tracking-tight">{ringingAlarm.time}</h1>
            <p className="mt-4 text-xl font-medium text-white">{ringingAlarm.label || 'Reminder Alert'}</p>
          </div>

          <div className="w-full max-w-sm space-y-4 mb-8">
            <button
              onClick={snoozeAlarm}
              className="w-full rounded-2xl bg-amber-400 py-4 text-lg font-extrabold text-slate-950 shadow-lg"
            >
              Snooze ({ringingAlarm.snoozeMins || 5} mins)
            </button>
            <button
              onClick={stopAlarmSound}
              className="w-full rounded-2xl bg-white py-4 text-lg font-extrabold text-rose-700 shadow-lg"
            >
              Dismiss Alarm
            </button>
          </div>
        </div>
      )}

      {/* TOP APP BAR (TAPPING OVI LOGO OPENS SETTINGS!) */}
      <header className={`sticky top-0 z-30 border-b px-4 py-3 backdrop-blur-md ${darkMode ? 'bg-slate-900/90 border-slate-800' : 'bg-white/95 border-slate-200/70'}`}>
        <div className="mx-auto flex max-w-2xl items-center justify-between">
          <button
            onClick={() => setActiveTab('settings')}
            title="Tap Ovi Logo to open Settings"
            className="flex items-center gap-2.5 text-left active:scale-95 transition"
          >
            <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-gradient-to-tr from-indigo-600 via-teal-500 to-emerald-400 font-extrabold text-white shadow-md ring-2 ring-indigo-500/20">
              Ovi
            </div>
            <div>
              <div className="flex items-center gap-1.5">
                <span className="font-extrabold tracking-tight text-base">OviVerse</span>
                <Settings className="h-3.5 w-3.5 text-slate-400" />
              </div>
              <p className="text-[10px] font-semibold text-indigo-600 dark:text-indigo-400">
                Tap logo for Settings & PIN
              </p>
            </div>
          </button>

          <div className="flex items-center gap-2">
            <button
              onClick={() => setShowChat(true)}
              className="flex items-center gap-1.5 rounded-full bg-gradient-to-r from-indigo-600 to-violet-600 px-3 py-1.5 text-xs font-bold text-white shadow-sm"
            >
              <Sparkles className="h-3.5 w-3.5" /> OviAI
            </button>
            <button
              onClick={() => setDarkMode(!darkMode)}
              className={`rounded-full p-2 ${darkMode ? 'bg-slate-800 text-amber-400' : 'bg-slate-100 text-slate-700'}`}
            >
              {darkMode ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
            </button>
          </div>
        </div>
      </header>

      {/* ZOMATO-STYLE IN-APP SMART MESSAGE BANNER */}
      {nudgeBanner && (
        <div className="mx-auto mt-3 max-w-2xl px-4">
          <div className="flex items-center justify-between rounded-2xl bg-gradient-to-r from-amber-500 to-rose-500 px-4 py-3 text-xs font-bold text-white shadow-md">
            <span>🔔 {nudgeBanner}</span>
            <button onClick={() => setNudgeBanner('')} className="ml-2 rounded-full bg-white/20 p-1">
              <X className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      )}

      {/* MAIN CONTENT */}
      <main className="mx-auto max-w-2xl space-y-5 p-4">
        {/* ================= HOME TAB ================= */}
        {activeTab === 'home' && (
          <>
            {/* Premium Greeting & SMC Day Order Card */}
            <div className="rounded-3xl bg-gradient-to-br from-indigo-600 via-violet-600 to-teal-600 p-5 text-white shadow-lg">
              <div className="flex items-center justify-between">
                <p className="text-xs font-medium text-indigo-100">
                  {new Date().toLocaleDateString('en-IN', { weekday: 'long', day: 'numeric', month: 'short', year: 'numeric' })}
                </p>
                {calendarEntryToday?.event && (
                  <span className="rounded-full bg-amber-400/90 px-2.5 py-0.5 text-[10px] font-extrabold text-slate-950">
                    {calendarEntryToday.event}
                  </span>
                )}
              </div>
              <h1 className="mt-1 text-2xl font-extrabold">Hi, {profile.name} ✨</h1>

              {/* Home Page Mood Emoji Picker */}
              <div className="mt-3 rounded-2xl bg-white/15 p-3 backdrop-blur-sm">
                <div className="flex items-center justify-between text-[11px] font-bold text-white/90">
                  <span>How are you feeling right now?</span>
                  {todayMood && <span className="rounded-full bg-white/25 px-2 py-0.5">Today: {todayMood}</span>}
                </div>
                <div className="mt-2 flex justify-between gap-1">
                  {HOME_MOODS.map((m) => {
                    const val = `${m.emoji} ${m.label}`;
                    const selected = todayMood === val;
                    return (
                      <button
                        key={val}
                        onClick={() => setMoodLogs((p) => ({ ...p, [todayStr]: val }))}
                        className={`flex flex-1 flex-col items-center rounded-xl py-1.5 text-xs transition ${
                          selected ? 'bg-white text-indigo-900 font-extrabold scale-105 shadow-sm' : 'bg-white/10 text-white hover:bg-white/20'
                        }`}
                      >
                        <span className="text-base">{m.emoji}</span>
                        <span className="text-[9px] mt-0.5">{m.label}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Auto SMC Day Order Selector */}
              <div className="mt-3 flex items-center justify-between rounded-2xl bg-black/20 px-3.5 py-2 text-xs">
                <span className="font-bold">Stella Maris Day Order:</span>
                <select
                  value={activeDayOrder}
                  onChange={(e) => {
                    setManualDayOrder(e.target.value);
                    setSelectedDoView(e.target.value);
                  }}
                  className="rounded-xl bg-white px-2.5 py-1 text-xs font-extrabold text-indigo-900 outline-none"
                >
                  {['Day Order 1', 'Day Order 2', 'Day Order 3', 'Day Order 4', 'Day Order 5', 'Day Order 6'].map((d) => (
                    <option key={d} value={d}>{d}</option>
                  ))}
                </select>
              </div>
            </div>

            {/* TODAY'S BOARD TIMETABLE & BAG PACKING REMINDER */}
            <div className={`rounded-2xl border border-violet-200/80 p-4 ${cardBg}`}>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Briefcase className="h-4 w-4 text-violet-600" />
                  <h2 className="text-sm font-extrabold text-violet-700">
                    {activeDayOrder} — Today’s Periods & Materials
                  </h2>
                </div>
                <button
                  onClick={() => {
                    setActiveTab('college');
                    setCollegeSubTab('timetable');
                  }}
                  className="text-xs font-bold text-violet-600 underline"
                >
                  Full Timetable
                </button>
              </div>

              <div className="mt-3 space-y-2">
                {todaysClasses.map((cls) => {
                  const packKey = `${todayStr}_${cls.id}`;
                  const isPacked = !!packedToday[packKey];
                  return (
                    <div
                      key={cls.id}
                      onClick={() => setPackedToday((p) => ({ ...p, [packKey]: !isPacked }))}
                      className={`cursor-pointer rounded-xl border p-3 transition ${
                        isPacked
                          ? 'border-emerald-200 bg-emerald-50/70 dark:bg-emerald-950/30'
                          : 'border-violet-100 bg-violet-50/50 dark:bg-slate-800/70'
                      }`}
                    >
                      <div className="flex items-center justify-between text-xs">
                        <span className="font-extrabold text-violet-800 dark:text-violet-300">
                          {cls.period} • {cls.subject}
                        </span>
                        <span className={`rounded-full px-2 py-0.5 text-[10px] font-bold ${isPacked ? 'bg-emerald-600 text-white' : 'bg-amber-100 text-amber-800'}`}>
                          {isPacked ? 'Packed ✓' : 'Tap to pack'}
                        </span>
                      </div>
                      <p className="mt-1 text-[11px] font-medium text-slate-600 dark:text-slate-300">
                        🎒 Take: <b>{cls.materials}</b>
                      </p>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* 4-CARD MULTI-COLOR DASHBOARD */}
            <div className="grid grid-cols-2 gap-3">
              {/* Next Exam */}
              <div
                onClick={() => {
                  setActiveTab('college');
                  setCollegeSubTab('exams');
                }}
                className="cursor-pointer rounded-2xl border border-indigo-200/80 bg-indigo-50/90 p-4 text-indigo-950 shadow-sm"
              >
                <span className="text-[10px] font-extrabold uppercase text-indigo-700">Next SMC Exam</span>
                <p className="mt-1 text-xl font-extrabold text-indigo-900">
                  {sortedExams[0] ? `${getDaysLeft(sortedExams[0].date)} Days Left` : 'Add Exam'}
                </p>
                <p className="text-[11px] font-semibold text-indigo-700 truncate">
                  {sortedExams[0]?.subject}
                </p>
              </div>

              {/* UPSC Progress */}
              <div
                onClick={() => setActiveTab('upsc')}
                className="cursor-pointer rounded-2xl border border-sky-200/80 bg-sky-50/90 p-4 text-sky-950 shadow-sm"
              >
                <span className="text-[10px] font-extrabold uppercase text-sky-700">UPSC CSE Syllabus</span>
                <p className="mt-1 text-xl font-extrabold text-sky-900">{upscPercent}% Covered</p>
                <div className="mt-1.5 h-1.5 w-full overflow-hidden rounded-full bg-sky-200">
                  <div className="h-full bg-sky-600" style={{ width: `${upscPercent}%` }} />
                </div>
              </div>

              {/* Cash Balance */}
              <div
                onClick={() => setActiveTab('money')}
                className="cursor-pointer rounded-2xl border border-emerald-200/80 bg-emerald-50/90 p-4 text-emerald-950 shadow-sm"
              >
                <span className="text-[10px] font-extrabold uppercase text-emerald-700">Cash Balance</span>
                <p className="mt-1 text-xl font-extrabold text-emerald-900">₹{currentBalance}</p>
                <p className="text-[11px] text-emerald-700">+₹{totalIncome} • -₹{totalExpense}</p>
              </div>

              {/* Nutrition & Weight-Gain Fuel */}
              <div
                onClick={() => setShowFoodModal(true)}
                className="cursor-pointer rounded-2xl border border-amber-200/80 bg-amber-50/90 p-4 text-amber-950 shadow-sm"
              >
                <span className="text-[10px] font-extrabold uppercase text-amber-700">Fuel & Calories</span>
                <p className="mt-1 text-xl font-extrabold text-amber-900">
                  {todayCalories} <span className="text-xs font-medium">/ {profile.calorieGoal}</span>
                </p>
                <p className="text-[11px] text-amber-700">+ Tap to log food</p>
              </div>
            </div>
          </>
        )}

        {/* ================= COLLEGE TAB ================= */}
        {activeTab === 'college' && (
          <div className="space-y-4">
            <div className="flex gap-1.5 overflow-x-auto pb-1">
              {[
                { id: 'timetable', label: 'Day 1–6 Timetable' },
                { id: 'components', label: `Components (${pendingComponents.length})` },
                { id: 'exams', label: 'SMC Exam Dates' },
                { id: 'calendar', label: 'Dec–Apr Calendar' }
              ].map((st) => (
                <button
                  key={st.id}
                  onClick={() => setCollegeSubTab(st.id)}
                  className={`whitespace-nowrap rounded-full px-3.5 py-2 text-xs font-extrabold transition ${
                    collegeSubTab === st.id ? 'bg-violet-600 text-white shadow-sm' : 'bg-violet-100 text-violet-900'
                  }`}
                >
                  {st.label}
                </button>
              ))}
            </div>

            {collegeSubTab === 'timetable' && (
              <div className={`rounded-2xl border p-4 ${cardBg}`}>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <h2 className="text-base font-extrabold text-violet-600">Class Timetable (Periods 6–10)</h2>
                    <p className="text-xs text-slate-500">Loaded from your class board schedule.</p>
                  </div>
                  <select
                    value={selectedDoView}
                    onChange={(e) => setSelectedDoView(e.target.value)}
                    className="rounded-xl border border-violet-300 bg-violet-50 px-3 py-1.5 text-xs font-extrabold text-violet-900"
                  >
                    {['Day Order 1', 'Day Order 2', 'Day Order 3', 'Day Order 4', 'Day Order 5', 'Day Order 6'].map((d) => (
                      <option key={d} value={d}>{d}</option>
                    ))}
                  </select>
                </div>

                <div className="mt-4 overflow-x-auto rounded-xl border border-violet-200/70">
                  <table className="w-full text-left text-xs">
                    <thead className="bg-violet-600 text-white">
                      <tr>
                        <th className="px-3 py-2">Period</th>
                        <th className="px-3 py-2">Subject</th>
                        <th className="px-3 py-2">Materials to Pack</th>
                        <th className="px-2 py-2"></th>
                      </tr>
                    </thead>
                    <tbody>
                      {(dayOrderSchedule[selectedDoView] || []).map((row) => (
                        <tr key={row.id} className="border-t border-violet-100 dark:border-slate-800">
                          <td className="px-3 py-2.5 font-bold text-violet-700">{row.period}</td>
                          <td className="px-3 py-2.5 font-extrabold">{row.subject}</td>
                          <td className="px-3 py-2.5 text-slate-600 dark:text-slate-300">🎒 {row.materials}</td>
                          <td className="px-2 py-2.5 text-right">
                            <button
                              onClick={() =>
                                setDayOrderSchedule((prev) => ({
                                  ...prev,
                                  [selectedDoView]: prev[selectedDoView].filter((item) => item.id !== row.id)
                                }))
                              }
                              className="text-rose-500"
                            >
                              <Trash2 className="h-3.5 w-3.5" />
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    if (!newPeriodSubject.trim()) return;
                    setDayOrderSchedule((prev) => ({
                      ...prev,
                      [selectedDoView]: [
                        ...(prev[selectedDoView] || []),
                        {
                          id: 'do_' + Date.now(),
                          period: newPeriodTime.trim() || 'Extra Period',
                          subject: newPeriodSubject.trim(),
                          materials: newPeriodMaterials.trim() || 'Notebook'
                        }
                      ]
                    }));
                    setNewPeriodTime('');
                    setNewPeriodSubject('');
                    setNewPeriodMaterials('');
                  }}
                  className="mt-3 grid grid-cols-3 gap-2"
                >
                  <input
                    type="text"
                    placeholder="Period"
                    value={newPeriodTime}
                    onChange={(e) => setNewPeriodTime(e.target.value)}
                    className="rounded-xl border border-slate-200 bg-transparent px-2.5 py-2 text-xs"
                  />
                  <input
                    type="text"
                    placeholder="Subject"
                    value={newPeriodSubject}
                    onChange={(e) => setNewPeriodSubject(e.target.value)}
                    className="rounded-xl border border-slate-200 bg-transparent px-2.5 py-2 text-xs"
                  />
                  <div className="flex gap-1">
                    <input
                      type="text"
                      placeholder="Materials"
                      value={newPeriodMaterials}
                      onChange={(e) => setNewPeriodMaterials(e.target.value)}
                      className="w-full rounded-xl border border-slate-200 bg-transparent px-2.5 py-2 text-xs"
                    />
                    <button type="submit" className="rounded-xl bg-violet-600 px-3 text-xs font-bold text-white">+</button>
                  </div>
                </form>
              </div>
            )}

            {collegeSubTab === 'components' && (
              <div className={`rounded-2xl border p-4 ${cardBg}`}>
                <h2 className="text-base font-extrabold text-rose-600">Components & Assignment Deadlines</h2>
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    if (!compSubject.trim() || !compTitle.trim() || !compDueDate) return;
                    setComponents((p) => [
                      { id: 'c_' + Date.now(), subject: compSubject.trim(), title: compTitle.trim(), dueDate: compDueDate, reminderTime: compReminderTime, done: false },
                      ...p
                    ]);
                    setAlarms((p) => [
                      ...p,
                      { id: Date.now() + 1, time: compReminderTime, label: `Component Due: ${compSubject} - ${compTitle}`, tone: 'loud_siren', snoozeMins: 10, active: true }
                    ]);
                    setCompSubject('');
                    setCompTitle('');
                  }}
                  className="mt-3 space-y-2"
                >
                  <div className="grid grid-cols-2 gap-2">
                    <input type="text" placeholder="Subject (e.g., MC HR-RD)" value={compSubject} onChange={(e) => setCompSubject(e.target.value)} className="rounded-xl border border-slate-200 bg-transparent px-3 py-2 text-xs" required />
                    <input type="text" placeholder="Component / Assignment" value={compTitle} onChange={(e) => setCompTitle(e.target.value)} className="rounded-xl border border-slate-200 bg-transparent px-3 py-2 text-xs" required />
                  </div>
                  <div className="grid grid-cols-3 gap-2">
                    <input type="date" value={compDueDate} onChange={(e) => setCompDueDate(e.target.value)} className="rounded-xl border border-slate-200 bg-transparent px-2.5 py-2 text-xs font-bold" required />
                    <input type="time" value={compReminderTime} onChange={(e) => setCompReminderTime(e.target.value)} className="rounded-xl border border-slate-200 bg-transparent px-2.5 py-2 text-xs font-bold" />
                    <button type="submit" className="rounded-xl bg-rose-600 px-3 py-2 text-xs font-extrabold text-white">+ Add & Alarm</button>
                  </div>
                </form>

                <div className="mt-4 space-y-2.5">
                  {components.map((c) => {
                    const days = getDaysLeft(c.dueDate);
                    return (
                      <div key={c.id} className="flex items-center justify-between rounded-xl border border-rose-200/70 bg-rose-50/40 dark:bg-slate-800/70 p-3 text-xs">
                        <div>
                          <span className="rounded-md bg-violet-100 px-2 py-0.5 text-[10px] font-extrabold text-violet-800">{c.subject}</span>
                          <span className="ml-2 font-extrabold text-rose-600">{c.done ? 'Submitted ✓' : `${days} days left`}</span>
                          <p className={`mt-1 font-bold ${c.done ? 'line-through text-slate-400' : ''}`}>{c.title}</p>
                          <p className="text-[10px] text-slate-500">Due: {c.dueDate}</p>
                        </div>
                        <button
                          onClick={() => setComponents((p) => p.map((item) => (item.id === c.id ? { ...item, done: !item.done } : item)))}
                          className={`rounded-lg px-2.5 py-1 text-[10px] font-bold ${c.done ? 'bg-emerald-600 text-white' : 'bg-slate-200 text-slate-800'}`}
                        >
                          {c.done ? 'Done ✓' : 'Mark Done'}
                        </button>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            {collegeSubTab === 'exams' && (
              <div className={`rounded-2xl border p-4 ${cardBg}`}>
                <h2 className="text-base font-extrabold text-indigo-600">SMC Exam Schedule & Countdowns</h2>
                <div className="mt-3 space-y-2.5">
                  {sortedExams.map((ex) => {
                    const days = getDaysLeft(ex.date);
                    return (
                      <div key={ex.id} className="flex items-center justify-between rounded-xl border border-indigo-200/80 bg-indigo-50/40 dark:bg-slate-800/70 p-3 text-xs">
                        <div>
                          <p className="font-extrabold text-sm">{ex.subject}</p>
                          <p className="text-[11px] text-slate-600 dark:text-slate-300">📅 {ex.date} • {ex.syllabus}</p>
                        </div>
                        <span className={`rounded-xl px-3 py-1.5 font-extrabold ${days <= 5 ? 'bg-rose-600 text-white' : 'bg-indigo-600 text-white'}`}>
                          {days < 0 ? 'Completed' : `${days} Days Left`}
                        </span>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            {collegeSubTab === 'calendar' && (
              <div className={`rounded-2xl border p-4 ${cardBg}`}>
                <h2 className="text-base font-extrabold text-teal-600">Stella Maris Calendar (Dec 2026 – Apr 2027)</h2>
                <p className="text-xs text-slate-500">All working days, working Saturdays, CA dates & holidays synced.</p>
                <div className="mt-3 max-h-80 space-y-1.5 overflow-y-auto text-xs">
                  {Object.entries(SMC_ACADEMIC_CALENDAR).map(([date, info]) => (
                    <div key={date} className="flex items-center justify-between rounded-lg bg-slate-500/5 px-3 py-2">
                      <span className="font-bold">{date}</span>
                      <span className={`rounded-full px-2 py-0.5 text-[10px] font-extrabold ${info.dayOrder === 'Holiday' ? 'bg-rose-100 text-rose-700' : 'bg-indigo-100 text-indigo-800'}`}>
                        {info.dayOrder}
                      </span>
                      <span className="text-[11px] text-slate-500 truncate max-w-[140px]">{info.event || 'Regular Working Day'}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}

        {/* ================= UPSC CSE PREPARATION TAB ================= */}
        {activeTab === 'upsc' && (
          <div className={`rounded-2xl border p-4 ${cardBg}`}>
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-base font-extrabold text-sky-600 flex items-center gap-1.5">
                  <Award className="h-5 w-5" /> UPSC CSE Syllabus & Portion Tracker
                </h2>
                <p className="text-xs text-slate-500">Track Prelims, CSAT, Mains GS & Current Affairs coverage.</p>
              </div>
              <span className="rounded-2xl bg-sky-600 px-3 py-1.5 text-sm font-extrabold text-white">
                {upscPercent}%
              </span>
            </div>

            <div className="mt-3 h-2.5 w-full overflow-hidden rounded-full bg-sky-100">
              <div className="h-full bg-gradient-to-r from-sky-500 to-indigo-600 transition-all" style={{ width: `${upscPercent}%` }} />
            </div>

            {/* Add UPSC Topic */}
            <form
              onSubmit={(e) => {
                e.preventDefault();
                if (!newUpscSubject.trim() || !newUpscTopic.trim()) return;
                setUpscTopics((p) => [
                  ...p,
                  { id: 'u_' + Date.now(), stage: newUpscStage, subject: newUpscSubject.trim(), topic: newUpscTopic.trim(), done: false }
                ]);
                setNewUpscSubject('');
                setNewUpscTopic('');
              }}
              className="mt-4 space-y-2"
            >
              <div className="grid grid-cols-2 gap-2">
                <select
                  value={newUpscStage}
                  onChange={(e) => setNewUpscStage(e.target.value)}
                  className="rounded-xl border border-slate-200 bg-transparent px-2.5 py-2 text-xs font-bold"
                >
                  <option value="Prelims GS-I" className="text-slate-900">Prelims GS-I</option>
                  <option value="Prelims CSAT" className="text-slate-900">Prelims CSAT</option>
                  <option value="Mains GS-I to IV" className="text-slate-900">Mains GS-I to IV</option>
                  <option value="Mains Essay & Opt" className="text-slate-900">Mains Essay & Optional</option>
                </select>
                <input
                  type="text"
                  placeholder="Subject (e.g., Polity / Economy)"
                  value={newUpscSubject}
                  onChange={(e) => setNewUpscSubject(e.target.value)}
                  className="rounded-xl border border-slate-200 bg-transparent px-3 py-2 text-xs"
                />
              </div>
              <div className="flex gap-2">
                <input
                  type="text"
                  placeholder="Book / Portion to cover (e.g., NCERT Class 11 Geography)"
                  value={newUpscTopic}
                  onChange={(e) => setNewUpscTopic(e.target.value)}
                  className="flex-1 rounded-xl border border-slate-200 bg-transparent px-3 py-2 text-xs"
                />
                <button type="submit" className="rounded-xl bg-sky-600 px-3.5 py-2 text-xs font-extrabold text-white">
                  + Add
                </button>
              </div>
            </form>

            {/* UPSC Syllabus Checklist */}
            <div className="mt-4 space-y-2">
              {upscTopics.map((item) => (
                <div
                  key={item.id}
                  onClick={() => setUpscTopics((p) => p.map((u) => (u.id === item.id ? { ...u, done: !u.done } : u)))}
                  className={`cursor-pointer flex items-center justify-between rounded-xl border p-3 text-xs transition ${
                    item.done ? 'border-emerald-200 bg-emerald-50/60 dark:bg-emerald-950/20' : 'border-sky-100 bg-sky-50/40 dark:bg-slate-800/60'
                  }`}
                >
                  <div>
                    <span className="rounded-md bg-sky-100 px-2 py-0.5 text-[10px] font-extrabold text-sky-800">{item.stage}</span>
                    <span className="ml-2 font-bold text-slate-500">{item.subject}</span>
                    <p className={`mt-1 font-extrabold ${item.done ? 'line-through text-slate-400' : ''}`}>{item.topic}</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className={`h-5 w-5 ${item.done ? 'text-emerald-600' : 'text-slate-300'}`} />
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        setUpscTopics((p) => p.filter((u) => u.id !== item.id));
                      }}
                      className="text-slate-400"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ================= PLANNER MATRIX & ALARMS TAB (DEC 2026 - APR 2027 ONLY) ================= */}
        {activeTab === 'planner' && (
          <>
            <div className={`rounded-2xl border p-4 ${cardBg}`}>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <h2 className="text-base font-extrabold text-indigo-600">Monthly Matrix (Dec 2026 – Apr 2027)</h2>
                  <p className="text-xs text-slate-500">Tap to tick (✓). Past months removed.</p>
                </div>
                <select
                  value={`${matrixYear}-${matrixMonth}`}
                  onChange={(e) => {
                    const [y, m] = e.target.value.split('-').map(Number);
                    setMatrixYear(y);
                    setMatrixMonth(m);
                  }}
                  className="rounded-xl border border-indigo-200 bg-indigo-50 px-3 py-1.5 text-xs font-extrabold text-indigo-900"
                >
                  {ALLOWED_MATRIX_MONTHS.map((m) => (
                    <option key={m.label} value={`${m.year}-${m.month}`}>{m.label}</option>
                  ))}
                </select>
              </div>

              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  if (!newMatrixTask.trim()) return;
                  setMatrixTasks((p) => [...p, { id: 'm' + Date.now(), title: newMatrixTask.trim() }]);
                  setNewMatrixTask('');
                }}
                className="mt-3 flex gap-2"
              >
                <input
                  type="text"
                  placeholder="Add daily row..."
                  value={newMatrixTask}
                  onChange={(e) => setNewMatrixTask(e.target.value)}
                  className="flex-1 rounded-xl border border-slate-200 bg-transparent px-3 py-2 text-xs"
                />
                <button type="submit" className="rounded-xl bg-indigo-600 px-3 py-2 text-xs font-bold text-white">+ Row</button>
              </form>

              <div className="mt-4 overflow-x-auto rounded-xl border border-slate-200 dark:border-slate-800">
                <table className="w-full border-collapse text-left text-xs">
                  <thead>
                    <tr className="bg-indigo-600 text-white">
                      <th className="sticky left-0 z-10 min-w-[135px] bg-indigo-600 px-3 py-2 font-bold">To-Do</th>
                      {Array.from({ length: daysInSelectedMonth }, (_, i) => i + 1).map((day) => (
                        <th key={day} className="min-w-[28px] border-l border-indigo-500 px-1 py-2 text-center">{day}</th>
                      ))}
                      <th className="min-w-[54px] border-l border-indigo-500 px-2 py-2 text-center font-bold">Score</th>
                    </tr>
                  </thead>
                  <tbody>
                    {matrixTasks.map((task) => {
                      const rowLogs = matrixLogs[monthKey]?.[task.id] || {};
                      const completedCount = Object.values(rowLogs).filter(Boolean).length;
                      return (
                        <tr key={task.id} className="border-t border-slate-200 dark:border-slate-800">
                          <td className={`sticky left-0 z-10 px-2.5 py-2 font-medium ${darkMode ? 'bg-slate-900' : 'bg-white'}`}>
                            <span className="truncate block max-w-[120px]">{task.title}</span>
                          </td>
                          {Array.from({ length: daysInSelectedMonth }, (_, i) => i + 1).map((day) => {
                            const isChecked = !!rowLogs[day];
                            const missed = !isChecked && isPastDay(day);
                            return (
                              <td
                                key={day}
                                onClick={() => toggleMatrixCell(task.id, day)}
                                className="cursor-pointer border-l border-slate-200 dark:border-slate-800 p-1 text-center"
                              >
                                {isChecked ? (
                                  <span className="inline-flex h-5 w-5 items-center justify-center rounded-md bg-emerald-500 text-white font-bold">✓</span>
                                ) : missed ? (
                                  <span className="inline-flex h-5 w-5 items-center justify-center rounded-md bg-rose-100 text-rose-600 font-bold">✕</span>
                                ) : (
                                  <span className="inline-flex h-5 w-5 items-center justify-center rounded-md border border-slate-300 dark:border-slate-700" />
                                )}
                              </td>
                            );
                          })}
                          <td className="border-l border-slate-200 dark:border-slate-800 px-2 py-2 text-center font-extrabold text-indigo-600">
                            {completedCount}/{daysInSelectedMonth}
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>

            {/* LOUD ALARMS + NATIVE CLOCK HELPER */}
            <div className={`rounded-2xl border p-4 ${cardBg}`}>
              <div className="flex items-center justify-between">
                <h2 className="text-base font-extrabold text-rose-600">Loud Alarms & Snooze</h2>
                <button
                  onClick={() => triggerFullScreenAlarm({ time: newAlarmTime, label: newAlarmLabel || 'Loud Alarm Test', tone: newAlarmTone, snoozeMins: newAlarmSnooze })}
                  className="flex items-center gap-1 rounded-xl bg-rose-600 px-3 py-1.5 text-xs font-extrabold text-white"
                >
                  <Volume2 className="h-3.5 w-3.5" /> Test Loud Alarm
                </button>
              </div>

              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  setAlarms((p) => [
                    ...p,
                    { id: Date.now(), time: newAlarmTime, label: newAlarmLabel.trim() || 'OviVerse Alarm', tone: newAlarmTone, snoozeMins: Number(newAlarmSnooze), active: true }
                  ]);
                  setNewAlarmLabel('');
                }}
                className="mt-3 grid grid-cols-2 gap-2"
              >
                <input type="time" value={newAlarmTime} onChange={(e) => setNewAlarmTime(e.target.value)} className="rounded-xl border border-slate-200 bg-transparent px-3 py-2 text-xs font-bold" required />
                <input type="text" placeholder="Alarm label" value={newAlarmLabel} onChange={(e) => setNewAlarmLabel(e.target.value)} className="rounded-xl border border-slate-200 bg-transparent px-3 py-2 text-xs" />
                <select value={newAlarmTone} onChange={(e) => { setNewAlarmTone(e.target.value); playLoudAlarmTone(e.target.value); }} className="rounded-xl border border-slate-200 bg-transparent px-3 py-2 text-xs">
                  {RINGTONES.map((r) => (
                    <option key={r.id} value={r.id} className="text-slate-900">{r.name}</option>
                  ))}
                </select>
                <select value={newAlarmSnooze} onChange={(e) => setNewAlarmSnooze(Number(e.target.value))} className="rounded-xl border border-slate-200 bg-transparent px-3 py-2 text-xs">
                  {[5, 10, 15, 30].map((m) => (
                    <option key={m} value={m} className="text-slate-900">Snooze: {m} mins</option>
                  ))}
                </select>
                <button type="submit" className="col-span-2 rounded-xl bg-rose-600 py-2.5 text-xs font-extrabold text-white">+ Save Alarm</button>
              </form>

              <div className="mt-3 space-y-2">
                {alarms.map((al) => (
                  <div key={al.id} className="flex items-center justify-between rounded-xl border border-slate-200/70 dark:border-slate-800 p-3 text-xs">
                    <div>
                      <p className="font-extrabold text-sm">{al.time} <span className="text-xs font-normal text-slate-500">• {al.label}</span></p>
                      <p className="text-[10px] text-slate-500">Snooze: {al.snoozeMins}m</p>
                    </div>
                    <button onClick={() => setAlarms((p) => p.filter((a) => a.id !== al.id))} className="text-rose-500">
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </>
        )}

        {/* ================= MONEY TAB ================= */}
        {activeTab === 'money' && (
          <div className="space-y-4">
            <div className="rounded-3xl bg-gradient-to-br from-emerald-600 to-teal-700 p-5 text-white shadow-md">
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold uppercase text-emerald-100">Current Cash Balance</span>
                <div className="flex items-center gap-1 text-xs">
                  <span>Opening: ₹</span>
                  <input
                    type="number"
                    value={startingBalance}
                    onChange={(e) => setStartingBalance(Number(e.target.value))}
                    className="w-20 rounded-lg bg-white/20 px-2 py-0.5 text-right font-bold text-white outline-none"
                  />
                </div>
              </div>
              <h2 className="mt-2 text-4xl font-extrabold">₹{currentBalance}</h2>
              <div className="mt-3 flex gap-4 text-xs font-bold">
                <span className="text-emerald-200">+₹{totalIncome} Income</span>
                <span className="text-rose-200">-₹{totalExpense} Expense</span>
              </div>
            </div>

            <div className={`rounded-2xl border p-4 ${cardBg}`}>
              <div className="flex gap-2 mb-3">
                <button type="button" onClick={() => setTxType('income')} className={`flex-1 rounded-xl py-2 text-xs font-extrabold ${txType === 'income' ? 'bg-emerald-600 text-white' : 'bg-emerald-50 text-emerald-800'}`}>+ Income</button>
                <button type="button" onClick={() => setTxType('expense')} className={`flex-1 rounded-xl py-2 text-xs font-extrabold ${txType === 'expense' ? 'bg-rose-600 text-white' : 'bg-rose-50 text-rose-800'}`}>- Expense</button>
              </div>
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  if (!txTitle.trim() || !txAmount) return;
                  setTransactions((p) => [{ id: Date.now(), type: txType, title: txTitle.trim(), amount: Number(txAmount), date: todayStr }, ...p]);
                  setTxTitle('');
                  setTxAmount('');
                }}
                className="flex gap-2"
              >
                <input type="text" placeholder="Description" value={txTitle} onChange={(e) => setTxTitle(e.target.value)} className="flex-1 rounded-xl border border-slate-200 bg-transparent px-3 py-2 text-xs" required />
                <input type="number" placeholder="₹" value={txAmount} onChange={(e) => setTxAmount(e.target.value)} className="w-20 rounded-xl border border-slate-200 bg-transparent px-3 py-2 text-xs font-bold" required />
                <button type="submit" className="rounded-xl bg-slate-900 px-3.5 py-2 text-xs font-bold text-white">Save</button>
              </form>
              <div className="mt-3 space-y-2">
                {transactions.map((tx) => (
                  <div key={tx.id} className="flex items-center justify-between rounded-xl bg-slate-500/5 px-3 py-2 text-xs">
                    <span>{tx.title}</span>
                    <span className={`font-extrabold ${tx.type === 'income' ? 'text-emerald-600' : 'text-rose-600'}`}>
                      {tx.type === 'income' ? `+₹${tx.amount}` : `-₹${tx.amount}`}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* ================= PIN-PROTECTED GRATITUDE JOURNAL TAB ================= */}
        {activeTab === 'journal' && (
          <>
            {requiresPinScreen ? (
              <form onSubmit={handlePinVerify} className={`rounded-3xl border p-6 text-center shadow-md ${cardBg}`}>
                <div className="mx-auto mb-3 flex h-14 w-14 items-center justify-center rounded-2xl bg-pink-100 text-pink-600">
                  <Lock className="h-7 w-7" />
                </div>
                <h2 className="text-base font-extrabold">Private Gratitude Journal</h2>
                <p className="mt-1 text-xs text-slate-500">Enter your 4-digit PIN to read & write entries</p>
                <input
                  type="password"
                  maxLength={4}
                  inputMode="numeric"
                  value={pinInput}
                  onChange={(e) => setPinInput(e.target.value)}
                  placeholder="••••"
                  className="mt-4 w-40 rounded-2xl border border-pink-300 bg-transparent py-2.5 text-center text-2xl font-extrabold tracking-[0.4em] outline-none"
                />
                {pinError && <p className="mt-2 text-xs font-bold text-rose-500">{pinError}</p>}
                <button type="submit" className="mt-4 block w-full rounded-2xl bg-pink-600 py-3 text-xs font-extrabold text-white">
                  Unlock Journal
                </button>
              </form>
            ) : (
              <div className={`rounded-3xl border border-pink-200/80 p-5 ${cardBg}`}>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2.5">
                    <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-tr from-pink-600 to-rose-400 text-white shadow-sm">
                      <BookHeart className="h-6 w-6" />
                    </div>
                    <div>
                      <h2 className="text-base font-extrabold text-pink-600">Ovi’s Gratitude Journal</h2>
                      <p className="text-xs text-slate-500">Protected space for reflections, wins & mood</p>
                    </div>
                  </div>
                  {hasPin && (
                    <button onClick={() => setIsUnlocked(false)} className="rounded-xl bg-pink-100 px-2.5 py-1 text-[10px] font-bold text-pink-800 flex items-center gap-1">
                      <Lock className="h-3 w-3" /> Lock
                    </button>
                  )}
                </div>

                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    if (!journalGratitude.trim() && !journalWin.trim()) return;
                    setJournalEntries((p) => [
                      { id: 'j_' + Date.now(), date: todayStr, mood: journalEndMood, gratitude: journalGratitude.trim(), win: journalWin.trim() },
                      ...p
                    ]);
                    setJournalGratitude('');
                    setJournalWin('');
                  }}
                  className="mt-4 space-y-3"
                >
                  <textarea
                    rows="3"
                    placeholder="Dear Journal, today I am grateful for..."
                    value={journalGratitude}
                    onChange={(e) => setJournalGratitude(e.target.value)}
                    className="w-full rounded-2xl border border-pink-200 bg-transparent p-3 text-xs outline-none focus:border-pink-500"
                  />
                  <input
                    type="text"
                    placeholder="One personal growth win today..."
                    value={journalWin}
                    onChange={(e) => setJournalWin(e.target.value)}
                    className="w-full rounded-2xl border border-pink-200 bg-transparent px-3 py-2.5 text-xs outline-none focus:border-pink-500"
                  />

                  {/* Mood Selector at the End of Journal Entry */}
                  <div>
                    <label className="text-[11px] font-bold text-slate-500">Ending Mood for this Entry:</label>
                    <div className="mt-1.5 flex flex-wrap gap-1.5">
                      {HOME_MOODS.map((m) => {
                        const label = `${m.emoji} ${m.label}`;
                        return (
                          <button
                            key={label}
                            type="button"
                            onClick={() => setJournalEndMood(label)}
                            className={`rounded-full px-3 py-1 text-xs font-bold ${
                              journalEndMood === label ? 'bg-pink-600 text-white' : 'bg-pink-50 text-pink-800'
                            }`}
                          >
                            {label}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <button type="submit" className="w-full rounded-2xl bg-pink-600 py-3 text-xs font-extrabold text-white shadow-sm">
                    Save Protected Entry
                  </button>
                </form>

                <div className="mt-5 space-y-3">
                  {journalEntries.map((entry) => (
                    <div key={entry.id} className="rounded-2xl border border-pink-100 bg-pink-50/40 dark:bg-slate-800/70 p-3.5 text-xs">
                      <div className="flex items-center justify-between">
                        <span className="rounded-full bg-pink-600 px-2.5 py-0.5 text-[10px] font-extrabold text-white">
                          {entry.mood} • {entry.date}
                        </span>
                        <button onClick={() => setJournalEntries((p) => p.filter((j) => j.id !== entry.id))} className="text-slate-400">
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      </div>
                      {entry.gratitude && <p className="mt-2 leading-relaxed">{entry.gratitude}</p>}
                      {entry.win && <p className="mt-1.5 font-bold text-pink-700 dark:text-pink-300">🌱 Win: {entry.win}</p>}
                    </div>
                  ))}
                </div>
              </div>
            )}
          </>
        )}

        {/* ================= SETTINGS PAGE (OPENED BY TAPPING TOP-LEFT OVI LOGO) ================= */}
        {activeTab === 'settings' && (
          <div className="space-y-4">
            <div className={`rounded-3xl border p-5 ${cardBg}`}>
              <h2 className="text-base font-extrabold text-indigo-600 flex items-center gap-2">
                <Settings className="h-5 w-5" /> OviVerse App Settings
              </h2>
              <p className="text-xs text-slate-500">Opened from your Ovi logo. Customize theme, PIN security, notifications & goals.</p>

              <div className="mt-4 space-y-4 text-xs">
                {/* Dark Mode Toggle */}
                <div className="flex items-center justify-between rounded-2xl bg-slate-500/5 p-3.5">
                  <div>
                    <p className="font-extrabold">Appearance Mode</p>
                    <p className="text-[11px] text-slate-500">Switch between Light & Dark theme</p>
                  </div>
                  <button
                    onClick={() => setDarkMode(!darkMode)}
                    className="rounded-xl bg-indigo-600 px-3.5 py-2 font-extrabold text-white"
                  >
                    {darkMode ? 'Switch to Light ☀️' : 'Switch to Dark 🌙'}
                  </button>
                </div>

                {/* App / Journal 4-Digit PIN Lock */}
                <div className="rounded-2xl border border-pink-200/70 bg-pink-50/40 dark:bg-slate-800/50 p-3.5 space-y-2.5">
                  <p className="font-extrabold text-pink-700 flex items-center gap-1.5">
                    <ShieldCheck className="h-4 w-4" /> App & Gratitude Journal PIN Lock
                  </p>
                  <div className="grid grid-cols-2 gap-2">
                    <input
                      type="password"
                      maxLength={4}
                      inputMode="numeric"
                      placeholder="Set 4-digit PIN"
                      value={profile.appPin || ''}
                      onChange={(e) => setProfile((p) => ({ ...p, appPin: e.target.value.replace(/\D/g, '').slice(0, 4) }))}
                      className="rounded-xl border border-pink-200 bg-white px-3 py-2 text-center font-extrabold text-slate-900"
                    />
                    <select
                      value={profile.lockMode || 'journal'}
                      onChange={(e) => setProfile((p) => ({ ...p, lockMode: e.target.value }))}
                      className="rounded-xl border border-pink-200 bg-white px-2.5 py-2 font-bold text-slate-900"
                    >
                      <option value="journal">Lock Journal Only</option>
                      <option value="app">Lock Entire App</option>
                    </select>
                  </div>
                </div>

                {/* Zomato-Style Smart Notification Tester */}
                <div className="rounded-2xl border border-amber-200/70 bg-amber-50/50 dark:bg-slate-800/50 p-3.5 space-y-2">
                  <p className="font-extrabold text-amber-800 dark:text-amber-300">Smart Reminder Notifications</p>
                  <p className="text-[11px] text-slate-600 dark:text-slate-300">
                    If notifications don't pop up over YouTube: open Android <b>Settings → Apps → Chrome → Notifications → ovi-verse.vercel.app</b> and enable <b>Pop on screen</b> + set Chrome Battery to <b>Unrestricted</b>.
                  </p>
                  <button
                    onClick={() => {
                      const randomMsg = ZOMATO_STYLE_NUDGES[Math.floor(Math.random() * ZOMATO_STYLE_NUDGES.length)];
                      sendSmartNotification('OviVerse Smart Nudge ✨', randomMsg);
                    }}
                    className="w-full rounded-xl bg-amber-500 py-2.5 font-extrabold text-white"
                  >
                    🔔 Send Test Personalized Message Now
                  </button>
                </div>

                {/* Personal Goals */}
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="font-bold text-slate-500">Display Name</label>
                    <input
                      type="text"
                      value={profile.name}
                      onChange={(e) => setProfile((p) => ({ ...p, name: e.target.value }))}
                      className="mt-1 w-full rounded-xl border border-slate-200 bg-transparent px-3 py-2 font-bold"
                    />
                  </div>
                  <div>
                    <label className="font-bold text-slate-500">Daily Calorie Goal (kcal)</label>
                    <input
                      type="number"
                      value={profile.calorieGoal}
                      onChange={(e) => setProfile((p) => ({ ...p, calorieGoal: Number(e.target.value) }))}
                      className="mt-1 w-full rounded-xl border border-slate-200 bg-transparent px-3 py-2 font-bold"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </main>

      {/* MULTI-ITEM FOOD MODAL */}
      {showFoodModal && (
        <div className="fixed inset-0 z-40 flex items-end sm:items-center justify-center bg-black/50 p-4">
          <div className={`w-full max-w-md rounded-3xl p-5 shadow-xl ${darkMode ? 'bg-slate-900 text-white' : 'bg-white text-slate-900'}`}>
            <div className="flex items-center justify-between">
              <h3 className="text-base font-extrabold text-amber-600">Log Meal & Weight-Gain Fuel</h3>
              <button onClick={() => setShowFoodModal(false)} className="rounded-full p-1 text-slate-400">
                <X className="h-5 w-5" />
              </button>
            </div>
            <div className="mt-3 flex flex-wrap gap-1.5">
              {['Breakfast', 'Brunch', 'Lunch', 'Evening Snack', 'Dinner', 'Anytime'].map((tag) => (
                <button
                  key={tag}
                  type="button"
                  onClick={() => setMealTag(tag)}
                  className={`rounded-full px-3 py-1 text-xs font-bold ${mealTag === tag ? 'bg-amber-500 text-white' : 'bg-amber-50 text-amber-800'}`}
                >
                  {tag}
                </button>
              ))}
            </div>
            <div className="mt-3 flex gap-1.5">
              <select value={selectedPreset} onChange={(e) => setSelectedPreset(e.target.value)} className="flex-1 rounded-xl border border-slate-200 bg-transparent px-2.5 py-2 text-xs">
                {INDIAN_FOOD_DB.map((f) => (
                  <option key={f.name} value={f.name} className="text-slate-900">{f.name} ({f.kcal} kcal)</option>
                ))}
              </select>
              <input type="number" step="0.5" min="0.5" value={presetQty} onChange={(e) => setPresetQty(e.target.value)} className="w-14 rounded-xl border border-slate-200 bg-transparent px-2 py-2 text-center text-xs font-bold" />
              <button type="button" onClick={addPresetToPending} className="rounded-xl bg-amber-500 px-3 py-2 text-xs font-extrabold text-white">+ Add</button>
            </div>
            <div className="mt-3 max-h-32 overflow-y-auto rounded-xl bg-amber-50/70 dark:bg-slate-800 p-3 text-xs">
              <p className="font-bold text-amber-800 dark:text-amber-300">Basket ({pendingMealItems.reduce((s, i) => s + i.kcal, 0)} kcal):</p>
              {pendingMealItems.map((item) => (
                <div key={item.id} className="mt-1 flex justify-between">
                  <span>{item.name} ({item.kcal} kcal)</span>
                  <button onClick={() => setPendingMealItems((p) => p.filter((x) => x.id !== item.id))} className="text-rose-500">✕</button>
                </div>
              ))}
            </div>
            <button onClick={saveCompleteMeal} disabled={pendingMealItems.length === 0} className="mt-4 w-full rounded-2xl bg-emerald-600 py-3 text-xs font-extrabold text-white disabled:opacity-40">
              Save Meal ({pendingMealItems.reduce((s, i) => s + i.kcal, 0)} kcal)
            </button>
          </div>
        </div>
      )}

      {/* OVIAI CHATBOT DRAWER */}
      {showChat && (
        <div className="fixed inset-0 z-40 flex items-end sm:items-center justify-center bg-black/50 p-4">
          <div className={`flex h-[75vh] w-full max-w-md flex-col rounded-3xl p-4 shadow-xl ${darkMode ? 'bg-slate-900 text-white' : 'bg-white text-slate-900'}`}>
            <div className="flex items-center justify-between border-b pb-3 border-slate-200 dark:border-slate-800">
              <div className="flex items-center gap-2">
                <Sparkles className="h-5 w-5 text-indigo-600" />
                <h3 className="text-sm font-extrabold">OviAI Assistant</h3>
              </div>
              <button onClick={() => setShowChat(false)}><X className="h-5 w-5 text-slate-400" /></button>
            </div>
            <div className="flex-1 space-y-3 overflow-y-auto py-3 text-xs">
              {chatMessages.map((msg, idx) => (
                <div key={idx} className={`max-w-[85%] rounded-2xl px-3.5 py-2.5 whitespace-pre-line ${msg.role === 'user' ? 'ml-auto bg-indigo-600 text-white' : 'bg-slate-100 dark:bg-slate-800'}`}>
                  {msg.text}
                </div>
              ))}
            </div>
            <form onSubmit={handleSendChat} className="mt-2 flex gap-2 border-t pt-3 border-slate-200 dark:border-slate-800">
              <input type="text" placeholder="Ask Day Order, UPSC, exams, or balance..." value={chatInput} onChange={(e) => setChatInput(e.target.value)} className="flex-1 rounded-xl border border-slate-200 bg-transparent px-3 py-2 text-xs outline-none" />
              <button type="submit" className="rounded-xl bg-indigo-600 px-3.5 py-2 text-white"><Send className="h-4 w-4" /></button>
            </form>
          </div>
        </div>
      )}

      {/* PREMIUM 6-TAB BOTTOM BAR */}
      <nav className={`fixed bottom-0 left-0 right-0 z-30 border-t px-1.5 py-2 backdrop-blur-md ${darkMode ? 'bg-slate-900/95 border-slate-800' : 'bg-white/95 border-slate-200'}`}>
        <div className="mx-auto flex max-w-2xl items-center justify-around">
          {[
            { id: 'home', label: 'Home', icon: Home, activeColor: 'text-indigo-600 bg-indigo-50' },
            { id: 'college', label: 'College', icon: BookOpen, activeColor: 'text-violet-600 bg-violet-50' },
            { id: 'upsc', label: 'UPSC', icon: Award, activeColor: 'text-sky-600 bg-sky-50' },
            { id: 'planner', label: 'Matrix', icon: Calendar, activeColor: 'text-teal-600 bg-teal-50' },
            { id: 'money', label: 'Money', icon: Wallet, activeColor: 'text-emerald-600 bg-emerald-50' },
            { id: 'journal', label: 'Journal', icon: BookHeart, activeColor: 'text-pink-600 bg-pink-50' }
          ].map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex flex-col items-center rounded-xl px-2.5 py-1.5 text-[10px] font-extrabold transition ${
                  isActive ? tab.activeColor : 'text-slate-400'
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
