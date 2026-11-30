import React, { useState, useEffect, useRef } from 'react';
import {
  Home, Calendar, BookOpen, Wallet, Heart, Plus, X,
  Bell, Moon, Sun, Sparkles, Droplets, Flame, Trash2,
  Send, Volume2, ArrowUpRight, ArrowDownLeft,
  Users, CheckCircle2, Briefcase, Clock, AlertTriangle,
  BookHeart, Lock, ShieldCheck, Award, Settings, Edit3, Check, Utensils, CalendarHeart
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

// --- BOARD TIMETABLE (PERIODS 6 TO 10) ---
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

const DEFAULT_UPSC_TOPICS = [
  { id: 'u1', stage: 'Prelims GS-I', subject: 'Indian Polity (Laxmikanth)', topic: 'Fundamental Rights, DPSP & Parliament', done: false },
  { id: 'u2', stage: 'Prelims GS-I', subject: 'Modern Indian History (Spectrum)', topic: '1857 Revolt to Indian Independence', done: false },
  { id: 'u3', stage: 'Prelims GS-I', subject: 'Indian Economy', topic: 'Budget, Monetary Policy & Banking', done: false },
  { id: 'u4', stage: 'Prelims GS-I', subject: 'Geography & Environment', topic: 'NCERT Class 11-12 + Biodiversity & Climate', done: false },
  { id: 'u5', stage: 'Prelims CSAT', subject: 'CSAT Paper II', topic: 'Reading Comprehension & Quantitative Aptitude', done: false },
  { id: 'u6', stage: 'Mains GS-I to IV', subject: 'GS-IV Ethics & Integrity', topic: 'Case Studies & Moral Thinkers', done: false }
];

const RINGTONES = [
  { id: 'loud_siren', name: 'Loud Alarm Siren (Max)', notes: [880, 1174.66, 880, 1174.66, 1318.5] },
  { id: 'sunrise', name: 'Morning Sunrise Chime', notes: [523.25, 659.25, 783.99, 1046.5] },
  { id: 'temple', name: 'Temple Bell Calm', notes: [440, 554.37, 659.25, 880] }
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
  { name: 'Handful of Cashews / Almonds', kcal: 170 },
  { name: 'Paneer Sandwich (1)', kcal: 320 },
  { name: 'Boiled Egg (1)', kcal: 78 },
  { name: 'Filter Coffee / Tea (1 cup)', kcal: 90 }
];

export default function App() {
  const [activeTab, setActiveTab] = useState('home'); // 'home' | 'college' | 'food' | 'upsc' | 'matrix' | 'money' | 'journal' | 'cycle' | 'settings'
  const [darkMode, setDarkMode] = usePersistentState('oviverse_dark', false);
  const todayStr = new Date().toISOString().split('T')[0];

  // User Profile & Security PIN
  const [profile, setProfile] = usePersistentState('oviverse_profile', {
    name: 'Ovi',
    waterGoal: 2500,
    calorieGoal: 2000,
    appPin: '',
    lockMode: 'journal',
    morningBriefingTime: '09:00'
  });

  // PIN Lock State
  const [isUnlocked, setIsUnlocked] = useState(false);
  const [pinInput, setPinInput] = useState('');
  const [pinError, setPinError] = useState('');

  // Custom Mood Emojis
  const [customMoods, setCustomMoods] = usePersistentState('oviverse_mood_options', [
    { emoji: '😊', label: 'Happy' },
    { emoji: '😌', label: 'Calm' },
    { emoji: '⚡', label: 'Energetic' },
    { emoji: '😴', label: 'Tired' },
    { emoji: '😟', label: 'Stressed' },
    { emoji: '🥹', label: 'Grateful' }
  ]);
  const [newEmojiIcon, setNewEmojiIcon] = useState('');
  const [newEmojiLabel, setNewEmojiLabel] = useState('');
  const [moodLogs, setMoodLogs] = usePersistentState('oviverse_mood_logs', {});
  const todayMood = moodLogs[todayStr] || '';

  // College State + Edit States
  const calendarEntryToday = SMC_ACADEMIC_CALENDAR[todayStr];
  const [manualDayOrder, setManualDayOrder] = usePersistentState('oviverse_manual_do', '');
  const activeDayOrder =
    manualDayOrder ||
    (calendarEntryToday?.dayOrder?.startsWith('Day Order') ? calendarEntryToday.dayOrder : 'Day Order 4');

  const [selectedDoView, setSelectedDoView] = useState('Day Order 1');
  const [collegeSubTab, setCollegeSubTab] = useState('timetable');
  const [dayOrderSchedule, setDayOrderSchedule] = usePersistentState('oviverse_do_schedule_v2', DEFAULT_TIMETABLE);
  const [packedToday, setPackedToday] = usePersistentState('oviverse_packed_today', {});

  // Timetable Add/Edit
  const [editingPeriodId, setEditingPeriodId] = useState(null);
  const [newPeriodTime, setNewPeriodTime] = useState('');
  const [newPeriodSubject, setNewPeriodSubject] = useState('');
  const [newPeriodMaterials, setNewPeriodMaterials] = useState('');

  // Components Add/Edit
  const [components, setComponents] = usePersistentState('oviverse_components_v2', [
    { id: 'c_iii', subject: 'All Subjects', title: 'Last Date for III Component Submission', dueDate: '2027-03-15', reminderTime: '09:00', done: false },
    { id: 'c_proj', subject: 'BBA Project', title: 'Submission of Projects / Dissertations', dueDate: '2027-03-23', reminderTime: '09:00', done: false }
  ]);
  const [editingCompId, setEditingCompId] = useState(null);
  const [compSubject, setCompSubject] = useState('');
  const [compTitle, setCompTitle] = useState('');
  const [compDueDate, setCompDueDate] = useState('');

  // Exams Add/Edit
  const [exams, setExams] = usePersistentState('oviverse_exams_v2', [
    { id: 'ex_ca1', subject: 'CA 1 Examinations (Even Sem)', date: '2027-01-07', syllabus: 'Jan 7 – Jan 12, 2027' },
    { id: 'ex_ca2', subject: 'CA 2 Examinations (Even Sem)', date: '2027-02-25', syllabus: 'Feb 25 – Mar 2, 2027' },
    { id: 'ex_end', subject: 'End Semester Examinations Begin', date: '2027-03-31', syllabus: 'Full Semester Portion' }
  ]);
  const [editingExamId, setEditingExamId] = useState(null);
  const [examSubject, setExamSubject] = useState('');
  const [examDate, setExamDate] = useState('');
  const [examSyllabus, setExamSyllabus] = useState('');

  // Food & Weight-Gain Fuel Hub
  const [foodLogs, setFoodLogs] = usePersistentState('oviverse_food_logs', []);
  const [mealTag, setMealTag] = useState('Breakfast');
  const [pendingMealItems, setPendingMealItems] = useState([]);
  const [selectedPreset, setSelectedPreset] = useState(INDIAN_FOOD_DB[0].name);
  const [presetQty, setPresetQty] = useState(1);
  const [customFoodName, setCustomFoodName] = useState('');
  const [customFoodKcal, setCustomFoodKcal] = useState('');
  const [waterLogs, setWaterLogs] = usePersistentState('oviverse_water', {});
  const todayWater = waterLogs[todayStr] || 0;

  // UPSC CSE Tracker + Edit
  const [upscTopics, setUpscTopics] = usePersistentState('oviverse_upsc', DEFAULT_UPSC_TOPICS);
  const [editingUpscId, setEditingUpscId] = useState(null);
  const [newUpscStage, setNewUpscStage] = useState('Prelims GS-I');
  const [newUpscSubject, setNewUpscSubject] = useState('');
  const [newUpscTopic, setNewUpscTopic] = useState('');

  // Monthly Matrix (Dec 2026 - Apr 2027)
  const [matrixYear, setMatrixYear] = useState(2026);
  const [matrixMonth, setMatrixMonth] = useState(11);
  const [matrixTasks, setMatrixTasks] = usePersistentState('oviverse_matrix_tasks', [
    { id: 'm1', title: 'Wake up & Pack Bag before 9 AM' },
    { id: 'm2', title: 'Drink 2.5L Water' },
    { id: 'm3', title: 'Eat 3 Full Meals + Healthy Snacks' },
    { id: 'm4', title: 'BBA Study & Component Prep' },
    { id: 'm5', title: 'UPSC Newspaper & NCERT Reading' }
  ]);
  const [matrixLogs, setMatrixLogs] = usePersistentState('oviverse_matrix_logs', {});
  const [newMatrixTask, setNewMatrixTask] = useState('');

  // Money Manager + Edit
  const [startingBalance, setStartingBalance] = usePersistentState('oviverse_start_balance', 2000);
  const [transactions, setTransactions] = usePersistentState('oviverse_transactions', [
    { id: 1, type: 'income', title: 'Pocket Money from Parents', amount: 1500, date: todayStr }
  ]);
  const [editingTxId, setEditingTxId] = useState(null);
  const [txType, setTxType] = useState('expense');
  const [txTitle, setTxTitle] = useState('');
  const [txAmount, setTxAmount] = useState('');

  // Book-Style Gratitude Journal + Edit
  const [journalEntries, setJournalEntries] = usePersistentState('oviverse_journal', [
    {
      id: 'j1',
      date: todayStr,
      mood: '🥹 Grateful',
      title: 'A Fresh Organized Start',
      gratitude: 'Grateful for having my Stella Maris Day Order timetable, meals, and UPSC goals cleanly organized in my own app.',
      win: 'Built OviVerse exactly the way I wanted!'
    }
  ]);
  const [editingJournalId, setEditingJournalId] = useState(null);
  const [journalTitle, setJournalTitle] = useState('');
  const [journalGratitude, setJournalGratitude] = useState('');
  const [journalWin, setJournalWin] = useState('');
  const [journalEndMood, setJournalEndMood] = useState('😊 Happy');

  // Cycle Tracker (Discreet Tile Compartment — Supports Backfilling since Aug 2025)
  const [cycleLogs, setCycleLogs] = usePersistentState('oviverse_cycle_logs', [
    { id: 'cy1', startDate: '2025-08-15', note: 'August 2025 baseline record' }
  ]);
  const [cycleDateInput, setCycleDateInput] = useState(todayStr);
  const [cycleNoteInput, setCycleNoteInput] = useState('');

  // Alarms & 9:00 AM Daily College Briefing
  const [alarms, setAlarms] = usePersistentState('oviverse_alarms', [
    { id: 1, time: '09:00', label: 'Daily 9:00 AM College Day Order & Bag Briefing', tone: 'loud_siren', snoozeMins: 5, active: true }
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
      text: 'Vanakkam Ovi! Tap any compartment card on Home, or ask me about today’s Day Order classes, materials to pack, UPSC progress, or your calorie target!'
    }
  ]);

  const todaysClasses = dayOrderSchedule[activeDayOrder] || [];
  const pendingComponents = components.filter((c) => !c.done);
  const sortedExams = [...exams].sort((a, b) => new Date(a.date) - new Date(b.date));
  const sortedCycles = [...cycleLogs].sort((a, b) => new Date(b.startDate) - new Date(a.startDate));

  // --- NOTIFICATION HELPER (OPENS COLLEGE TIMETABLE WHEN TAPPED) ---
  const sendSmartNotification = async (title, body, openTab = 'college') => {
    setNudgeBanner(`${title} — ${body}`);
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
              setActiveTab(openTab);
              return;
            }
          }
          const n = new Notification(title, { body });
          n.onclick = () => {
            window.focus();
            setActiveTab(openTab);
          };
        }
      }
    } catch (e) {
      console.warn('Notification fallback:', e);
    }
  };

  const triggerNineAmBriefing = () => {
    const subjectsList = todaysClasses.map((c) => c.subject).join(', ') || 'Check schedule';
    const materialsList = todaysClasses.map((c) => c.materials).join(', ') || 'Standard books';
    const title = `🎓 9:00 AM Briefing: Today is ${activeDayOrder}`;
    const body = `Subjects: ${subjectsList}. Bring: ${materialsList}. Tap to view full bag checklist!`;
    sendSmartNotification(title, body, 'college');
    setCollegeSubTab('timetable');
  };

  // --- ALARM & 9:00 AM CHECKER ---
  useEffect(() => {
    const timer = setInterval(() => {
      const d = new Date();
      const hh = String(d.getHours()).padStart(2, '0');
      const mm = String(d.getMinutes()).padStart(2, '0');
      const currentHHMM = `${hh}:${mm}`;

      if (currentHHMM !== lastTriggeredMinute) {
        // Automatic 9:00 AM Daily College Day Order Notification
        if (currentHHMM === (profile.morningBriefingTime || '09:00')) {
          setLastTriggeredMinute(currentHHMM);
          triggerNineAmBriefing();
          return;
        }

        const match = alarms.find((a) => a.active && a.time === currentHHMM);
        if (match) {
          setLastTriggeredMinute(currentHHMM);
          triggerFullScreenAlarm(match);
        }
      }
    }, 5000);
    return () => clearInterval(timer);
  }, [alarms, lastTriggeredMinute, activeDayOrder, todaysClasses]);

  const triggerFullScreenAlarm = (alarmObj) => {
    setRingingAlarm(alarmObj);
    playLoudAlarmTone(alarmObj.tone || 'loud_siren');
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
      { id: Date.now(), time: snoozeHHMM, label: `Snoozed: ${ringingAlarm.label}`, tone: ringingAlarm.tone, snoozeMins: mins, active: true }
    ]);
    stopAlarmSound();
  };

  // --- HELPER CALCULATIONS ---
  const getDaysLeft = (dateStr) => {
    if (!dateStr) return null;
    const target = new Date(dateStr + 'T00:00:00');
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    return Math.ceil((target - today) / (1000 * 60 * 60 * 24));
  };

  const upscCompleted = upscTopics.filter((u) => u.done).length;
  const upscPercent = upscTopics.length > 0 ? Math.round((upscCompleted / upscTopics.length) * 100) : 0;

  const totalIncome = transactions.filter((t) => t.type === 'income').reduce((s, t) => s + Number(t.amount || 0), 0);
  const totalExpense = transactions.filter((t) => t.type === 'expense').reduce((s, t) => s + Number(t.amount || 0), 0);
  const currentBalance = Number(startingBalance || 0) + totalIncome - totalExpense;

  const todayFoods = foodLogs.filter((f) => f.date === todayStr);
  const todayCalories = todayFoods.reduce((s, f) => s + Number(f.totalKcal || 0), 0);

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
      return { ...prev, [monthKey]: { ...mData, [taskId]: { ...tData, [dayNum]: !tData[dayNum] } } };
    });
  };

  const isPastDay = (dayNum) => {
    const todayDate = new Date();
    todayDate.setHours(0, 0, 0, 0);
    return new Date(matrixYear, matrixMonth, dayNum) < todayDate;
  };

  // --- FOOD HELPERS ---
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
  };

  // --- PIN CHECK ---
  const hasPin = profile.appPin && profile.appPin.length === 4;
  const requiresPinScreen = hasPin && !isUnlocked && (profile.lockMode === 'app' || activeTab === 'journal');

  const handlePinVerify = (e) => {
    e.preventDefault();
    if (pinInput === profile.appPin) {
      setIsUnlocked(true);
      setPinInput('');
      setPinError('');
    } else {
      setPinError('Incorrect 4-digit PIN.');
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
    if (lower.includes('day order') || lower.includes('subject') || lower.includes('bring')) {
      reply = `Today is ${activeDayOrder}:\n` + todaysClasses.map((c) => `• ${c.period}: ${c.subject} (Bring: ${c.materials})`).join('\n');
    } else if (lower.includes('food') || lower.includes('calorie')) {
      reply = `Today's Fuel: ${todayCalories} / ${profile.calorieGoal} kcal. Open the Food & Fuel compartment to log meals or 1-tap weight-gain boosters!`;
    } else {
      reply = `Summary for ${profile.name}:\n• ${activeDayOrder} (${todaysClasses.length} classes)\n• Fuel: ${todayCalories}/${profile.calorieGoal} kcal\n• UPSC: ${upscPercent}% covered\n• Cash Balance: ₹${currentBalance}`;
    }

    setTimeout(() => {
      setChatMessages((prev) => [...prev, { role: 'assistant', text: reply }]);
    }, 180);
  };

  const bgMain = darkMode ? 'bg-slate-950 text-slate-100' : 'bg-[#F3F6FB] text-slate-900';
  const cardBg = darkMode ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200/80 shadow-sm';

  if (hasPin && !isUnlocked && profile.lockMode === 'app') {
    return (
      <div className={`min-h-screen flex items-center justify-center p-6 ${bgMain}`}>
        <form onSubmit={handlePinVerify} className={`w-full max-w-xs rounded-3xl border p-6 text-center shadow-xl ${cardBg}`}>
          <div className="mx-auto mb-3 flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-tr from-indigo-600 to-emerald-500 text-white font-extrabold text-xl">
            Ovi
          </div>
          <h2 className="text-lg font-extrabold">OviVerse Locked</h2>
          <input
            type="password"
            maxLength={4}
            inputMode="numeric"
            value={pinInput}
            onChange={(e) => setPinInput(e.target.value)}
            placeholder="••••"
            className="mt-4 w-full rounded-2xl border border-indigo-300 bg-transparent py-3 text-center text-2xl font-extrabold tracking-[0.5em]"
          />
          {pinError && <p className="mt-2 text-xs font-bold text-rose-500">{pinError}</p>}
          <button type="submit" className="mt-4 w-full rounded-2xl bg-indigo-600 py-3 text-xs font-extrabold text-white">
            Unlock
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
            <div className="mx-auto mb-6 flex h-24 w-24 items-center justify-center rounded-full bg-white/20 animate-bounce">
              <Bell className="h-12 w-12 text-amber-300" />
            </div>
            <h1 className="text-6xl font-extrabold">{ringingAlarm.time}</h1>
            <p className="mt-4 text-xl font-medium">{ringingAlarm.label}</p>
          </div>
          <div className="w-full max-w-sm space-y-4 mb-8">
            <button onClick={snoozeAlarm} className="w-full rounded-2xl bg-amber-400 py-4 text-lg font-extrabold text-slate-950">
              Snooze ({ringingAlarm.snoozeMins || 5} mins)
            </button>
            <button onClick={stopAlarmSound} className="w-full rounded-2xl bg-white py-4 text-lg font-extrabold text-rose-700">
              Dismiss
            </button>
          </div>
        </div>
      )}

      {/* TOP HEADER (TAP OVI LOGO FOR SETTINGS) */}
      <header className={`sticky top-0 z-30 border-b px-4 py-3 backdrop-blur-md ${darkMode ? 'bg-slate-900/90 border-slate-800' : 'bg-white/95 border-slate-200/80'}`}>
        <div className="mx-auto flex max-w-2xl items-center justify-between">
          <button onClick={() => setActiveTab('settings')} className="flex items-center gap-2.5 text-left active:scale-95 transition">
            <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-gradient-to-tr from-indigo-600 via-teal-500 to-emerald-400 font-extrabold text-white shadow-md">
              Ovi
            </div>
            <div>
              <div className="flex items-center gap-1">
                <span className="font-extrabold text-base">OviVerse</span>
                <Settings className="h-3.5 w-3.5 text-slate-400" />
              </div>
              <p className="text-[10px] font-semibold text-indigo-600 dark:text-indigo-400">Tap logo for Settings & Custom Emojis</p>
            </div>
          </button>

          <div className="flex items-center gap-2">
            <button onClick={() => setShowChat(true)} className="flex items-center gap-1 rounded-full bg-indigo-600 px-3 py-1.5 text-xs font-bold text-white shadow-sm">
              <Sparkles className="h-3.5 w-3.5" /> OviAI
            </button>
            <button onClick={() => setDarkMode(!darkMode)} className={`rounded-full p-2 ${darkMode ? 'bg-slate-800 text-amber-400' : 'bg-slate-100 text-slate-700'}`}>
              {darkMode ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
            </button>
          </div>
        </div>
      </header>

      {/* INTERACTIVE NOTIFICATION BANNER (TAPPING OPENS COLLEGE TIMETABLE) */}
      {nudgeBanner && (
        <div className="mx-auto mt-3 max-w-2xl px-4">
          <div
            onClick={() => {
              setActiveTab('college');
              setCollegeSubTab('timetable');
              setNudgeBanner('');
            }}
            className="cursor-pointer flex items-center justify-between rounded-2xl bg-gradient-to-r from-violet-600 to-indigo-600 px-4 py-3 text-xs font-bold text-white shadow-md"
          >
            <span>🔔 {nudgeBanner}</span>
            <X className="h-4 w-4 shrink-0 ml-2" />
          </div>
        </div>
      )}

      <main className="mx-auto max-w-2xl space-y-5 p-4">
        {/* ================= HOME COMPARTMENT LAUNCHER ================= */}
        {activeTab === 'home' && (
          <>
            {/* Top Welcome + Custom Mood Selector */}
            <div className="rounded-3xl bg-gradient-to-br from-indigo-600 via-violet-600 to-teal-600 p-5 text-white shadow-lg">
              <div className="flex items-center justify-between">
                <p className="text-xs text-indigo-100">
                  {new Date().toLocaleDateString('en-IN', { weekday: 'long', day: 'numeric', month: 'short', year: 'numeric' })}
                </p>
                <button
                  onClick={triggerNineAmBriefing}
                  className="rounded-full bg-amber-400 px-3 py-1 text-[10px] font-extrabold text-slate-950 shadow-sm"
                >
                  🔔 Test 9:00 AM Alert
                </button>
              </div>
              <h1 className="mt-1 text-2xl font-extrabold">Hi, {profile.name} ✨</h1>

              {/* Custom Mood Emojis Bar */}
              <div className="mt-3 rounded-2xl bg-white/15 p-3 backdrop-blur-sm">
                <div className="flex items-center justify-between text-[11px] font-bold">
                  <span>Today’s Mood Check-In</span>
                  {todayMood && <span className="rounded-full bg-white/25 px-2 py-0.5">{todayMood}</span>}
                </div>
                <div className="mt-2 flex gap-1.5 overflow-x-auto pb-1">
                  {customMoods.map((m, idx) => {
                    const val = `${m.emoji} ${m.label}`;
                    const selected = todayMood === val;
                    return (
                      <button
                        key={idx}
                        onClick={() => setMoodLogs((p) => ({ ...p, [todayStr]: val }))}
                        className={`flex shrink-0 flex-col items-center rounded-xl px-3 py-1.5 text-xs transition ${
                          selected ? 'bg-white text-indigo-900 font-extrabold shadow-sm' : 'bg-white/10 text-white'
                        }`}
                      >
                        <span className="text-base">{m.emoji}</span>
                        <span className="text-[9px] mt-0.5">{m.label}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* CLEAN COMPARTMENT GRID (TAP ANY COMPARTMENT TO OPEN) */}
            <div>
              <h2 className="mb-2.5 text-xs font-extrabold uppercase tracking-wider text-slate-500">
                Your Life Compartments (Tap to Open)
              </h2>
              <div className="grid grid-cols-2 gap-3">
                {/* 1. College & Day Order */}
                <button
                  onClick={() => setActiveTab('college')}
                  className="flex flex-col justify-between rounded-2xl border border-violet-200 bg-violet-50/90 p-4 text-left text-violet-950 shadow-sm active:scale-95 transition"
                >
                  <div className="flex items-center justify-between">
                    <span className="rounded-xl bg-violet-600 p-2 text-white"><BookOpen className="h-4 w-4" /></span>
                    <span className="rounded-full bg-violet-200 px-2 py-0.5 text-[10px] font-extrabold text-violet-900">{activeDayOrder}</span>
                  </div>
                  <div className="mt-3">
                    <p className="text-sm font-extrabold">Stella Maris Hub</p>
                    <p className="text-[11px] text-violet-700">{todaysClasses.length} classes • Bag & Exams</p>
                  </div>
                </button>

                {/* 2. Food & Fuel */}
                <button
                  onClick={() => setActiveTab('food')}
                  className="flex flex-col justify-between rounded-2xl border border-amber-200 bg-amber-50/90 p-4 text-left text-amber-950 shadow-sm active:scale-95 transition"
                >
                  <div className="flex items-center justify-between">
                    <span className="rounded-xl bg-amber-500 p-2 text-white"><Utensils className="h-4 w-4" /></span>
                    <span className="text-xs font-extrabold text-amber-800">{todayCalories}/{profile.calorieGoal}</span>
                  </div>
                  <div className="mt-3">
                    <p className="text-sm font-extrabold">Food & Fuel</p>
                    <p className="text-[11px] text-amber-700">Meals, Calories & {todayWater}ml Water</p>
                  </div>
                </button>

                {/* 3. Book Gratitude Journal */}
                <button
                  onClick={() => setActiveTab('journal')}
                  className="flex flex-col justify-between rounded-2xl border border-rose-200 bg-[#FFF8F6] p-4 text-left text-rose-950 shadow-sm active:scale-95 transition"
                >
                  <div className="flex items-center justify-between">
                    <span className="rounded-xl bg-rose-600 p-2 text-white"><BookHeart className="h-4 w-4" /></span>
                    {hasPin && <Lock className="h-3.5 w-3.5 text-rose-600" />}
                  </div>
                  <div className="mt-3">
                    <p className="text-sm font-extrabold">My Book Journal</p>
                    <p className="text-[11px] text-rose-700">{journalEntries.length} ruled pages written</p>
                  </div>
                </button>

                {/* 4. UPSC CSE Tracker */}
                <button
                  onClick={() => setActiveTab('upsc')}
                  className="flex flex-col justify-between rounded-2xl border border-sky-200 bg-sky-50/90 p-4 text-left text-sky-950 shadow-sm active:scale-95 transition"
                >
                  <div className="flex items-center justify-between">
                    <span className="rounded-xl bg-sky-600 p-2 text-white"><Award className="h-4 w-4" /></span>
                    <span className="text-xs font-extrabold text-sky-800">{upscPercent}%</span>
                  </div>
                  <div className="mt-3">
                    <p className="text-sm font-extrabold">UPSC CSE Prep</p>
                    <p className="text-[11px] text-sky-700">{upscCompleted}/{upscTopics.length} portions covered</p>
                  </div>
                </button>

                {/* 5. Monthly Matrix & Alarms */}
                <button
                  onClick={() => setActiveTab('matrix')}
                  className="flex flex-col justify-between rounded-2xl border border-indigo-200 bg-indigo-50/90 p-4 text-left text-indigo-950 shadow-sm active:scale-95 transition"
                >
                  <div className="flex items-center justify-between">
                    <span className="rounded-xl bg-indigo-600 p-2 text-white"><Calendar className="h-4 w-4" /></span>
                    <span className="text-[10px] font-extrabold text-indigo-700">Dec–Apr</span>
                  </div>
                  <div className="mt-3">
                    <p className="text-sm font-extrabold">Monthly Matrix</p>
                    <p className="text-[11px] text-indigo-700">30-Day Grid & Loud Alarms</p>
                  </div>
                </button>

                {/* 6. Money Manager */}
                <button
                  onClick={() => setActiveTab('money')}
                  className="flex flex-col justify-between rounded-2xl border border-emerald-200 bg-emerald-50/90 p-4 text-left text-emerald-950 shadow-sm active:scale-95 transition"
                >
                  <div className="flex items-center justify-between">
                    <span className="rounded-xl bg-emerald-600 p-2 text-white"><Wallet className="h-4 w-4" /></span>
                    <span className="text-xs font-extrabold text-emerald-800">₹{currentBalance}</span>
                  </div>
                  <div className="mt-3">
                    <p className="text-sm font-extrabold">Money Wallet</p>
                    <p className="text-[11px] text-emerald-700">Balance, Income & Expenses</p>
                  </div>
                </button>

                {/* 7. Menstrual Cycle Log (Discreet Home Tile — NOT in bottom bar) */}
                <button
                  onClick={() => setActiveTab('cycle')}
                  className="col-span-2 flex items-center justify-between rounded-2xl border border-pink-200/80 bg-pink-50/70 px-4 py-3 text-left text-pink-950 shadow-sm active:scale-95 transition"
                >
                  <div className="flex items-center gap-3">
                    <span className="rounded-xl bg-pink-600 p-2 text-white"><CalendarHeart className="h-4 w-4" /></span>
                    <div>
                      <p className="text-xs font-extrabold">Menstrual Cycle & Wellness Log</p>
                      <p className="text-[11px] text-pink-700">
                        {sortedCycles[0] ? `Latest recorded: ${sortedCycles[0].startDate} (${sortedCycles.length} entries since Aug 2025)` : 'Tap to log dates'}
                      </p>
                    </div>
                  </div>
                  <span className="text-xs font-extrabold text-pink-700">Open →</span>
                </button>
              </div>
            </div>
          </>
        )}

        {/* ================= COLLEGE HUB (WITH EDIT BUTTONS FOR EVERYTHING!) ================= */}
        {activeTab === 'college' && (
          <div className="space-y-4">
            <div className="flex items-center justify-between rounded-2xl bg-violet-600 p-3.5 text-white">
              <span className="text-xs font-bold">Active Day Order:</span>
              <select
                value={activeDayOrder}
                onChange={(e) => {
                  setManualDayOrder(e.target.value);
                  setSelectedDoView(e.target.value);
                }}
                className="rounded-xl bg-white px-3 py-1 text-xs font-extrabold text-violet-900"
              >
                {['Day Order 1', 'Day Order 2', 'Day Order 3', 'Day Order 4', 'Day Order 5', 'Day Order 6'].map((d) => (
                  <option key={d} value={d}>{d}</option>
                ))}
              </select>
            </div>

            <div className="flex gap-1.5 overflow-x-auto pb-1">
              {[
                { id: 'timetable', label: 'Timetable & Bag' },
                { id: 'components', label: `Components (${pendingComponents.length})` },
                { id: 'exams', label: 'Exam Dates (Editable)' },
                { id: 'calendar', label: 'Dec–Apr Calendar' }
              ].map((st) => (
                <button
                  key={st.id}
                  onClick={() => setCollegeSubTab(st.id)}
                  className={`whitespace-nowrap rounded-full px-3.5 py-2 text-xs font-extrabold ${
                    collegeSubTab === st.id ? 'bg-violet-600 text-white' : 'bg-violet-100 text-violet-900'
                  }`}
                >
                  {st.label}
                </button>
              ))}
            </div>

            {/* 1. TIMETABLE & BAG MATERIALS WITH INLINE EDIT */}
            {collegeSubTab === 'timetable' && (
              <div className={`rounded-2xl border p-4 ${cardBg}`}>
                <div className="flex items-center justify-between">
                  <h2 className="text-sm font-extrabold text-violet-600">Subjects & Materials to Bring</h2>
                  <select
                    value={selectedDoView}
                    onChange={(e) => setSelectedDoView(e.target.value)}
                    className="rounded-xl border border-violet-300 bg-violet-50 px-2.5 py-1 text-xs font-extrabold text-violet-900"
                  >
                    {['Day Order 1', 'Day Order 2', 'Day Order 3', 'Day Order 4', 'Day Order 5', 'Day Order 6'].map((d) => (
                      <option key={d} value={d}>{d}</option>
                    ))}
                  </select>
                </div>

                <div className="mt-3 space-y-2">
                  {(dayOrderSchedule[selectedDoView] || []).map((row) => {
                    const packKey = `${todayStr}_${row.id}`;
                    const isPacked = !!packedToday[packKey];
                    return (
                      <div key={row.id} className="rounded-xl border border-violet-100 bg-violet-50/40 dark:bg-slate-800/60 p-3 text-xs">
                        <div className="flex items-center justify-between">
                          <span className="font-extrabold text-violet-700">{row.period} • {row.subject}</span>
                          <div className="flex items-center gap-2">
                            <button
                              onClick={() => setPackedToday((p) => ({ ...p, [packKey]: !isPacked }))}
                              className={`rounded-full px-2 py-0.5 text-[10px] font-bold ${isPacked ? 'bg-emerald-600 text-white' : 'bg-amber-100 text-amber-800'}`}
                            >
                              {isPacked ? 'Packed ✓' : 'Pack'}
                            </button>
                            <button
                              onClick={() => {
                                setEditingPeriodId(row.id);
                                setNewPeriodTime(row.period);
                                setNewPeriodSubject(row.subject);
                                setNewPeriodMaterials(row.materials);
                              }}
                              className="text-indigo-600"
                            >
                              <Edit3 className="h-3.5 w-3.5" />
                            </button>
                            <button
                              onClick={() =>
                                setDayOrderSchedule((prev) => ({
                                  ...prev,
                                  [selectedDoView]: prev[selectedDoView].filter((i) => i.id !== row.id)
                                }))
                              }
                              className="text-rose-500"
                            >
                              <Trash2 className="h-3.5 w-3.5" />
                            </button>
                          </div>
                        </div>
                        <p className="mt-1 text-[11px] text-slate-600 dark:text-slate-300">🎒 Bring: <b>{row.materials}</b></p>
                      </div>
                    );
                  })}
                </div>

                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    if (!newPeriodSubject.trim()) return;
                    if (editingPeriodId) {
                      setDayOrderSchedule((prev) => ({
                        ...prev,
                        [selectedDoView]: prev[selectedDoView].map((item) =>
                          item.id === editingPeriodId
                            ? { ...item, period: newPeriodTime, subject: newPeriodSubject, materials: newPeriodMaterials }
                            : item
                        )
                      }));
                      setEditingPeriodId(null);
                    } else {
                      setDayOrderSchedule((prev) => ({
                        ...prev,
                        [selectedDoView]: [
                          ...(prev[selectedDoView] || []),
                          { id: 'do_' + Date.now(), period: newPeriodTime || 'Period', subject: newPeriodSubject, materials: newPeriodMaterials || 'Notebook' }
                        ]
                      }));
                    }
                    setNewPeriodTime('');
                    setNewPeriodSubject('');
                    setNewPeriodMaterials('');
                  }}
                  className="mt-3 space-y-2 border-t pt-3 border-slate-200 dark:border-slate-800"
                >
                  <p className="text-[11px] font-bold text-violet-700">{editingPeriodId ? '✏️ Editing Period:' : '+ Add Period & Material:'}</p>
                  <div className="grid grid-cols-2 gap-2">
                    <input type="text" placeholder="Period (e.g., Period 6)" value={newPeriodTime} onChange={(e) => setNewPeriodTime(e.target.value)} className="rounded-xl border border-slate-200 bg-transparent px-3 py-2 text-xs" />
                    <input type="text" placeholder="Subject" value={newPeriodSubject} onChange={(e) => setNewPeriodSubject(e.target.value)} className="rounded-xl border border-slate-200 bg-transparent px-3 py-2 text-xs" required />
                  </div>
                  <div className="flex gap-2">
                    <input type="text" placeholder="Materials to bring" value={newPeriodMaterials} onChange={(e) => setNewPeriodMaterials(e.target.value)} className="flex-1 rounded-xl border border-slate-200 bg-transparent px-3 py-2 text-xs" />
                    <button type="submit" className="rounded-xl bg-violet-600 px-4 py-2 text-xs font-extrabold text-white">
                      {editingPeriodId ? 'Update' : 'Add'}
                    </button>
                  </div>
                </form>
              </div>
            )}

            {/* 2. COMPONENTS WITH EDIT */}
            {collegeSubTab === 'components' && (
              <div className={`rounded-2xl border p-4 ${cardBg}`}>
                <h2 className="text-sm font-extrabold text-rose-600">Components & Assignments (Editable)</h2>
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    if (!compSubject.trim() || !compTitle.trim() || !compDueDate) return;
                    if (editingCompId) {
                      setComponents((p) => p.map((c) => (c.id === editingCompId ? { ...c, subject: compSubject, title: compTitle, dueDate: compDueDate } : c)));
                      setEditingCompId(null);
                    } else {
                      setComponents((p) => [{ id: 'c_' + Date.now(), subject: compSubject, title: compTitle, dueDate: compDueDate, done: false }, ...p]);
                    }
                    setCompSubject('');
                    setCompTitle('');
                    setCompDueDate('');
                  }}
                  className="mt-3 space-y-2"
                >
                  <div className="grid grid-cols-2 gap-2">
                    <input type="text" placeholder="Subject" value={compSubject} onChange={(e) => setCompSubject(e.target.value)} className="rounded-xl border border-slate-200 bg-transparent px-3 py-2 text-xs" required />
                    <input type="text" placeholder="Component Title" value={compTitle} onChange={(e) => setCompTitle(e.target.value)} className="rounded-xl border border-slate-200 bg-transparent px-3 py-2 text-xs" required />
                  </div>
                  <div className="flex gap-2">
                    <input type="date" value={compDueDate} onChange={(e) => setCompDueDate(e.target.value)} className="flex-1 rounded-xl border border-slate-200 bg-transparent px-3 py-2 text-xs font-bold" required />
                    <button type="submit" className="rounded-xl bg-rose-600 px-4 py-2 text-xs font-extrabold text-white">
                      {editingCompId ? 'Save Edit' : '+ Add'}
                    </button>
                  </div>
                </form>

                <div className="mt-4 space-y-2">
                  {components.map((c) => (
                    <div key={c.id} className="flex items-center justify-between rounded-xl border border-rose-200/70 bg-rose-50/40 dark:bg-slate-800/70 p-3 text-xs">
                      <div>
                        <span className="font-extrabold text-violet-700">{c.subject}</span> • <span className="font-bold text-rose-600">{getDaysLeft(c.dueDate)} days left</span>
                        <p className={`font-bold mt-0.5 ${c.done ? 'line-through text-slate-400' : ''}`}>{c.title}</p>
                        <p className="text-[10px] text-slate-500">Due: {c.dueDate}</p>
                      </div>
                      <div className="flex items-center gap-2">
                        <button onClick={() => setComponents((p) => p.map((i) => (i.id === c.id ? { ...i, done: !i.done } : i)))} className="rounded-lg bg-emerald-600 px-2 py-1 text-[10px] font-bold text-white">
                          {c.done ? 'Done ✓' : 'Tick'}
                        </button>
                        <button
                          onClick={() => {
                            setEditingCompId(c.id);
                            setCompSubject(c.subject);
                            setCompTitle(c.title);
                            setCompDueDate(c.dueDate);
                          }}
                          className="text-indigo-600"
                        >
                          <Edit3 className="h-3.5 w-3.5" />
                        </button>
                        <button onClick={() => setComponents((p) => p.filter((i) => i.id !== c.id))} className="text-rose-500">
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* 3. EXAM DATES WITH EDIT BUTTON */}
            {collegeSubTab === 'exams' && (
              <div className={`rounded-2xl border p-4 ${cardBg}`}>
                <h2 className="text-sm font-extrabold text-indigo-600">Exam Dates & Countdowns (Editable)</h2>
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    if (!examSubject.trim() || !examDate) return;
                    if (editingExamId) {
                      setExams((p) => p.map((ex) => (ex.id === editingExamId ? { ...ex, subject: examSubject, date: examDate, syllabus: examSyllabus } : ex)));
                      setEditingExamId(null);
                    } else {
                      setExams((p) => [...p, { id: 'ex_' + Date.now(), subject: examSubject, date: examDate, syllabus: examSyllabus || 'Full Portion' }]);
                    }
                    setExamSubject('');
                    setExamDate('');
                    setExamSyllabus('');
                  }}
                  className="mt-3 space-y-2"
                >
                  <div className="grid grid-cols-2 gap-2">
                    <input type="text" placeholder="Exam Name / Subject" value={examSubject} onChange={(e) => setExamSubject(e.target.value)} className="rounded-xl border border-slate-200 bg-transparent px-3 py-2 text-xs" required />
                    <input type="date" value={examDate} onChange={(e) => setExamDate(e.target.value)} className="rounded-xl border border-slate-200 bg-transparent px-3 py-2 text-xs font-bold" required />
                  </div>
                  <div className="flex gap-2">
                    <input type="text" placeholder="Portion / Details" value={examSyllabus} onChange={(e) => setExamSyllabus(e.target.value)} className="flex-1 rounded-xl border border-slate-200 bg-transparent px-3 py-2 text-xs" />
                    <button type="submit" className="rounded-xl bg-indigo-600 px-4 py-2 text-xs font-extrabold text-white">
                      {editingExamId ? 'Update Exam' : '+ Add Exam'}
                    </button>
                  </div>
                </form>

                <div className="mt-4 space-y-2.5">
                  {sortedExams.map((ex) => {
                    const days = getDaysLeft(ex.date);
                    return (
                      <div key={ex.id} className="flex items-center justify-between rounded-xl border border-indigo-200 bg-indigo-50/40 dark:bg-slate-800/70 p-3 text-xs">
                        <div>
                          <p className="font-extrabold">{ex.subject}</p>
                          <p className="text-[11px] text-slate-500">📅 {ex.date} • {ex.syllabus}</p>
                        </div>
                        <div className="flex items-center gap-2">
                          <span className="rounded-xl bg-indigo-600 px-2.5 py-1 font-extrabold text-white">
                            {days < 0 ? 'Done' : `${days}d left`}
                          </span>
                          <button
                            onClick={() => {
                              setEditingExamId(ex.id);
                              setExamSubject(ex.subject);
                              setExamDate(ex.date);
                              setExamSyllabus(ex.syllabus);
                            }}
                            className="text-indigo-600"
                          >
                            <Edit3 className="h-3.5 w-3.5" />
                          </button>
                          <button onClick={() => setExams((p) => p.filter((i) => i.id !== ex.id))} className="text-rose-500">
                            <Trash2 className="h-3.5 w-3.5" />
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            {/* 4. DEC-APR CALENDAR VIEW */}
            {collegeSubTab === 'calendar' && (
              <div className={`rounded-2xl border p-4 ${cardBg}`}>
                <h2 className="text-sm font-extrabold text-teal-600">Stella Maris Calendar (Dec 2026 – Apr 2027)</h2>
                <div className="mt-3 max-h-80 space-y-1.5 overflow-y-auto text-xs">
                  {Object.entries(SMC_ACADEMIC_CALENDAR).map(([date, info]) => (
                    <div key={date} className="flex items-center justify-between rounded-lg bg-slate-500/5 px-3 py-2">
                      <span className="font-bold">{date}</span>
                      <span className={`rounded-full px-2 py-0.5 text-[10px] font-extrabold ${info.dayOrder === 'Holiday' ? 'bg-rose-100 text-rose-700' : 'bg-indigo-100 text-indigo-800'}`}>
                        {info.dayOrder}
                      </span>
                      <span className="text-[11px] text-slate-500 truncate max-w-[140px]">{info.event || 'Working Day'}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}

        {/* ================= FOOD & FUEL COMPARTMENT (RESTORED!) ================= */}
        {activeTab === 'food' && (
          <div className="space-y-4">
            <div className="rounded-3xl bg-gradient-to-r from-amber-500 to-orange-500 p-5 text-white shadow-md">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs font-bold uppercase text-amber-100">Daily Nutrition & Weight-Gain Fuel</p>
                  <h2 className="mt-1 text-3xl font-extrabold">{todayCalories} / {profile.calorieGoal} kcal</h2>
                </div>
                <div className="text-right text-xs">
                  <span>Custom Target:</span>
                  <input
                    type="number"
                    value={profile.calorieGoal}
                    onChange={(e) => setProfile((p) => ({ ...p, calorieGoal: Number(e.target.value) }))}
                    className="mt-1 block w-20 rounded-xl bg-white/25 px-2 py-1 text-right font-extrabold text-white outline-none"
                  />
                </div>
              </div>
              <div className="mt-3 h-2 w-full overflow-hidden rounded-full bg-white/25">
                <div className="h-full bg-white" style={{ width: `${Math.min(100, (todayCalories / (profile.calorieGoal || 1)) * 100)}%` }} />
              </div>
            </div>

            {/* Multi-Item Meal Builder */}
            <div className={`rounded-2xl border p-4 ${cardBg}`}>
              <h3 className="text-sm font-extrabold text-amber-600">Log Multiple Food Items Together</h3>
              <div className="mt-2.5 flex flex-wrap gap-1.5">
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

              <div className="mt-2 flex gap-1.5">
                <input type="text" placeholder="Or custom food (e.g., Guava)" value={customFoodName} onChange={(e) => setCustomFoodName(e.target.value)} className="flex-1 rounded-xl border border-slate-200 bg-transparent px-2.5 py-2 text-xs" />
                <input type="number" placeholder="kcal" value={customFoodKcal} onChange={(e) => setCustomFoodKcal(e.target.value)} className="w-16 rounded-xl border border-slate-200 bg-transparent px-2 py-2 text-xs font-bold" />
                <button type="button" onClick={addCustomToPending} className="rounded-xl bg-slate-800 px-3 py-2 text-xs font-bold text-white">+</button>
              </div>

              {pendingMealItems.length > 0 && (
                <div className="mt-3 rounded-xl bg-amber-50/80 dark:bg-slate-800 p-3 text-xs">
                  <p className="font-bold text-amber-800 dark:text-amber-300">
                    Current {mealTag} Basket ({pendingMealItems.reduce((s, i) => s + i.kcal, 0)} kcal):
                  </p>
                  {pendingMealItems.map((item) => (
                    <div key={item.id} className="mt-1 flex justify-between">
                      <span>{item.name} ({item.kcal} kcal)</span>
                      <button onClick={() => setPendingMealItems((p) => p.filter((x) => x.id !== item.id))} className="text-rose-500">✕</button>
                    </div>
                  ))}
                  <button onClick={saveCompleteMeal} className="mt-2.5 w-full rounded-xl bg-emerald-600 py-2 font-extrabold text-white">
                    Save Full Meal
                  </button>
                </div>
              )}

              {/* Today's Logged Meals */}
              <div className="mt-4 space-y-2">
                {todayFoods.map((entry) => (
                  <div key={entry.id} className="rounded-xl border border-amber-200/70 bg-amber-50/30 dark:bg-slate-800/60 p-3 text-xs">
                    <div className="flex items-center justify-between">
                      <span className="rounded-full bg-amber-500 px-2.5 py-0.5 text-[10px] font-extrabold text-white">{entry.mealTag}</span>
                      <div className="flex items-center gap-2">
                        <span className="font-extrabold text-amber-700">{entry.totalKcal} kcal</span>
                        <button onClick={() => setFoodLogs((p) => p.filter((f) => f.id !== entry.id))} className="text-slate-400">
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    </div>
                    <p className="mt-1">{entry.items.map((i) => `${i.name} (${i.kcal} kcal)`).join(' • ')}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Hydration Card */}
            <div className={`rounded-2xl border p-4 ${cardBg} flex items-center justify-between`}>
              <span className="text-xs font-extrabold text-cyan-600 flex items-center gap-1.5">
                <Droplets className="h-4 w-4" /> Water: {todayWater} / {profile.waterGoal} ml
              </span>
              <div className="flex gap-1.5">
                <button onClick={() => setWaterLogs((p) => ({ ...p, [todayStr]: (p[todayStr] || 0) + 250 }))} className="rounded-xl bg-cyan-600 px-3 py-1.5 text-xs font-bold text-white">+250ml</button>
                <button onClick={() => setWaterLogs((p) => ({ ...p, [todayStr]: (p[todayStr] || 0) + 500 }))} className="rounded-xl bg-cyan-100 px-3 py-1.5 text-xs font-bold text-cyan-800">+500ml</button>
              </div>
            </div>
          </div>
        )}

        {/* ================= BOOK-STYLE GRATITUDE JOURNAL ================= */}
        {activeTab === 'journal' && (
          <>
            {requiresPinScreen ? (
              <form onSubmit={handlePinVerify} className={`rounded-3xl border p-6 text-center shadow-md ${cardBg}`}>
                <Lock className="mx-auto mb-3 h-10 w-10 text-rose-600" />
                <h2 className="text-base font-extrabold">Locked Book Journal</h2>
                <p className="mt-1 text-xs text-slate-500">Enter your 4-digit PIN to open your book</p>
                <input
                  type="password"
                  maxLength={4}
                  inputMode="numeric"
                  value={pinInput}
                  onChange={(e) => setPinInput(e.target.value)}
                  placeholder="••••"
                  className="mt-4 w-40 rounded-2xl border border-rose-300 bg-transparent py-2.5 text-center text-2xl font-extrabold tracking-[0.4em]"
                />
                {pinError && <p className="mt-2 text-xs font-bold text-rose-500">{pinError}</p>}
                <button type="submit" className="mt-4 block w-full rounded-2xl bg-rose-600 py-3 text-xs font-extrabold text-white">
                  Open Book
                </button>
              </form>
            ) : (
              /* REALISTIC RULED BOOK DESIGN (CREAM PAPER + CRIMSON MARGIN + BINDING SPINE) */
              <div className="overflow-hidden rounded-3xl border-2 border-amber-900/20 bg-[#FFFDF7] text-slate-800 shadow-xl">
                {/* Book Header Spine */}
                <div className="flex items-center justify-between border-b-2 border-rose-300/70 bg-gradient-to-r from-[#5C2A2A] to-[#8C3B3B] px-5 py-4 text-amber-50">
                  <div className="flex items-center gap-2.5">
                    <BookHeart className="h-6 w-6 text-amber-300" />
                    <div>
                      <h2 className="font-serif text-base font-bold tracking-wide">Ovi’s Personal Diary</h2>
                      <p className="text-[10px] text-amber-200/90">Gratitude • Reflections • Daily Wins</p>
                    </div>
                  </div>
                  {hasPin && (
                    <button onClick={() => setIsUnlocked(false)} className="rounded-xl bg-white/15 px-2.5 py-1 text-[10px] font-bold text-white flex items-center gap-1">
                      <Lock className="h-3 w-3" /> Lock Book
                    </button>
                  )}
                </div>

                {/* Ruled Paper Writing Area */}
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    if (!journalGratitude.trim() && !journalWin.trim()) return;
                    if (editingJournalId) {
                      setJournalEntries((p) =>
                        p.map((j) =>
                          j.id === editingJournalId
                            ? { ...j, title: journalTitle, gratitude: journalGratitude, win: journalWin, mood: journalEndMood }
                            : j
                        )
                      );
                      setEditingJournalId(null);
                    } else {
                      setJournalEntries((p) => [
                        { id: 'j_' + Date.now(), date: todayStr, title: journalTitle.trim() || 'Daily Reflection', mood: journalEndMood, gratitude: journalGratitude.trim(), win: journalWin.trim() },
                        ...p
                      ]);
                    }
                    setJournalTitle('');
                    setJournalGratitude('');
                    setJournalWin('');
                  }}
                  className="relative border-b border-amber-200/80 pl-10 pr-5 py-4 space-y-3"
                  style={{
                    backgroundImage: 'repeating-linear-gradient(transparent, transparent 27px, #E5E7EB 28px)'
                  }}
                >
                  {/* Vertical Crimson Notebook Margin Line */}
                  <div className="absolute top-0 bottom-0 left-7 w-[1.5px] bg-rose-400/70" />

                  <div className="flex items-center justify-between text-[11px] font-serif italic text-rose-800">
                    <span>Date: {todayStr}</span>
                    <span>{editingJournalId ? '✏️ Editing Page' : 'New Page'}</span>
                  </div>

                  <input
                    type="text"
                    placeholder="Page Title (e.g., Grateful for today)..."
                    value={journalTitle}
                    onChange={(e) => setJournalTitle(e.target.value)}
                    className="w-full bg-transparent font-serif text-sm font-bold text-slate-900 placeholder-slate-400 outline-none"
                  />

                  <textarea
                    rows="4"
                    placeholder="Write freely on these lines..."
                    value={journalGratitude}
                    onChange={(e) => setJournalGratitude(e.target.value)}
                    className="w-full bg-transparent font-serif text-xs leading-[28px] text-slate-800 placeholder-slate-400 outline-none"
                  />

                  <input
                    type="text"
                    placeholder="🌱 Today's small personal win..."
                    value={journalWin}
                    onChange={(e) => setJournalWin(e.target.value)}
                    className="w-full bg-transparent font-serif text-xs font-semibold text-emerald-800 placeholder-slate-400 outline-none"
                  />

                  {/* Mood Selector at End of Page */}
                  <div className="pt-1">
                    <p className="text-[10px] font-bold uppercase tracking-wider text-slate-500">How I feel at the end of this page:</p>
                    <div className="mt-1.5 flex flex-wrap gap-1.5">
                      {customMoods.map((m, idx) => {
                        const label = `${m.emoji} ${m.label}`;
                        return (
                          <button
                            key={idx}
                            type="button"
                            onClick={() => setJournalEndMood(label)}
                            className={`rounded-full px-2.5 py-1 text-xs font-bold ${
                              journalEndMood === label ? 'bg-[#8C3B3B] text-white' : 'bg-amber-100/80 text-slate-800'
                            }`}
                          >
                            {label}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <button type="submit" className="w-full rounded-xl bg-[#8C3B3B] py-2.5 text-xs font-extrabold text-white shadow-sm">
                    {editingJournalId ? 'Update Page' : 'Save Page in Book'}
                  </button>
                </form>

                {/* Past Book Pages */}
                <div className="divide-y divide-amber-200/70">
                  {journalEntries.map((entry) => (
                    <div key={entry.id} className="relative pl-10 pr-5 py-4">
                      <div className="absolute top-0 bottom-0 left-7 w-[1.5px] bg-rose-300/60" />
                      <div className="flex items-center justify-between">
                        <span className="font-serif text-xs font-bold text-rose-900">
                          {entry.date} — {entry.title || 'Reflection'}
                        </span>
                        <div className="flex items-center gap-2">
                          <span className="rounded-full bg-amber-100 px-2 py-0.5 text-[10px] font-bold text-amber-900">{entry.mood}</span>
                          <button
                            onClick={() => {
                              setEditingJournalId(entry.id);
                              setJournalTitle(entry.title || '');
                              setJournalGratitude(entry.gratitude);
                              setJournalWin(entry.win || '');
                              setJournalEndMood(entry.mood);
                            }}
                            className="text-indigo-600"
                          >
                            <Edit3 className="h-3.5 w-3.5" />
                          </button>
                          <button onClick={() => setJournalEntries((p) => p.filter((j) => j.id !== entry.id))} className="text-slate-400">
                            <Trash2 className="h-3.5 w-3.5" />
                          </button>
                        </div>
                      </div>
                      <p className="mt-1.5 font-serif text-xs leading-relaxed text-slate-800">{entry.gratitude}</p>
                      {entry.win && <p className="mt-1 font-serif text-[11px] font-bold text-emerald-800">🌱 {entry.win}</p>}
                    </div>
                  ))}
                </div>
              </div>
            )}
          </>
        )}

        {/* ================= MENSTRUAL CYCLE LOG (OPENED FROM HOME TILE) ================= */}
        {activeTab === 'cycle' && (
          <div className={`rounded-2xl border border-pink-200 p-4 ${cardBg}`}>
            <h2 className="text-base font-extrabold text-pink-600 flex items-center gap-2">
              <CalendarHeart className="h-5 w-5" /> Menstrual Cycle & Period Dates
            </h2>
            <p className="text-xs text-slate-500">Log start dates from August 2025 onward (e.g., 30 Dec) or edit existing dates.</p>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                if (!cycleDateInput) return;
                setCycleLogs((p) => [{ id: 'cy_' + Date.now(), startDate: cycleDateInput, note: cycleNoteInput.trim() || 'Cycle Start Date' }, ...p]);
                setCycleNoteInput('');
              }}
              className="mt-3 space-y-2"
            >
              <div className="grid grid-cols-2 gap-2">
                <input
                  type="date"
                  min="2025-08-01"
                  value={cycleDateInput}
                  onChange={(e) => setCycleDateInput(e.target.value)}
                  className="rounded-xl border border-pink-200 bg-transparent px-3 py-2 text-xs font-bold"
                  required
                />
                <input
                  type="text"
                  placeholder="Optional note (e.g., Day 1)"
                  value={cycleNoteInput}
                  onChange={(e) => setCycleNoteInput(e.target.value)}
                  className="rounded-xl border border-pink-200 bg-transparent px-3 py-2 text-xs"
                />
              </div>
              <button type="submit" className="w-full rounded-xl bg-pink-600 py-2.5 text-xs font-extrabold text-white">
                + Record Date
              </button>
            </form>

            <div className="mt-4 space-y-2">
              {sortedCycles.map((item) => (
                <div key={item.id} className="flex items-center justify-between rounded-xl bg-pink-50/70 dark:bg-slate-800 px-3.5 py-2.5 text-xs">
                  <div>
                    <span className="font-extrabold text-pink-800 dark:text-pink-300">
                      {new Date(item.startDate + 'T00:00:00').toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' })}
                    </span>
                    <span className="ml-2 text-[11px] text-slate-500">• {item.note}</span>
                  </div>
                  <button onClick={() => setCycleLogs((p) => p.filter((c) => c.id !== item.id))} className="text-rose-500">
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ================= UPSC CSE TAB ================= */}
        {activeTab === 'upsc' && (
          <div className={`rounded-2xl border p-4 ${cardBg}`}>
            <div className="flex items-center justify-between">
              <h2 className="text-base font-extrabold text-sky-600">UPSC CSE Syllabus Tracker</h2>
              <span className="rounded-xl bg-sky-600 px-3 py-1 text-xs font-extrabold text-white">{upscPercent}% Covered</span>
            </div>
            <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-sky-100">
              <div className="h-full bg-sky-600" style={{ width: `${upscPercent}%` }} />
            </div>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                if (!newUpscSubject.trim() || !newUpscTopic.trim()) return;
                if (editingUpscId) {
                  setUpscTopics((p) => p.map((u) => (u.id === editingUpscId ? { ...u, stage: newUpscStage, subject: newUpscSubject, topic: newUpscTopic } : u)));
                  setEditingUpscId(null);
                } else {
                  setUpscTopics((p) => [...p, { id: 'u_' + Date.now(), stage: newUpscStage, subject: newUpscSubject, topic: newUpscTopic, done: false }]);
                }
                setNewUpscSubject('');
                setNewUpscTopic('');
              }}
              className="mt-3 space-y-2"
            >
              <div className="grid grid-cols-2 gap-2">
                <select value={newUpscStage} onChange={(e) => setNewUpscStage(e.target.value)} className="rounded-xl border border-slate-200 bg-transparent px-2.5 py-2 text-xs font-bold">
                  <option value="Prelims GS-I" className="text-slate-900">Prelims GS-I</option>
                  <option value="Prelims CSAT" className="text-slate-900">Prelims CSAT</option>
                  <option value="Mains GS-I to IV" className="text-slate-900">Mains GS-I to IV</option>
                  <option value="Mains Essay & Opt" className="text-slate-900">Mains Essay & Optional</option>
                </select>
                <input type="text" placeholder="Subject" value={newUpscSubject} onChange={(e) => setNewUpscSubject(e.target.value)} className="rounded-xl border border-slate-200 bg-transparent px-3 py-2 text-xs" />
              </div>
              <div className="flex gap-2">
                <input type="text" placeholder="Book / Portion" value={newUpscTopic} onChange={(e) => setNewUpscTopic(e.target.value)} className="flex-1 rounded-xl border border-slate-200 bg-transparent px-3 py-2 text-xs" />
                <button type="submit" className="rounded-xl bg-sky-600 px-3.5 py-2 text-xs font-extrabold text-white">
                  {editingUpscId ? 'Update' : '+ Add'}
                </button>
              </div>
            </form>

            <div className="mt-4 space-y-2">
              {upscTopics.map((item) => (
                <div key={item.id} className="flex items-center justify-between rounded-xl border border-sky-100 bg-sky-50/40 dark:bg-slate-800/60 p-3 text-xs">
                  <div onClick={() => setUpscTopics((p) => p.map((u) => (u.id === item.id ? { ...u, done: !u.done } : u)))} className="cursor-pointer flex-1">
                    <span className="rounded bg-sky-100 px-2 py-0.5 text-[10px] font-extrabold text-sky-800">{item.stage}</span>
                    <span className="ml-2 font-bold text-slate-500">{item.subject}</span>
                    <p className={`mt-1 font-extrabold ${item.done ? 'line-through text-slate-400' : ''}`}>{item.topic}</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => {
                        setEditingUpscId(item.id);
                        setNewUpscStage(item.stage);
                        setNewUpscSubject(item.subject);
                        setNewUpscTopic(item.topic);
                      }}
                      className="text-indigo-600"
                    >
                      <Edit3 className="h-3.5 w-3.5" />
                    </button>
                    <button onClick={() => setUpscTopics((p) => p.filter((u) => u.id !== item.id))} className="text-rose-500">
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ================= MATRIX & ALARMS TAB ================= */}
        {activeTab === 'matrix' && (
          <>
            <div className={`rounded-2xl border p-4 ${cardBg}`}>
              <div className="flex items-center justify-between">
                <h2 className="text-sm font-extrabold text-indigo-600">Monthly Matrix (Dec 2026 – Apr 2027)</h2>
                <select
                  value={`${matrixYear}-${matrixMonth}`}
                  onChange={(e) => {
                    const [y, m] = e.target.value.split('-').map(Number);
                    setMatrixYear(y);
                    setMatrixMonth(m);
                  }}
                  className="rounded-xl border border-indigo-200 bg-indigo-50 px-2.5 py-1 text-xs font-extrabold text-indigo-900"
                >
                  {ALLOWED_MATRIX_MONTHS.map((m) => (
                    <option key={m.label} value={`${m.year}-${m.month}`}>{m.label}</option>
                  ))}
                </select>
              </div>

              <div className="mt-3 overflow-x-auto rounded-xl border border-slate-200 dark:border-slate-800">
                <table className="w-full border-collapse text-left text-xs">
                  <thead>
                    <tr className="bg-indigo-600 text-white">
                      <th className="sticky left-0 z-10 min-w-[130px] bg-indigo-600 px-3 py-2">Habit / To-Do</th>
                      {Array.from({ length: daysInSelectedMonth }, (_, i) => i + 1).map((day) => (
                        <th key={day} className="min-w-[28px] border-l border-indigo-500 px-1 py-2 text-center">{day}</th>
                      ))}
                      <th className="min-w-[52px] border-l border-indigo-500 px-2 py-2 text-center">Score</th>
                    </tr>
                  </thead>
                  <tbody>
                    {matrixTasks.map((task) => {
                      const rowLogs = matrixLogs[monthKey]?.[task.id] || {};
                      const completedCount = Object.values(rowLogs).filter(Boolean).length;
                      return (
                        <tr key={task.id} className="border-t border-slate-200 dark:border-slate-800">
                          <td className={`sticky left-0 z-10 px-2.5 py-2 font-medium ${darkMode ? 'bg-slate-900' : 'bg-white'}`}>
                            <span className="truncate block max-w-[115px]">{task.title}</span>
                          </td>
                          {Array.from({ length: daysInSelectedMonth }, (_, i) => i + 1).map((day) => {
                            const isChecked = !!rowLogs[day];
                            const missed = !isChecked && isPastDay(day);
                            return (
                              <td key={day} onClick={() => toggleMatrixCell(task.id, day)} className="cursor-pointer border-l border-slate-200 dark:border-slate-800 p-1 text-center">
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

            {/* Alarms */}
            <div className={`rounded-2xl border p-4 ${cardBg}`}>
              <div className="flex items-center justify-between">
                <h2 className="text-sm font-extrabold text-rose-600">Loud Alarms & 9:00 AM College Reminder</h2>
                <button onClick={triggerNineAmBriefing} className="rounded-xl bg-indigo-600 px-3 py-1.5 text-xs font-extrabold text-white">
                  Preview 9:00 AM Alert
                </button>
              </div>
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  setAlarms((p) => [...p, { id: Date.now(), time: newAlarmTime, label: newAlarmLabel || 'Alarm', tone: newAlarmTone, snoozeMins: Number(newAlarmSnooze), active: true }]);
                  setNewAlarmLabel('');
                }}
                className="mt-3 grid grid-cols-2 gap-2"
              >
                <input type="time" value={newAlarmTime} onChange={(e) => setNewAlarmTime(e.target.value)} className="rounded-xl border border-slate-200 bg-transparent px-3 py-2 text-xs font-bold" required />
                <input type="text" placeholder="Label" value={newAlarmLabel} onChange={(e) => setNewAlarmLabel(e.target.value)} className="rounded-xl border border-slate-200 bg-transparent px-3 py-2 text-xs" />
                <button type="submit" className="col-span-2 rounded-xl bg-rose-600 py-2 text-xs font-extrabold text-white">+ Save Alarm</button>
              </form>
            </div>
          </>
        )}

        {/* ================= MONEY WALLET TAB (WITH EDIT) ================= */}
        {activeTab === 'money' && (
          <div className="space-y-4">
            <div className="rounded-3xl bg-gradient-to-br from-emerald-600 to-teal-700 p-5 text-white shadow-md">
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold uppercase text-emerald-100">Cash Balance</span>
                <div className="flex items-center gap-1 text-xs">
                  <span>Opening: ₹</span>
                  <input type="number" value={startingBalance} onChange={(e) => setStartingBalance(Number(e.target.value))} className="w-20 rounded-lg bg-white/20 px-2 py-0.5 text-right font-bold text-white" />
                </div>
              </div>
              <h2 className="mt-2 text-4xl font-extrabold">₹{currentBalance}</h2>
              <div className="mt-2 flex gap-4 text-xs font-bold">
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
                  if (editingTxId) {
                    setTransactions((p) => p.map((t) => (t.id === editingTxId ? { ...t, type: txType, title: txTitle, amount: Number(txAmount) } : t)));
                    setEditingTxId(null);
                  } else {
                    setTransactions((p) => [{ id: Date.now(), type: txType, title: txTitle, amount: Number(txAmount), date: todayStr }, ...p]);
                  }
                  setTxTitle('');
                  setTxAmount('');
                }}
                className="flex gap-2"
              >
                <input type="text" placeholder="Description" value={txTitle} onChange={(e) => setTxTitle(e.target.value)} className="flex-1 rounded-xl border border-slate-200 bg-transparent px-3 py-2 text-xs" required />
                <input type="number" placeholder="₹" value={txAmount} onChange={(e) => setTxAmount(e.target.value)} className="w-20 rounded-xl border border-slate-200 bg-transparent px-3 py-2 text-xs font-bold" required />
                <button type="submit" className="rounded-xl bg-slate-900 px-3.5 py-2 text-xs font-bold text-white">
                  {editingTxId ? 'Update' : 'Save'}
                </button>
              </form>

              <div className="mt-3 space-y-2">
                {transactions.map((tx) => (
                  <div key={tx.id} className="flex items-center justify-between rounded-xl bg-slate-500/5 px-3 py-2 text-xs">
                    <span>{tx.title}</span>
                    <div className="flex items-center gap-2">
                      <span className={`font-extrabold ${tx.type === 'income' ? 'text-emerald-600' : 'text-rose-600'}`}>
                        {tx.type === 'income' ? `+₹${tx.amount}` : `-₹${tx.amount}`}
                      </span>
                      <button
                        onClick={() => {
                          setEditingTxId(tx.id);
                          setTxType(tx.type);
                          setTxTitle(tx.title);
                          setTxAmount(tx.amount);
                        }}
                        className="text-indigo-600"
                      >
                        <Edit3 className="h-3.5 w-3.5" />
                      </button>
                      <button onClick={() => setTransactions((p) => p.filter((i) => i.id !== tx.id))} className="text-rose-500">
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* ================= SETTINGS PAGE (TAPPED FROM OVI LOGO) ================= */}
        {activeTab === 'settings' && (
          <div className={`rounded-3xl border p-5 space-y-4 ${cardBg}`}>
            <h2 className="text-base font-extrabold text-indigo-600 flex items-center gap-2">
              <Settings className="h-5 w-5" /> OviVerse Settings & Custom Emojis
            </h2>

            {/* Custom Mood Emojis Manager */}
            <div className="rounded-2xl border border-indigo-200/70 bg-indigo-50/40 dark:bg-slate-800/50 p-3.5 space-y-2 text-xs">
              <p className="font-extrabold text-indigo-700">Customize Your Mood Emojis</p>
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  if (!newEmojiIcon.trim() || !newEmojiLabel.trim()) return;
                  setCustomMoods((p) => [...p, { emoji: newEmojiIcon.trim(), label: newEmojiLabel.trim() }]);
                  setNewEmojiIcon('');
                  setNewEmojiLabel('');
                }}
                className="flex gap-2"
              >
                <input type="text" placeholder="Emoji (🥳)" value={newEmojiIcon} onChange={(e) => setNewEmojiIcon(e.target.value)} className="w-20 rounded-xl border border-slate-200 bg-white px-2.5 py-2 text-center text-slate-900" required />
                <input type="text" placeholder="Mood Label (Excited)" value={newEmojiLabel} onChange={(e) => setNewEmojiLabel(e.target.value)} className="flex-1 rounded-xl border border-slate-200 bg-white px-3 py-2 text-slate-900" required />
                <button type="submit" className="rounded-xl bg-indigo-600 px-3 py-2 font-extrabold text-white">+ Add</button>
              </form>
              <div className="flex flex-wrap gap-1.5 pt-1">
                {customMoods.map((m, idx) => (
                  <span key={idx} className="inline-flex items-center gap-1 rounded-full bg-white px-2.5 py-1 text-slate-800 font-bold shadow-xs">
                    {m.emoji} {m.label}
                    {customMoods.length > 2 && (
                      <button onClick={() => setCustomMoods((p) => p.filter((_, i) => i !== idx))} className="text-rose-500 ml-1">×</button>
                    )}
                  </span>
                ))}
              </div>
            </div>

            {/* PIN Lock */}
            <div className="rounded-2xl border border-rose-200/70 bg-rose-50/40 dark:bg-slate-800/50 p-3.5 space-y-2 text-xs">
              <p className="font-extrabold text-rose-700 flex items-center gap-1.5"><ShieldCheck className="h-4 w-4" /> Book Journal & App PIN Lock</p>
              <div className="grid grid-cols-2 gap-2">
                <input
                  type="password"
                  maxLength={4}
                  inputMode="numeric"
                  placeholder="4-digit PIN"
                  value={profile.appPin || ''}
                  onChange={(e) => setProfile((p) => ({ ...p, appPin: e.target.value.replace(/\D/g, '').slice(0, 4) }))}
                  className="rounded-xl border border-rose-200 bg-white px-3 py-2 text-center font-extrabold text-slate-900"
                />
                <select
                  value={profile.lockMode || 'journal'}
                  onChange={(e) => setProfile((p) => ({ ...p, lockMode: e.target.value }))}
                  className="rounded-xl border border-rose-200 bg-white px-2.5 py-2 font-bold text-slate-900"
                >
                  <option value="journal">Lock Book Journal</option>
                  <option value="app">Lock Entire App</option>
                </select>
              </div>
            </div>

            {/* Morning Briefing Time & Dark Mode */}
            <div className="grid grid-cols-2 gap-3 text-xs">
              <div>
                <label className="font-bold text-slate-500">Daily College Reminder Time</label>
                <input
                  type="time"
                  value={profile.morningBriefingTime || '09:00'}
                  onChange={(e) => setProfile((p) => ({ ...p, morningBriefingTime: e.target.value }))}
                  className="mt-1 w-full rounded-xl border border-slate-200 bg-transparent px-3 py-2 font-bold"
                />
              </div>
              <div>
                <label className="font-bold text-slate-500">Daily Calorie Goal</label>
                <input
                  type="number"
                  value={profile.calorieGoal}
                  onChange={(e) => setProfile((p) => ({ ...p, calorieGoal: Number(e.target.value) }))}
                  className="mt-1 w-full rounded-xl border border-slate-200 bg-transparent px-3 py-2 font-bold"
                />
              </div>
            </div>
          </div>
        )}
      </main>

      {/* OVIAI CHATBOT DRAWER */}
      {showChat && (
        <div className="fixed inset-0 z-40 flex items-end sm:items-center justify-center bg-black/50 p-4">
          <div className={`flex h-[70vh] w-full max-w-md flex-col rounded-3xl p-4 shadow-xl ${darkMode ? 'bg-slate-900 text-white' : 'bg-white text-slate-900'}`}>
            <div className="flex items-center justify-between border-b pb-3 border-slate-200 dark:border-slate-800">
              <h3 className="text-sm font-extrabold flex items-center gap-1.5"><Sparkles className="h-4 w-4 text-indigo-600" /> OviAI</h3>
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
              <input type="text" placeholder="Ask Day Order, subjects, or food..." value={chatInput} onChange={(e) => setChatInput(e.target.value)} className="flex-1 rounded-xl border border-slate-200 bg-transparent px-3 py-2 text-xs" />
              <button type="submit" className="rounded-xl bg-indigo-600 px-3.5 py-2 text-white"><Send className="h-4 w-4" /></button>
            </form>
          </div>
        </div>
      )}

      {/* CLEAN BOTTOM NAVIGATION (HOME, COLLEGE, FOOD, UPSC, MATRIX, JOURNAL) */}
      <nav className={`fixed bottom-0 left-0 right-0 z-30 border-t px-1.5 py-2 backdrop-blur-md ${darkMode ? 'bg-slate-900/95 border-slate-800' : 'bg-white/95 border-slate-200'}`}>
        <div className="mx-auto flex max-w-2xl items-center justify-around">
          {[
            { id: 'home', label: 'Home', icon: Home, activeColor: 'text-indigo-600 bg-indigo-50' },
            { id: 'college', label: 'College', icon: BookOpen, activeColor: 'text-violet-600 bg-violet-50' },
            { id: 'food', label: 'Food', icon: Utensils, activeColor: 'text-amber-600 bg-amber-50' },
            { id: 'upsc', label: 'UPSC', icon: Award, activeColor: 'text-sky-600 bg-sky-50' },
            { id: 'matrix', label: 'Matrix', icon: Calendar, activeColor: 'text-teal-600 bg-teal-50' },
            { id: 'journal', label: 'Journal', icon: BookHeart, activeColor: 'text-rose-600 bg-rose-50' }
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
