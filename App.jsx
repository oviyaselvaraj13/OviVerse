import React, { useState, useEffect, useRef } from 'react';
import {
  Home, Calendar, BookOpen, Wallet, Heart, User, Plus, X,
  Bell, Moon, Sun, Sparkles, Droplets, Flame, Trash2,
  Send, Volume2, ArrowUpRight, ArrowDownLeft,
  Users, CheckCircle2, Download, Briefcase, Clock, AlertTriangle, BookHeart, Smile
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

// --- WEB AUDIO SYNTHESIZED RINGTONES ---
const RINGTONES = [
  { id: 'sunrise', name: 'Morning Sunrise Chime', notes: [523.25, 659.25, 783.99, 1046.5] },
  { id: 'temple', name: 'Temple Bell Calm', notes: [440, 554.37, 659.25, 880] },
  { id: 'marimba', name: 'Marimba Breeze', notes: [587.33, 739.99, 880, 1174.66] },
  { id: 'pulse', name: 'Digital Focus Pulse', notes: [880, 880, 1046.5, 880] },
  { id: 'harp', name: 'Soft Harp Arpeggio', notes: [392.0, 493.88, 587.33, 783.99] }
];

function playToneSequence(toneId) {
  try {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    const tone = RINGTONES.find((r) => r.id === toneId) || RINGTONES[0];

    tone.notes.forEach((freq, idx) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = toneId === 'pulse' ? 'triangle' : 'sine';
      osc.frequency.setValueAtTime(freq, ctx.currentTime + idx * 0.22);
      gain.gain.setValueAtTime(0.001, ctx.currentTime + idx * 0.22);
      gain.gain.exponentialRampToValueAtTime(0.28, ctx.currentTime + idx * 0.22 + 0.04);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + idx * 0.22 + 0.45);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(ctx.currentTime + idx * 0.22);
      osc.stop(ctx.currentTime + idx * 0.22 + 0.48);
    });
  } catch (e) {
    console.warn('Audio playback blocked until interaction:', e);
  }
}

// --- INDIAN FOOD QUICK DATABASE ---
const INDIAN_FOOD_DB = [
  { name: 'Dosa (1 Plain)', kcal: 133 },
  { name: 'Masala Dosa (1)', kcal: 250 },
  { name: 'Idli (2 pcs)', kcal: 116 },
  { name: 'Sambar (1 bowl)', kcal: 110 },
  { name: 'Coconut Chutney (2 tbsp)', kcal: 75 },
  { name: 'Chapati / Roti (1)', kcal: 104 },
  { name: 'Steamed Rice (1 cup)', kcal: 205 },
  { name: 'Curd Rice (1 bowl)', kcal: 220 },
  { name: 'Pomegranate (1 bowl)', kcal: 120 },
  { name: 'Guava (1 medium)', kcal: 68 },
  { name: 'Banana (1 medium)', kcal: 105 },
  { name: 'Milk (1 cup / 250ml)', kcal: 150 },
  { name: 'Boiled Egg (1)', kcal: 78 },
  { name: 'Filter Coffee / Tea (1 cup)', kcal: 90 },
  { name: 'Upma / Poha (1 bowl)', kcal: 195 },
  { name: 'Dal Tadka (1 bowl)', kcal: 160 }
];

const MOOD_OPTIONS = [
  { emoji: '😊', label: 'Happy' },
  { emoji: '😌', label: 'Calm' },
  { emoji: '⚡', label: 'Energetic' },
  { emoji: '😴', label: 'Tired' },
  { emoji: '😟', label: 'Stressed' }
];

export default function App() {
  const [activeTab, setActiveTab] = useState('home');
  const [darkMode, setDarkMode] = usePersistentState('oviverse_dark', false);
  const todayStr = new Date().toISOString().split('T')[0];

  // User Profile
  const [profile, setProfile] = usePersistentState('oviverse_profile', {
    name: 'Ovi',
    waterGoal: 2500,
    calorieGoal: 1800,
    geminiApiKey: ''
  });

  // ================= COLLEGE: DAY ORDER TIMETABLE, BAG MATERIALS, COMPONENTS & EXAMS =================
  const [currentDayOrder, setCurrentDayOrder] = usePersistentState('oviverse_current_do', 'Day Order 1');
  const [selectedDoView, setSelectedDoView] = useState('Day Order 1');
  const [collegeSubTab, setCollegeSubTab] = useState('timetable');

  const [dayOrderSchedule, setDayOrderSchedule] = usePersistentState('oviverse_do_schedule', {
    'Day Order 1': [
      { id: 'do1_1', period: '1st Hour (8:30 AM)', subject: 'Financial Management', materials: 'Calculator, FM Notebook' },
      { id: 'do1_2', period: '2nd Hour (9:30 AM)', subject: 'Business Law', materials: 'Law Bare Act / Notes' }
    ],
    'Day Order 2': [
      { id: 'do2_1', period: '1st Hour (8:30 AM)', subject: 'Marketing Management', materials: 'Case Study File' }
    ],
    'Day Order 3': [],
    'Day Order 4': [],
    'Day Order 5': [],
    'Day Order 6': []
  });
  const [packedToday, setPackedToday] = usePersistentState('oviverse_packed_today', {});
  const [newPeriodTime, setNewPeriodTime] = useState('');
  const [newPeriodSubject, setNewPeriodSubject] = useState('');
  const [newPeriodMaterials, setNewPeriodMaterials] = useState('');

  // Components (Activities / Assignments per Subject with Reminders)
  const [components, setComponents] = usePersistentState('oviverse_components', [
    {
      id: 'c1',
      subject: 'Financial Management',
      title: 'Component 1: Capital Budgeting Assignment',
      dueDate: '2026-12-03',
      reminderTime: '07:30',
      done: false
    },
    {
      id: 'c2',
      subject: 'Business Law',
      title: 'Component 2: Sales of Goods Act Case Presentation',
      dueDate: '2026-12-06',
      reminderTime: '08:00',
      done: false
    }
  ]);
  const [compSubject, setCompSubject] = useState('');
  const [compTitle, setCompTitle] = useState('');
  const [compDueDate, setCompDueDate] = useState('');
  const [compReminderTime, setCompReminderTime] = useState('07:30');

  // Exam Timetable & Countdown
  const [exams, setExams] = usePersistentState('oviverse_exams', [
    { id: 'ex1', subject: 'Financial Management', date: '2026-12-10', session: 'FN (9:30 AM)', syllabus: 'Units 1 to 4 (Cost of Capital, Capital Budgeting)' },
    { id: 'ex2', subject: 'Business Law', date: '2026-12-14', session: 'FN (9:30 AM)', syllabus: 'Sales of Goods Act & Contract Essentials' }
  ]);
  const [examSubject, setExamSubject] = useState('');
  const [examDate, setExamDate] = useState('');
  const [examSession, setExamSession] = useState('FN (9:30 AM)');
  const [examSyllabus, setExamSyllabus] = useState('');

  // Subjects & Revision Status
  const [subjects, setSubjects] = usePersistentState('oviverse_subjects', [
    { id: 1, name: 'Financial Management', status: 'Revised', nextReview: 'In 3 days' },
    { id: 2, name: 'Business Law (Sales of Goods Act)', status: 'First Read', nextReview: 'Tomorrow' }
  ]);
  const [newSubject, setNewSubject] = useState('');

  // ================= MONTHLY TO-DO MATRIX =================
  const now = new Date();
  const [matrixYear, setMatrixYear] = useState(now.getFullYear());
  const [matrixMonth, setMatrixMonth] = useState(now.getMonth());
  const [matrixTasks, setMatrixTasks] = usePersistentState('oviverse_matrix_tasks', [
    { id: 'm1', title: 'Wake up before 6:30 AM' },
    { id: 'm2', title: 'Drink 2.5L Water' },
    { id: 'm3', title: '1 Hr Financial Mgmt / BBA Study' },
    { id: 'm4', title: 'Eat Fruits & Healthy Meals' },
    { id: 'm5', title: 'Evening Walk / Stretch (20m)' }
  ]);
  const [matrixLogs, setMatrixLogs] = usePersistentState('oviverse_matrix_logs', {});
  const [newMatrixTask, setNewMatrixTask] = useState('');

  // ================= MONEY MANAGER =================
  const [startingBalance, setStartingBalance] = usePersistentState('oviverse_start_balance', 2000);
  const [transactions, setTransactions] = usePersistentState('oviverse_transactions', [
    { id: 1, type: 'income', title: 'Pocket Money from Parents', amount: 1500, date: '2026-11-28' },
    { id: 2, type: 'expense', title: 'College Canteen & Fruit Juice', amount: 120, date: '2026-11-29' }
  ]);
  const [txType, setTxType] = useState('expense');
  const [txTitle, setTxTitle] = useState('');
  const [txAmount, setTxAmount] = useState('');

  const [ious, setIous] = usePersistentState('oviverse_ious', [
    { id: 1, person: 'College Friend', reason: 'Auto & Printouts split', amount: 80, settled: false }
  ]);
  const [iouPerson, setIouPerson] = useState('');
  const [iouReason, setIouReason] = useState('');
  const [iouAmount, setIouAmount] = useState('');

  // ================= FOOD, HYDRATION & JOURNAL / GROWTH =================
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

  // Gratitude Journal & Personal Growth State
  const [journalEntries, setJournalEntries] = usePersistentState('oviverse_journal', [
    {
      id: 'j1',
      date: '2026-11-29',
      mood: '😊 Happy',
      gratitude: 'Grateful for finishing my college project presentation smoothly.',
      win: 'Built and customized OviVerse right on my phone!'
    }
  ]);
  const [journalMood, setJournalMood] = useState('😊 Happy');
  const [journalGratitude, setJournalGratitude] = useState('');
  const [journalWin, setJournalWin] = useState('');

  // ================= FULL-SCREEN ALARMS =================
  const [alarms, setAlarms] = usePersistentState('oviverse_alarms', [
    { id: 1, time: '06:30', label: 'Morning College Prep & Bag Check', tone: 'sunrise', snoozeMins: 10, active: true },
    { id: 2, time: '19:30', label: 'Daily BBA Component & Exam Prep', tone: 'temple', snoozeMins: 5, active: true }
  ]);
  const [newAlarmTime, setNewAlarmTime] = useState('08:00');
  const [newAlarmLabel, setNewAlarmLabel] = useState('');
  const [newAlarmTone, setNewAlarmTone] = useState('sunrise');
  const [newAlarmSnooze, setNewAlarmSnooze] = useState(10);
  const [ringingAlarm, setRingingAlarm] = useState(null);
  const [lastTriggeredMinute, setLastTriggeredMinute] = useState('');
  const ringIntervalRef = useRef(null);

  // ================= OVIAI CHATBOT =================
  const [showChat, setShowChat] = useState(false);
  const [chatInput, setChatInput] = useState('');
  const [chatMessages, setChatMessages] = usePersistentState('oviverse_chat', [
    {
      role: 'assistant',
      text: 'Vanakkam Ovi! Ask me about today’s Day Order classes, materials to pack, upcoming exams, pending components, journal reflections, or your cash balance!'
    }
  ]);
  const [isAiLoading, setIsAiLoading] = useState(false);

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
    playToneSequence(alarmObj.tone || 'sunrise');
    if (navigator.vibrate) navigator.vibrate([500, 250, 500, 250, 700]);

    if (ringIntervalRef.current) clearInterval(ringIntervalRef.current);
    ringIntervalRef.current = setInterval(() => {
      playToneSequence(alarmObj.tone || 'sunrise');
      if (navigator.vibrate) navigator.vibrate([400, 200, 400]);
    }, 2600);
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

  // --- HELPER CALCULATIONS ---
  const getDaysLeft = (dateStr) => {
    if (!dateStr) return null;
    const target = new Date(dateStr + 'T00:00:00');
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    return Math.ceil((target - today) / (1000 * 60 * 60 * 24));
  };

  const todaysClasses = dayOrderSchedule[currentDayOrder] || [];
  const pendingComponents = components.filter((c) => !c.done);
  const sortedExams = [...exams].sort((a, b) => new Date(a.date) - new Date(b.date));

  const totalIncome = transactions.filter((t) => t.type === 'income').reduce((s, t) => s + Number(t.amount || 0), 0);
  const totalExpense = transactions.filter((t) => t.type === 'expense').reduce((s, t) => s + Number(t.amount || 0), 0);
  const currentBalance = Number(startingBalance || 0) + totalIncome - totalExpense;

  const todayFoods = foodLogs.filter((f) => f.date === todayStr);
  const todayCalories = todayFoods.reduce((s, f) => s + Number(f.totalKcal || 0), 0);

  const getGreeting = () => {
    const h = new Date().getHours();
    if (h < 12) return 'Good morning';
    if (h < 17) return 'Good afternoon';
    return 'Good evening';
  };

  // --- MONTHLY MATRIX HELPERS ---
  const daysInSelectedMonth = new Date(matrixYear, matrixMonth + 1, 0).getDate();
  const monthKey = `${matrixYear}-${String(matrixMonth + 1).padStart(2, '0')}`;
  const monthNames = [
    'January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December'
  ];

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

  // --- JOURNAL HANDLER ---
  const handleAddJournal = (e) => {
    e.preventDefault();
    if (!journalGratitude.trim() && !journalWin.trim()) return;
    setJournalEntries((prev) => [
      {
        id: 'j_' + Date.now(),
        date: todayStr,
        mood: journalMood,
        gratitude: journalGratitude.trim(),
        win: journalWin.trim()
      },
      ...prev
    ]);
    setJournalGratitude('');
    setJournalWin('');
  };

  // --- MONEY HANDLERS ---
  const handleAddTransaction = (e) => {
    e.preventDefault();
    if (!txTitle.trim() || !txAmount || Number(txAmount) <= 0) return;
    setTransactions((prev) => [
      { id: Date.now(), type: txType, title: txTitle.trim(), amount: Number(txAmount), date: todayStr },
      ...prev
    ]);
    setTxTitle('');
    setTxAmount('');
  };

  const settleIou = (id) => {
    const target = ious.find((i) => i.id === id);
    if (!target || target.settled) return;
    setIous((prev) => prev.map((i) => (i.id === id ? { ...i, settled: true } : i)));
    setTransactions((prev) => [
      { id: Date.now(), type: 'income', title: `Split Settled: ${target.person}`, amount: Number(target.amount), date: todayStr },
      ...prev
    ]);
  };

  // --- OVIAI CHATBOT ---
  const handleSendChat = (e) => {
    e.preventDefault();
    const q = chatInput.trim();
    if (!q) return;
    setChatMessages((prev) => [...prev, { role: 'user', text: q }]);
    setChatInput('');
    setIsAiLoading(true);

    const lower = q.toLowerCase();
    let reply = '';

    if (lower.includes('day order') || lower.includes('timetable') || lower.includes('bag') || lower.includes('material') || lower.includes('class')) {
      if (todaysClasses.length === 0) {
        reply = `Today is set to ${currentDayOrder}, and no classes are added yet. Go to College → Day Order & Bag to add your periods & materials!`;
      } else {
        const list = todaysClasses.map((c) => `• ${c.period}: ${c.subject} (Pack: ${c.materials || 'Standard notes'})`).join('\n');
        reply = `Today is ${currentDayOrder}:\n${list}`;
      }
    } else if (lower.includes('component') || lower.includes('assignment')) {
      reply =
        pendingComponents.length > 0
          ? `You have ${pendingComponents.length} pending components:\n` +
            pendingComponents.map((c) => `• ${c.subject}: ${c.title} (Due: ${c.dueDate}, ${getDaysLeft(c.dueDate)} days left)`).join('\n')
          : 'All college components/assignments are completed!';
    } else if (lower.includes('exam')) {
      reply =
        sortedExams.length > 0
          ? `Upcoming Exams:\n` +
            sortedExams.map((ex) => `• ${ex.subject} on ${ex.date} (${getDaysLeft(ex.date)} days left)`).join('\n')
          : 'No exam dates added yet. Add them in College → Exam Timetable!';
    } else if (lower.includes('journal') || lower.includes('gratitude') || lower.includes('mood')) {
      reply =
        journalEntries.length > 0
          ? `You have ${journalEntries.length} journal reflections saved. Latest (${journalEntries[0].date} • ${journalEntries[0].mood}): "${journalEntries[0].gratitude || journalEntries[0].win}"`
          : 'No journal entries yet—open Food & Care → Gratitude Journal to log today’s reflection!';
    } else if (lower.includes('balance') || lower.includes('money')) {
      reply = `Your current cash balance is ₹${currentBalance} (Income: +₹${totalIncome}, Expenses: -₹${totalExpense}).`;
    } else if (lower.includes('calorie') || lower.includes('food')) {
      reply = `Today's intake: ${todayCalories} / ${profile.calorieGoal} kcal (${Math.max(0, profile.calorieGoal - todayCalories)} kcal left).`;
    } else {
      reply = `Here is your live snapshot, ${profile.name}:\n• ${currentDayOrder}: ${todaysClasses.length} classes scheduled\n• Pending Components: ${pendingComponents.length}\n• Cash Balance: ₹${currentBalance}\n• Calories: ${todayCalories}/${profile.calorieGoal} kcal\n• Journal Entries: ${journalEntries.length}`;
    }

    setTimeout(() => {
      setChatMessages((prev) => [...prev, { role: 'assistant', text: reply }]);
      setIsAiLoading(false);
    }, 200);
  };

  const exportBackup = () => {
    const payload = {
      profile, currentDayOrder, dayOrderSchedule, components, exams, subjects,
      matrixTasks, matrixLogs, startingBalance, transactions, ious, foodLogs, waterLogs, journalEntries, alarms
    };
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `OviVerse_Backup_${todayStr}.json`;
    a.click();
  };

  const bgMain = darkMode ? 'bg-slate-950 text-slate-100' : 'bg-[#F3F8F6] text-slate-900';
  const cardBg = darkMode ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-100 shadow-sm';

  return (
    <div className={`min-h-screen pb-24 transition-colors duration-200 ${bgMain}`}>
      {/* FULL-SCREEN ALARM OVERLAY */}
      {ringingAlarm && (
        <div className="fixed inset-0 z-50 flex flex-col items-center justify-between bg-gradient-to-br from-indigo-700 via-teal-600 to-emerald-600 p-8 text-white">
          <div className="mt-10 text-center">
            <div className="mx-auto mb-6 flex h-24 w-24 items-center justify-center rounded-full bg-white/20 backdrop-blur-md animate-bounce">
              <Bell className="h-12 w-12 text-amber-300" />
            </div>
            <p className="text-sm font-semibold uppercase tracking-widest text-emerald-100">OviVerse Reminder</p>
            <h1 className="mt-2 text-6xl font-extrabold tracking-tight">{ringingAlarm.time}</h1>
            <p className="mt-4 text-xl font-medium text-white/95">{ringingAlarm.label || 'Reminder Alert'}</p>
          </div>

          <div className="w-full max-w-sm space-y-4 mb-8">
            <button
              onClick={snoozeAlarm}
              className="w-full rounded-2xl bg-amber-400 py-4 text-lg font-bold text-slate-950 shadow-lg"
            >
              Snooze ({ringingAlarm.snoozeMins || 5} mins)
            </button>
            <button
              onClick={stopAlarmSound}
              className="w-full rounded-2xl bg-white py-4 text-lg font-bold text-emerald-800 shadow-lg"
            >
              Dismiss
            </button>
          </div>
        </div>
      )}

      {/* TOP HEADER */}
      <header className={`sticky top-0 z-30 border-b px-4 py-3 backdrop-blur-md ${darkMode ? 'bg-slate-900/90 border-slate-800' : 'bg-white/90 border-slate-200/70'}`}>
        <div className="mx-auto flex max-w-2xl items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-tr from-indigo-600 via-teal-500 to-emerald-400 font-extrabold text-white shadow-sm">
              Ovi
            </div>
            <div>
              <span className="font-bold tracking-tight text-base">OviVerse</span>
              <span className="ml-2 rounded-full bg-emerald-100 px-2 py-0.5 text-[10px] font-semibold text-emerald-800">
                Saved Offline
              </span>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => setShowChat(true)}
              className="flex items-center gap-1.5 rounded-full bg-gradient-to-r from-indigo-600 to-violet-600 px-3 py-1.5 text-xs font-semibold text-white shadow-sm"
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

      {/* MAIN CONTENT */}
      <main className="mx-auto max-w-2xl space-y-5 p-4">
        {/* ================= HOME TAB ================= */}
        {activeTab === 'home' && (
          <>
            {/* Greeting Hero */}
            <div className="rounded-3xl bg-gradient-to-r from-indigo-600 via-teal-600 to-emerald-500 p-5 text-white shadow-md">
              <p className="text-xs font-medium text-indigo-100">
                {new Date().toLocaleDateString('en-IN', { weekday: 'long', day: 'numeric', month: 'short', year: 'numeric' })}
              </p>
              <h1 className="mt-1 text-2xl font-extrabold">
                {getGreeting()}, {profile.name} ✨
              </h1>

              <div className="mt-3 flex items-center justify-between rounded-2xl bg-white/15 px-3.5 py-2 backdrop-blur-sm">
                <span className="text-xs font-bold">Today’s College Day Order:</span>
                <select
                  value={currentDayOrder}
                  onChange={(e) => {
                    setCurrentDayOrder(e.target.value);
                    setSelectedDoView(e.target.value);
                  }}
                  className="rounded-xl bg-white px-2.5 py-1 text-xs font-extrabold text-indigo-800 outline-none"
                >
                  {['Day Order 1', 'Day Order 2', 'Day Order 3', 'Day Order 4', 'Day Order 5', 'Day Order 6'].map((d) => (
                    <option key={d} value={d}>{d}</option>
                  ))}
                </select>
              </div>
            </div>

            {/* TODAY'S DAY ORDER CLASSES & BAG MATERIALS REMINDER */}
            <div className={`rounded-2xl border border-violet-200/80 p-4 ${cardBg}`}>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Briefcase className="h-4 w-4 text-violet-600" />
                  <h2 className="text-sm font-extrabold text-violet-700">
                    {currentDayOrder} — Classes & Bag Materials
                  </h2>
                </div>
                <button
                  onClick={() => {
                    setActiveTab('college');
                    setCollegeSubTab('timetable');
                  }}
                  className="text-xs font-bold text-violet-600 underline"
                >
                  Edit Timetable
                </button>
              </div>

              {todaysClasses.length === 0 ? (
                <p className="mt-2 text-xs text-slate-500">
                  No periods added for {currentDayOrder} yet. Tap "Edit Timetable" to add subjects & materials to pack!
                </p>
              ) : (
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
                            {isPacked ? 'Bag Packed ✓' : 'Tap when packed'}
                          </span>
                        </div>
                        <p className="mt-1 text-[11px] font-medium text-slate-600 dark:text-slate-300">
                          🎒 Take: <b>{cls.materials || 'Regular Notebook'}</b>
                        </p>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>

            {/* UPCOMING COMPONENT REMINDERS & NEXT EXAM */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div
                onClick={() => {
                  setActiveTab('college');
                  setCollegeSubTab('components');
                }}
                className="cursor-pointer rounded-2xl border border-rose-200/80 bg-rose-50/80 p-4 text-rose-950 shadow-sm"
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-extrabold uppercase text-rose-700">Component Reminders</span>
                  <AlertTriangle className="h-4 w-4 text-rose-600" />
                </div>
                {pendingComponents.length === 0 ? (
                  <p className="mt-2 text-xs font-semibold text-rose-800">All components submitted! 🎉</p>
                ) : (
                  <div className="mt-2 space-y-1">
                    {pendingComponents.slice(0, 2).map((c) => (
                      <p key={c.id} className="text-xs font-bold truncate">
                        • {c.subject}: {c.title} ({getDaysLeft(c.dueDate)}d left)
                      </p>
                    ))}
                  </div>
                )}
              </div>

              <div
                onClick={() => {
                  setActiveTab('college');
                  setCollegeSubTab('exams');
                }}
                className="cursor-pointer rounded-2xl border border-indigo-200/80 bg-indigo-50/80 p-4 text-indigo-950 shadow-sm"
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-extrabold uppercase text-indigo-700">Next Exam Countdown</span>
                  <Clock className="h-4 w-4 text-indigo-600" />
                </div>
                {sortedExams.length === 0 ? (
                  <p className="mt-2 text-xs font-semibold text-indigo-800">Tap to add exam dates</p>
                ) : (
                  <div className="mt-2">
                    <p className="text-lg font-extrabold text-indigo-900">
                      {getDaysLeft(sortedExams[0].date)} Days Left
                    </p>
                    <p className="text-xs font-medium text-indigo-700 truncate">
                      {sortedExams[0].subject} ({sortedExams[0].date})
                    </p>
                  </div>
                )}
              </div>
            </div>

            {/* Money & Journal Quick Row */}
            <div className="grid grid-cols-2 gap-3">
              <div
                onClick={() => setActiveTab('money')}
                className="cursor-pointer rounded-2xl border border-emerald-200/80 bg-emerald-50/90 p-4 text-emerald-950 shadow-sm"
              >
                <span className="text-xs font-bold uppercase text-emerald-700">Cash Balance</span>
                <p className="mt-1 text-2xl font-extrabold text-emerald-900">₹{currentBalance}</p>
                <p className="text-[11px] text-emerald-700">+₹{totalIncome} • -₹{totalExpense}</p>
              </div>

              <div
                onClick={() => setActiveTab('wellness')}
                className="cursor-pointer rounded-2xl border border-pink-200/80 bg-pink-50/90 p-4 text-pink-950 shadow-sm"
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold uppercase text-pink-700">Journal & Care</span>
                  <BookHeart className="h-4 w-4 text-pink-600" />
                </div>
                <p className="mt-1 text-lg font-extrabold text-pink-900">{journalEntries.length} Reflections</p>
                <p className="text-[11px] text-pink-700">{todayCalories} kcal • {todayWater} ml</p>
              </div>
            </div>
          </>
        )}

        {/* ================= COLLEGE TAB ================= */}
        {activeTab === 'college' && (
          <div className="space-y-4">
            <div className="flex gap-1.5 overflow-x-auto pb-1">
              {[
                { id: 'timetable', label: 'Day Order & Bag' },
                { id: 'components', label: `Components (${pendingComponents.length})` },
                { id: 'exams', label: 'Exam Timetable' },
                { id: 'subjects', label: 'Revision' }
              ].map((st) => (
                <button
                  key={st.id}
                  onClick={() => setCollegeSubTab(st.id)}
                  className={`whitespace-nowrap rounded-full px-3.5 py-2 text-xs font-extrabold transition ${
                    collegeSubTab === st.id
                      ? 'bg-violet-600 text-white shadow-sm'
                      : 'bg-violet-100/80 text-violet-800'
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
                    <h2 className="text-base font-extrabold text-violet-600">Day Order Timetable & Materials</h2>
                    <p className="text-xs text-slate-500">Set subjects & items to take for Day Order 1 to 6.</p>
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

                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    if (!newPeriodSubject.trim()) return;
                    const entry = {
                      id: 'do_' + Date.now(),
                      period: newPeriodTime.trim() || 'Period',
                      subject: newPeriodSubject.trim(),
                      materials: newPeriodMaterials.trim() || 'Notebook & Pen'
                    };
                    setDayOrderSchedule((prev) => ({
                      ...prev,
                      [selectedDoView]: [...(prev[selectedDoView] || []), entry]
                    }));
                    setNewPeriodTime('');
                    setNewPeriodSubject('');
                    setNewPeriodMaterials('');
                  }}
                  className="mt-3 space-y-2"
                >
                  <div className="grid grid-cols-2 gap-2">
                    <input
                      type="text"
                      placeholder="Hour / Time (e.g., 1st Hr 8:30)"
                      value={newPeriodTime}
                      onChange={(e) => setNewPeriodTime(e.target.value)}
                      className="rounded-xl border border-slate-200 bg-transparent px-3 py-2 text-xs"
                    />
                    <input
                      type="text
