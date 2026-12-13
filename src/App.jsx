import React, { useState, useEffect, useRef, useMemo } from 'react';
import {
  Users, Play, Plus, LogIn, Copy, Check, Crown, Settings, Volume2, VolumeX,
  Clock, Award, Trophy, RotateCcw, Pause, SkipForward, StopCircle, Trash2,
  Sparkles, CheckCircle2, XCircle, AlertCircle, ArrowLeft, ShieldAlert, Send
} from 'lucide-react';
import {
  doc, setDoc, getDoc, updateDoc, onSnapshot, serverTimestamp, runTransaction
} from 'firebase/firestore';
import { db, auth, signInAnonymously, onAuthStateChanged, isFirebaseConfigured } from './firebase';
import { CATEGORIES, getQuestionForCategory } from './data/categoriesAndQuestions';
import { matchAnswer, normalizeArabic } from './utils/arabicNormalizer';
import { soundFX } from './utils/soundEffects';

// حدود حماية لمنع توقف التطبيق عند أي خطأ غير متوقع
class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, message: '' };
  }
  static getDerivedStateFromError(error) {
    return { hasError: true, message: error?.message || 'حدث خطأ غير متوقع' };
  }
  render() {
    if (this.state.hasError) {
      return (
        <div dir="rtl" className="min-h-screen wood-bg flex items-center justify-center p-4">
          <div className="bg-[#FDFBF7] arabesque-border rounded-3xl p-8 max-w-md w-full text-center space-y-4">
            <ShieldAlert className="w-14 h-14 text-red-600 mx-auto" />
            <h2 className="text-2xl font-black text-[#3E2723]">تنبيه في تشغيل اللعبة</h2>
            <p className="text-sm text-[#6D4C41]">{this.state.message}</p>
            <button
              onClick={() => window.location.reload()}
              className="w-full py-3 rounded-xl bg-[#8B5A2B] text-white font-bold hover:bg-[#6F451E] transition"
            >
              إعادة تحميل الصفحة
            </button>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}

// شعار صاد الإبداعي مع النقوش الهندسية
function SaadLogo({ size = 'lg' }) {
  const dim = size === 'sm' ? 'w-12 h-12' : 'w-24 h-24';
  const fontSize = size === 'sm' ? 'text-2xl' : 'text-5xl';
  return (
    <div className="inline-flex flex-col items-center select-none">
      <div className={`relative ${dim} flex items-center justify-center`}>
        <svg viewBox="0 0 120 120" className="w-full h-full drop-shadow-lg">
          <defs>
            <linearGradient id="woodGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#9A6B36" />
              <stop offset="50%" stopColor="#5C3A1A" />
              <stop offset="100%" stopColor="#3E2723" />
            </linearGradient>
            <linearGradient id="goldGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#F3D08A" />
              <stop offset="50%" stopColor="#C8963E" />
              <stop offset="100%" stopColor="#9A6B36" />
            </linearGradient>
          </defs>
          {/* نجمة ثمانية تراثية */}
          <rect
            x="22" y="22" width="76" height="76" rx="14"
            fill="url(#woodGrad)" stroke="url(#goldGrad)" strokeWidth="4"
          />
          <rect
            x="22" y="22" width="76" height="76" rx="14"
            fill="none" stroke="url(#goldGrad)" strokeWidth="3"
            transform="rotate(45 60 60)"
          />
          <circle cx="60" cy="60" r="38" fill="#2A180C" stroke="#E6C384" strokeWidth="2" />
        </svg>
        <span
          className={`absolute ${fontSize} font-black text-[#F6E2B3] font-amiri leading-none pb-1`}
          style={{ textShadow: '0 2px 10px rgba(0,0,0,0.6)' }}
        >
          ص
        </span>
      </div>
      {size !== 'sm' && (
        <div className="mt-2 text-center">
          <h1 className="text-4xl font-black tracking-tight text-[#FDFBF7] drop-shadow">
            صـاد
          </h1>
          <span className="text-xs font-extrabold tracking-[0.35em] text-[#E6C384] uppercase">
            SAAD QUIZ
          </span>
        </div>
      )}
    </div>
  );
}

function generateRoomCode() {
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  let code = '';
  for (let i = 0; i < 5; i++) {
    code += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return code;
}

function getOrCreateLocalPlayerId() {
  let id = sessionStorage.getItem('saad_player_id');
  if (!id) {
    id = 'player_' + Math.random().toString(36).substring(2, 11);
    sessionStorage.setItem('saad_player_id', id);
  }
  return id;
}

function SaadGameContent() {
  // حالة المستخدم والواجهة
  const [playerId, setPlayerId] = useState(() => getOrCreateLocalPlayerId());
  const [playerName, setPlayerName] = useState(() => localStorage.getItem('saad_player_name') || '');
  const [screen, setScreen] = useState('home'); // home | create | join | room
  const [joinCodeInput, setJoinCodeInput] = useState('');
  const [roomCode, setRoomCode] = useState('');
  const [roomData, setRoomData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [copied, setCopied] = useState(false);
  const [muted, setMuted] = useState(false);

  // إعدادات إنشاء الغرفة
  const [totalRounds, setTotalRounds] = useState(5);
  const [maxPlayers, setMaxPlayers] = useState(8);
  const [enabledCategories, setEnabledCategories] = useState(() =>
    CATEGORIES.map((c) => c.id)
  );
  const [showSettingsModal, setShowSettingsModal] = useState(false);

  // حالة اللعب والإجابات والمؤقت
  const [answerInput, setAnswerInput] = useState('');
  const [feedback, setFeedback] = useState(null); // { type: 'success' | 'duplicate' | 'wrong', text: string }
  const [submitting, setSubmitting] = useState(false);
  const [timeLeft, setTimeLeft] = useState(60);
  const [serverOffsetMs, setServerOffsetMs] = useState(0);

  const prevRoundStateRef = useRef(null);
  const autoAdvanceLockRef = useRef(false);

  // تسجيل الدخول المجهول في Firebase مع مهلة أمان
  useEffect(() => {
    if (!isFirebaseConfigured || !auth) return;
    let mounted = true;
    const unsub = onAuthStateChanged(auth, (user) => {
      if (user && mounted) {
        setPlayerId(user.uid);
      }
    });
    signInAnonymously(auth).catch((err) => {
      console.warn('Anonymous auth fallback:', err?.message);
    });
    return () => {
      mounted = false;
      unsub();
    };
  }, []);

  // الاستماع المباشر لتحديثات الغرفة من Firestore
  useEffect(() => {
    if (!roomCode || !isFirebaseConfigured || !db) return;
    const roomRef = doc(db, 'rooms', roomCode);
    const unsub = onSnapshot(
      roomRef,
      (snap) => {
        if (!snap.exists()) {
          setErrorMsg('تم إغلاق الغرفة أو لم تعد موجودة.');
          setRoomCode('');
          setRoomData(null);
          setScreen('home');
          return;
        }
        const data = snap.data();

        // التحقق من عدم طرد اللاعب
        if (data.players && !data.players[playerId]) {
          setErrorMsg('تمت إزالتك من الغرفة من قِبل صاحب الغرفة.');
          setRoomCode('');
          setRoomData(null);
          setScreen('home');
          return;
        }

        // حساب فرق التوقيت مع الخادم لضمان تزامن المؤقت بدقة
        if (data.questionStartedAt && typeof data.questionStartedAt.toMillis === 'function') {
          const srvMs = data.questionStartedAt.toMillis();
          const diff = srvMs - Date.now();
          if (Math.abs(diff) < 3600000 && serverOffsetMs === 0) {
            setServerOffsetMs(diff);
          }
        }

        // تشغيل صوت الاحتفال عند انتهاء اللعبة
        if (prevRoundStateRef.current !== 'finished' && data.status === 'finished') {
          soundFX.playVictory();
        }
        if (
          prevRoundStateRef.current !== 'question' &&
          data.status === 'question'
        ) {
          setFeedback(null);
          setAnswerInput('');
          autoAdvanceLockRef.current = false;
        }
        prevRoundStateRef.current = data.status;

        setRoomData(data);
        setScreen('room');
      },
      (err) => {
        console.error('Firestore snapshot error:', err);
        setErrorMsg('تعذر الاتصال بقاعدة البيانات. تأكد من إعدادات Firestore.');
      }
    );

    return () => unsub();
  }, [roomCode, playerId]);

  const playersList = useMemo(() => {
    if (!roomData?.players) return [];
    return Object.values(roomData.players).sort((a, b) => (a.joinedAt || 0) - (b.joinedAt || 0));
  }, [roomData?.players]);

  const leaderboard = useMemo(() => {
    return [...playersList].sort((a, b) => {
      if ((b.score || 0) !== (a.score || 0)) return (b.score || 0) - (a.score || 0);
      return (b.correctCount || 0) - (a.correctCount || 0);
    });
  }, [playersList]);

  const isHost = roomData?.hostId === playerId;
  const activeTurnPlayerId = roomData?.turnOrder?.[roomData?.turnIndex % (roomData?.turnOrder?.length || 1)];
  const activeTurnPlayer = roomData?.players?.[activeTurnPlayerId];
  const isMyTurn = activeTurnPlayerId === playerId;
  const myFinished = Boolean(roomData?.finishedPlayers?.[playerId]);

  // مؤقت الـ 60 ثانية المتزامن من الخادم
  useEffect(() => {
    if (!roomData || roomData.status !== 'question') {
      setTimeLeft(60);
      return;
    }

    const updateTimer = () => {
      if (roomData.paused) {
        if (typeof roomData.pausedRemaining === 'number') {
          setTimeLeft(roomData.pausedRemaining);
        }
        return;
      }

      const startMs = roomData.questionStartedAt?.toMillis
        ? roomData.questionStartedAt.toMillis()
        : roomData.clientStartFallback || Date.now();

      const nowEstimated = Date.now() + serverOffsetMs;
      const elapsedSec = Math.floor((nowEstimated - startMs) / 1000);
      const remaining = Math.max(0, 60 - elapsedSec);
      setTimeLeft(remaining);

      // الانتقال التلقائي لملخص الجولة عند انتهاء المؤقت
      if (remaining === 0 && isHost && !autoAdvanceLockRef.current) {
        autoAdvanceLockRef.current = true;
        finishCurrentQuestionPhase();
      }
    };

    updateTimer();
    const interval = setInterval(updateTimer, 500);
    return () => clearInterval(interval);
  }, [roomData?.status, roomData?.paused, roomData?.questionStartedAt, roomData?.pausedRemaining, isHost, serverOffsetMs]);

  // الانتقال التلقائي إذا ضغط جميع اللاعبين زر "انتهيت"
  useEffect(() => {
    if (!roomData || roomData.status !== 'question' || !isHost) return;
    if (playersList.length === 0) return;

    const finishedMap = roomData.finishedPlayers || {};
    const allFinished = playersList.every((p) => Boolean(finishedMap[p.id]));

    if (allFinished && !autoAdvanceLockRef.current) {
      autoAdvanceLockRef.current = true;
      finishCurrentQuestionPhase();
    }
  }, [roomData?.finishedPlayers, roomData?.status, playersList, isHost]);

  const toggleMute = () => {
    const next = !muted;
    setMuted(next);
    soundFX.setMuted(next);
  };

  // إنشاء غرفة جديدة
  const handleCreateRoom = async () => {
    const cleanName = playerName.trim();
    if (!cleanName) {
      setErrorMsg('يرجى إدخال اسمك أولاً.');
      return;
    }
    if (enabledCategories.length < 3) {
      setErrorMsg('يرجى تفعيل 3 تصنيفات على الأقل.');
      return;
    }
    if (!isFirebaseConfigured || !db) {
      setErrorMsg('يرجى إضافة بيانات Firebase في ملف .env لتشغيل اللعب الجماعي المباشر.');
      return;
    }

    setLoading(true);
    setErrorMsg('');
    localStorage.setItem('saad_player_name', cleanName);

    try {
      const code = generateRoomCode();
      const roomRef = doc(db, 'rooms', code);
      const newRoom = {
        code,
        hostId: playerId,
        status: 'waiting', // waiting | category_select | question | round_summary | finished
        paused: false,
        pausedRemaining: 60,
        settings: {
          totalRounds: Number(totalRounds),
          maxPlayers: Number(maxPlayers),
          enabledCategories
        },
        currentRound: 1,
        turnIndex: 0,
        turnOrder: [playerId],
        usedQuestionIds: [],
        selectedCategory: null,
        currentQuestion: null,
        questionStartedAt: null,
        clientStartFallback: null,
        answersLog: [],
        roundPointsEarned: {},
        finishedPlayers: {},
        players: {
          [playerId]: {
            id: playerId,
            name: cleanName,
            score: 0,
            correctCount: 0,
            joinedAt: Date.now()
          }
        },
        createdAt: serverTimestamp()
      };

      await setDoc(roomRef, newRoom);
      setRoomCode(code);
    } catch (err) {
      console.error(err);
      setErrorMsg('حدث خطأ أثناء إنشاء الغرفة. تحقق من اتصال الإنترنت وإعدادات Firestore.');
    } finally {
      setLoading(false);
    }
  };

  // الانضمام إلى غرفة موجودة
  const handleJoinRoom = async () => {
    const cleanName = playerName.trim();
    const cleanCode = joinCodeInput.trim().toUpperCase();
    if (!cleanName) {
      setErrorMsg('يرجى إدخال اسمك أولاً.');
      return;
    }
    if (cleanCode.length < 4) {
      setErrorMsg('يرجى إدخال رمز الغرفة الصحيح.');
      return;
    }
    if (!isFirebaseConfigured || !db) {
      setErrorMsg('يرجى إضافة بيانات Firebase في ملف .env لتشغيل اللعب الجماعي المباشر.');
      return;
    }

    setLoading(true);
    setErrorMsg('');
    localStorage.setItem('saad_player_name', cleanName);

    try {
      const roomRef = doc(db, 'rooms', cleanCode);
      await runTransaction(db, async (tx) => {
        const snap = await tx.get(roomRef);
        if (!snap.exists()) {
          throw new Error('لم يتم العثور على غرفة بهذا الرمز.');
        }
        const data = snap.data();
        const currentPlayers = Object.values(data.players || {});
        if (!data.players?.[playerId] && currentPlayers.length >= (data.settings?.maxPlayers || 8)) {
          throw new Error('الغرفة مكتملة العدد حالياً.');
        }

        const updatedPlayers = {
          ...(data.players || {}),
          [playerId]: data.players?.[playerId]
            ? { ...data.players[playerId], name: cleanName }
            : {
                id: playerId,
                name: cleanName,
                score: 0,
                correctCount: 0,
                joinedAt: Date.now()
              }
        };

        const updatedTurnOrder = Array.from(
          new Set([...(data.turnOrder || []), playerId])
        );

        tx.update(roomRef, {
          players: updatedPlayers,
          turnOrder: updatedTurnOrder
        });
      });

      setRoomCode(cleanCode);
    } catch (err) {
      setErrorMsg(err.message || 'تعذر الانضمام إلى الغرفة.');
    } finally {
      setLoading(false);
    }
  };

  // إزالة لاعب من الغرفة (صاحب الغرفة)
  const handleKickPlayer = async (targetId) => {
    if (!isHost || targetId === playerId || !db) return;
    try {
      const roomRef = doc(db, 'rooms', roomCode);
      const updatedPlayers = { ...roomData.players };
      delete updatedPlayers[targetId];
      const updatedTurnOrder = (roomData.turnOrder || []).filter((id) => id !== targetId);
      await updateDoc(roomRef, {
        players: updatedPlayers,
        turnOrder: updatedTurnOrder
      });
    } catch (err) {
      console.error(err);
    }
  };

  // تحديث إعدادات الغرفة
  const handleUpdateSettings = async (newTotalRounds, newMaxPlayers, newCategories) => {
    if (!isHost || !db) return;
    if (newCategories.length < 3) {
      setErrorMsg('يجب إبقاء 3 تصنيفات مفعلة على الأقل.');
      return;
    }
    try {
      const roomRef = doc(db, 'rooms', roomCode);
      await updateDoc(roomRef, {
        settings: {
          totalRounds: Number(newTotalRounds),
          maxPlayers: Number(newMaxPlayers),
          enabledCategories: newCategories
        }
      });
      setShowSettingsModal(false);
      setErrorMsg('');
    } catch (err) {
      console.error(err);
    }
  };

  // بدء اللعبة (بشرط وجود لاعبين على الأقل)
  const handleStartGame = async () => {
    if (!isHost || !db) return;
    if (playersList.length < 2) {
      setErrorMsg('تحتاج إلى لاعبين على الأقل لبدء اللعبة');
      return;
    }
    setErrorMsg('');
    try {
      const roomRef = doc(db, 'rooms', roomCode);
      const orderedIds = playersList.map((p) => p.id);
      await updateDoc(roomRef, {
        status: 'category_select',
        currentRound: 1,
        turnIndex: 0,
        turnOrder: orderedIds,
        paused: false
      });
    } catch (err) {
      console.error(err);
    }
  };

  // اختيار التصنيف من صاحب الدور وبدء مرحلة الـ 60 ثانية
  const handleSelectCategory = async (categoryId) => {
    if (!db || (!isMyTurn && !isHost)) return;
    try {
      const q = getQuestionForCategory(categoryId, roomData.usedQuestionIds || []);
      const roomRef = doc(db, 'rooms', roomCode);
      await updateDoc(roomRef, {
        status: 'question',
        selectedCategory: categoryId,
        currentQuestion: q,
        usedQuestionIds: [...(roomData.usedQuestionIds || []), q.id],
        questionStartedAt: serverTimestamp(),
        clientStartFallback: Date.now(),
        paused: false,
        pausedRemaining: 60,
        answersLog: [],
        roundPointsEarned: {},
        finishedPlayers: {}
      });
    } catch (err) {
      console.error(err);
    }
  };

  // إرسال إجابة (سواء عبر الكتابة الحرة أو الضغط على أحد الخيارات المتزامنة)
  const handleSubmitAnswer = async (rawValue) => {
    const text = (rawValue ?? answerInput).trim();
    if (!text || !db || !roomData || roomData.status !== 'question') return;
    if (timeLeft <= 0 || roomData.paused || myFinished || submitting) return;

    setSubmitting(true);
    try {
      const question = roomData.currentQuestion;
      const result = matchAnswer(text, question);

      if (!result.isCorrect) {
        soundFX.playWrong();
        setFeedback({
          type: 'wrong',
          text: `«${text}» إجابة غير صحيحة، حاول مرة أخرى!`
        });
        if (!rawValue) setAnswerInput('');
        setSubmitting(false);
        return;
      }

      const canonical = result.canonicalAnswer;
      const normCanonical = normalizeArabic(canonical);
      const roomRef = doc(db, 'rooms', roomCode);

      let outcome = 'new_correct';
      let originalAuthorName = '';

      await runTransaction(db, async (tx) => {
        const snap = await tx.get(roomRef);
        if (!snap.exists()) return;
        const fresh = snap.data();

        if (fresh.status !== 'question' || fresh.paused || fresh.finishedPlayers?.[playerId]) {
          outcome = 'closed';
          return;
        }

        const logs = fresh.answersLog || [];
        // التحقق هل سبق لنفس اللاعب تقديم هذه الإجابة
        const alreadyByMe = logs.some(
          (item) => item.playerId === playerId && normalizeArabic(item.canonical) === normCanonical
        );
        if (alreadyByMe) {
          outcome = 'self_duplicate';
          return;
        }

        // التحقق هل سبق للاعب آخر تقديم نفس الإجابة الصحيحة
        const firstMatch = logs.find(
          (item) => normalizeArabic(item.canonical) === normCanonical
        );

        const updatedPlayers = { ...fresh.players };
        const updatedRoundEarned = { ...(fresh.roundPointsEarned || {}) };

        if (firstMatch) {
          // تكرار إجابة لاعب آخر: صاحب الإجابة الأصلية يحصل على +1 والمكرر 0
          outcome = 'other_duplicate';
          originalAuthorName = firstMatch.playerName;
          const origId = firstMatch.playerId;

          if (updatedPlayers[origId]) {
            updatedPlayers[origId] = {
              ...updatedPlayers[origId],
              score: (updatedPlayers[origId].score || 0) + 1
            };
            updatedRoundEarned[origId] = (updatedRoundEarned[origId] || 0) + 1;
          }

          logs.push({
            id: Date.now() + '_' + Math.random().toString(36).slice(2, 6),
            playerId,
            playerName: updatedPlayers[playerId]?.name || playerName,
            rawText: text,
            canonical,
            pointsAwarded: 0,
            isDuplicateOf: origId,
            timestamp: Date.now()
          });
        } else {
          // إجابة صحيحة جديدة كلياً: اللاعب يحصل على +2 نقطة
          outcome = 'new_correct';
          if (updatedPlayers[playerId]) {
            updatedPlayers[playerId] = {
              ...updatedPlayers[playerId],
              score: (updatedPlayers[playerId].score || 0) + 2,
              correctCount: (updatedPlayers[playerId].correctCount || 0) + 1
            };
            updatedRoundEarned[playerId] = (updatedRoundEarned[playerId] || 0) + 2;
          }

          logs.push({
            id: Date.now() + '_' + Math.random().toString(36).slice(2, 6),
            playerId,
            playerName: updatedPlayers[playerId]?.name || playerName,
            rawText: text,
            canonical,
            pointsAwarded: 2,
            isDuplicateOf: null,
            timestamp: Date.now()
          });
        }

        tx.update(roomRef, {
          players: updatedPlayers,
          answersLog: logs,
          roundPointsEarned: updatedRoundEarned
        });
      });

      if (outcome === 'new_correct') {
        soundFX.playCorrect();
        setFeedback({
          type: 'success',
          text: `إجابتك صحيحة (${canonical})، غيرها! (+2 نقطة)`
        });
      } else if (outcome === 'self_duplicate') {
        soundFX.playDuplicate();
        setFeedback({
          type: 'duplicate',
          text: `سبق أن أدخلت «${canonical}»، اكتب إجابة مختلفة!`
        });
      } else if (outcome === 'other_duplicate') {
        soundFX.playBonus();
        setFeedback({
          type: 'duplicate',
          text: `سبقك بها اللاعب «${originalAuthorName}» وحصل على نقطة إضافية (+1)! اكتب إجابة غيرها.`
        });
      }

      if (!rawValue) setAnswerInput('');
    } catch (err) {
      console.error(err);
    } finally {
      setSubmitting(false);
    }
  };

  // ضغط اللاعب على زر "انتهيت"
  const handlePlayerDone = async () => {
    if (!db || !roomData || roomData.status !== 'question' || myFinished) return;
    try {
      const roomRef = doc(db, 'rooms', roomCode);
      await updateDoc(roomRef, {
        [`finishedPlayers.${playerId}`]: true
      });
    } catch (err) {
      console.error(err);
    }
  };

  // إنهاء مرحلة السؤال والانتقال إلى ملخص نقاط الجولة
  const finishCurrentQuestionPhase = async () => {
    if (!db || !roomCode) return;
    try {
      const roomRef = doc(db, 'rooms', roomCode);
      await updateDoc(roomRef, {
        status: 'round_summary',
        paused: false
      });
    } catch (err) {
      console.error(err);
    }
  };

  // الانتقال إلى الجولة التالية أو إنهاء اللعبة
  const handleNextRound = async () => {
    if (!isHost || !db || !roomData) return;
    try {
      const roomRef = doc(db, 'rooms', roomCode);
      const nextRound = (roomData.currentRound || 1) + 1;
      const total = roomData.settings?.totalRounds || 5;

      if (nextRound > total) {
        await updateDoc(roomRef, {
          status: 'finished'
        });
      } else {
        await updateDoc(roomRef, {
          status: 'category_select',
          currentRound: nextRound,
          turnIndex: (roomData.turnIndex || 0) + 1,
          selectedCategory: null,
          currentQuestion: null,
          answersLog: [],
          roundPointsEarned: {},
          finishedPlayers: {},
          paused: false
        });
      }
    } catch (err) {
      console.error(err);
    }
  };

  // إيقاف / استئناف اللعبة (صاحب الغرفة)
  const handleTogglePause = async () => {
    if (!isHost || !db || !roomData || roomData.status !== 'question') return;
    try {
      const roomRef = doc(db, 'rooms', roomCode);
      if (!roomData.paused) {
        await updateDoc(roomRef, {
          paused: true,
          pausedRemaining: timeLeft
        });
      } else {
        const elapsedAlready = 60 - (roomData.pausedRemaining ?? timeLeft);
        const adjustedStart = Date.now() + serverOffsetMs - elapsedAlready * 1000;
        await updateDoc(roomRef, {
          paused: false,
          clientStartFallback: adjustedStart
        });
      }
    } catch (err) {
      console.error(err);
    }
  };

  // إعادة الجولة الحالية (صاحب الغرفة)
  const handleRestartRound = async () => {
    if (!isHost || !db || !roomData) return;
    try {
      const roomRef = doc(db, 'rooms', roomCode);
      await updateDoc(roomRef, {
        status: 'category_select',
        selectedCategory: null,
        currentQuestion: null,
        answersLog: [],
        roundPointsEarned: {},
        finishedPlayers: {},
        paused: false
      });
    } catch (err) {
      console.error(err);
    }
  };

  // إنهاء اللعبة فوراً (صاحب الغرفة)
  const handleEndGameNow = async () => {
    if (!isHost || !db) return;
    try {
      const roomRef = doc(db, 'rooms', roomCode);
      await updateDoc(roomRef, {
        status: 'finished'
      });
    } catch (err) {
      console.error(err);
    }
  };

  // إعادة اللعب من جديد بنفس الغرفة
  const handlePlayAgain = async () => {
    if (!isHost || !db || !roomData) return;
    try {
      const resetPlayers = {};
      Object.values(roomData.players || {}).forEach((p) => {
        resetPlayers[p.id] = { ...p, score: 0, correctCount: 0 };
      });
      const roomRef = doc(db, 'rooms', roomCode);
      await updateDoc(roomRef, {
        status: 'waiting',
        currentRound: 1,
        turnIndex: 0,
        selectedCategory: null,
        currentQuestion: null,
        answersLog: [],
        roundPointsEarned: {},
        finishedPlayers: {},
        paused: false,
        players: resetPlayers
      });
    } catch (err) {
      console.error(err);
    }
  };

  const copyRoomCode = () => {
    navigator.clipboard?.writeText(roomCode);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  // الشريط العلوي الدائم
  const TopHeader = () => (
    <header className="w-full max-w-5xl mx-auto flex items-center justify-between px-4 py-3 mb-4">
      <div className="flex items-center gap-3">
        <SaadLogo size="sm" />
        <div>
          <span className="font-black text-xl text-[#FDFBF7] block leading-none">صـاد</span>
          <span className="text-[11px] text-[#E6C384] font-bold tracking-widest">SAAD</span>
        </div>
      </div>

      <div className="flex items-center gap-2">
        {roomCode && (
          <button
            onClick={copyRoomCode}
            className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-[#3E2723] border border-[#C8963E]/50 text-[#F6E2B3] text-xs font-bold hover:bg-[#4E342E] transition"
            title="نسخ رمز الغرفة"
          >
            <span>غرفة: {roomCode}</span>
            {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
          </button>
        )}
        <button
          onClick={toggleMute}
          className="p-2.5 rounded-xl bg-[#3E2723] border border-[#C8963E]/40 text-[#F6E2B3] hover:bg-[#4E342E] transition"
          title={muted ? 'تشغيل الصوت' : 'كتم الصوت'}
        >
          {muted ? <VolumeX className="w-4 h-4 text-red-300" /> : <Volume2 className="w-4 h-4" />}
        </button>
      </div>
    </header>
  );

  return (
    <div dir="rtl" className="min-h-screen wood-bg text-[#3E2723] pb-12">
      <TopHeader />

      {/* تنبيه عدم ربط Firebase */}
      {!isFirebaseConfigured && (
        <div className="max-w-3xl mx-auto px-4 mb-4">
          <div className="bg-amber-50 border-2 border-amber-400 rounded-2xl p-4 text-amber-950 flex items-start gap-3 shadow-lg">
            <AlertCircle className="w-6 h-6 text-amber-600 shrink-0 mt-0.5" />
            <div className="text-sm space-y-1">
              <p className="font-extrabold">تنبيه إعداد قاعدة البيانات (Firebase):</p>
              <p>
                لكي تعمل الغرف واللعب الجماعي الفوري بين أجهزة أصدقائك على الإنترنت، تأكد من وضع مفاتيح مشروعك من Firebase داخل ملف <code className="bg-amber-200/70 px-1.5 py-0.5 rounded font-mono text-xs">.env</code> أو متغيرات البيئة في Vercel.
              </p>
            </div>
          </div>
        </div>
      )}

      {errorMsg && (
        <div className="max-w-xl mx-auto px-4 mb-4">
          <div className="bg-red-50 border border-red-300 text-red-800 px-4 py-3 rounded-2xl flex items-center justify-between text-sm font-bold shadow">
            <span>{errorMsg}</span>
            <button onClick={() => setErrorMsg('')} className="text-red-600 hover:text-red-900">✕</button>
          </div>
        </div>
      )}

      {/* 1. شاشة البداية والشعار */}
      {screen === 'home' && (
        <main className="max-w-xl mx-auto px-4 pt-4">
          <div className="bg-[#FDFBF7] arabesque-border rounded-3xl p-8 text-center space-y-6">
            <div className="animate-float">
              <SaadLogo size="lg" />
            </div>

            <div className="space-y-2">
              <h2 className="text-2xl font-black text-[#3E2723]">
                تحدّي المعرفة والسرعة الجماعي
              </h2>
              <p className="text-sm text-[#6D4C41] leading-relaxed">
                اجمع أصدقاءك في غرفة خاصة، أجب بإجابات صحيحة متعددة، واكسب نقاطاً إضافية كلما سبقتهم!
              </p>
            </div>

            <div className="text-right space-y-2">
              <label className="block text-sm font-extrabold text-[#4E342E]">
                اسمك في اللعبة
              </label>
              <input
                type="text"
                maxLength={20}
                value={playerName}
                onChange={(e) => setPlayerName(e.target.value)}
                placeholder="اكتب اسمك هنا (مثال: صفوان)"
                className="w-full px-4 py-3.5 rounded-2xl bg-white border-2 border-[#D7C2A3] focus:border-[#8B5A2B] focus:outline-none text-base font-bold text-[#3E2723]"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
              <button
                onClick={() => {
                  if (!playerName.trim()) {
                    setErrorMsg('اكتب اسمك أولاً قبل إنشاء الغرفة.');
                    return;
                  }
                  setErrorMsg('');
                  setScreen('create');
                }}
                className="flex items-center justify-center gap-2 py-4 px-5 rounded-2xl bg-gradient-to-l from-[#8B5A2B] to-[#5C3A1A] text-white font-black text-base shadow-lg hover:brightness-110 transition"
              >
                <Plus className="w-5 h-5" />
                <span>إنشاء غرفة جديدة</span>
              </button>

              <button
                onClick={() => {
                  if (!playerName.trim()) {
                    setErrorMsg('اكتب اسمك أولاً قبل الانضمام.');
                    return;
                  }
                  setErrorMsg('');
                  setScreen('join');
                }}
                className="flex items-center justify-center gap-2 py-4 px-5 rounded-2xl bg-[#F7EFE2] border-2 border-[#C8963E] text-[#4E342E] font-black text-base hover:bg-[#EAD8BE] transition"
              >
                <LogIn className="w-5 h-5" />
                <span>الانضمام إلى غرفة</span>
              </button>
            </div>

            <div className="pt-3 border-t border-[#EAD8BE] grid grid-cols-3 gap-2 text-xs text-[#6D4C41]">
              <div className="bg-[#F7EFE2]/70 p-2.5 rounded-xl">
                <span className="block font-black text-[#8B5A2B] text-sm">+2 نقطة</span>
                <span>إجابة صحيحة جديدة</span>
              </div>
              <div className="bg-[#F7EFE2]/70 p-2.5 rounded-xl">
                <span className="block font-black text-emerald-700 text-sm">+1 نقطة</span>
                <span>إذا كررها لاعب آخر</span>
              </div>
              <div className="bg-[#F7EFE2]/70 p-2.5 rounded-xl">
                <span className="block font-black text-[#3E2723] text-sm">35 تصنيفاً</span>
                <span>لعب فردي مباشر</span>
              </div>
            </div>
          </div>
        </main>
      )}

      {/* 2. شاشة إنشاء غرفة وإعداد التصنيفات والجولات */}
      {screen === 'create' && (
        <main className="max-w-2xl mx-auto px-4">
          <div className="bg-[#FDFBF7] arabesque-border rounded-3xl p-6 sm:p-8 space-y-6">
            <div className="flex items-center justify-between border-b border-[#EAD8BE] pb-4">
              <h2 className="text-xl font-black text-[#3E2723] flex items-center gap-2">
                <Settings className="w-5 h-5 text-[#8B5A2B]" />
                <span>إعدادات الغرفة الجديدة</span>
              </h2>
              <button
                onClick={() => setScreen('home')}
                className="flex items-center gap-1 text-sm font-bold text-[#8B5A2B] hover:underline"
              >
                <span>رجوع</span>
                <ArrowLeft className="w-4 h-4" />
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="bg-[#F7EFE2] p-4 rounded-2xl border border-[#D7C2A3]">
                <label className="block text-sm font-extrabold text-[#4E342E] mb-2">
                  عدد الجولات: <span className="text-[#8B5A2B] text-lg">{totalRounds}</span>
                </label>
                <input
                  type="range"
                  min="2"
                  max="15"
                  value={totalRounds}
                  onChange={(e) => setTotalRounds(Number(e.target.value))}
                  className="w-full accent-[#8B5A2B]"
                />
              </div>

              <div className="bg-[#F7EFE2] p-4 rounded-2xl border border-[#D7C2A3]">
                <label className="block text-sm font-extrabold text-[#4E342E] mb-2">
                  الحد الأقصى للاعبين: <span className="text-[#8B5A2B] text-lg">{maxPlayers}</span>
                </label>
                <input
                  type="range"
                  min="2"
                  max="16"
                  value={maxPlayers}
                  onChange={(e) => setMaxPlayers(Number(e.target.value))}
                  className="w-full accent-[#8B5A2B]"
                />
              </div>
            </div>

            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-sm font-extrabold text-[#4E342E]">
                  التصنيفات المفعلة ({enabledCategories.length} / {CATEGORIES.length})
                </span>
                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={() => setEnabledCategories(CATEGORIES.map((c) => c.id))}
                    className="text-xs font-bold px-2.5 py-1 rounded-lg bg-[#EAD8BE] text-[#3E2723]"
                  >
                    تحديد الكل
                  </button>
                  <button
                    type="button"
                    onClick={() => setEnabledCategories(CATEGORIES.slice(0, 6).map((c) => c.id))}
                    className="text-xs font-bold px-2.5 py-1 rounded-lg bg-white border border-[#D7C2A3] text-[#6D4C41]"
                  >
                    تقليص
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 max-h-64 overflow-y-auto p-1 custom-scrollbar">
                {CATEGORIES.map((cat) => {
                  const active = enabledCategories.includes(cat.id);
                  return (
                    <button
                      key={cat.id}
                      type="button"
                      onClick={() => {
                        setEnabledCategories((prev) =>
                          prev.includes(cat.id)
                            ? prev.filter((id) => id !== cat.id)
                            : [...prev, cat.id]
                        );
                      }}
                      className={`flex items-center gap-2 px-3 py-2 rounded-xl text-xs font-bold border transition text-right ${
                        active
                          ? 'bg-[#5C3A1A] text-white border-[#C8963E]'
                          : 'bg-white text-[#6D4C41] border-[#D7C2A3] opacity-70'
                      }`}
                    >
                      <span>{cat.icon}</span>
                      <span className="truncate">{cat.name}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            <button
              disabled={loading}
              onClick={handleCreateRoom}
              className="w-full py-4 rounded-2xl bg-gradient-to-l from-[#8B5A2B] to-[#3E2723] text-white font-black text-lg shadow-xl hover:brightness-110 transition disabled:opacity-50"
            >
              {loading ? 'جاري إنشاء الغرفة...' : 'إنشاء الغرفة والانتقال للانتظار'}
            </button>
          </div>
        </main>
      )}

      {/* 3. شاشة الانضمام إلى غرفة */}
      {screen === 'join' && (
        <main className="max-w-md mx-auto px-4 pt-6">
          <div className="bg-[#FDFBF7] arabesque-border rounded-3xl p-8 space-y-6">
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-black text-[#3E2723]">الانضمام إلى غرفة</h2>
              <button
                onClick={() => setScreen('home')}
                className="flex items-center gap-1 text-sm font-bold text-[#8B5A2B]"
              >
                <span>رجوع</span>
                <ArrowLeft className="w-4 h-4" />
              </button>
            </div>

            <div className="space-y-2">
              <label className="block text-sm font-extrabold text-[#4E342E]">
                رمز الغرفة (المكوّن من 5 أحرف)
              </label>
              <input
                type="text"
                maxLength={6}
                value={joinCodeInput}
                onChange={(e) => setJoinCodeInput(e.target.value.toUpperCase())}
                placeholder="مثال: K7P9M"
                dir="ltr"
                className="w-full px-4 py-4 rounded-2xl bg-white border-2 border-[#D7C2A3] focus:border-[#8B5A2B] focus:outline-none text-center text-2xl font-black tracking-[0.3em] text-[#3E2723] uppercase"
              />
            </div>

            <button
              disabled={loading}
              onClick={handleJoinRoom}
              className="w-full py-4 rounded-2xl bg-gradient-to-l from-[#8B5A2B] to-[#5C3A1A] text-white font-black text-lg shadow-lg hover:brightness-110 transition disabled:opacity-50"
            >
              {loading ? 'جاري الدخول...' : 'دخول الغرفة الآن'}
            </button>
          </div>
        </main>
      )}

      {/* 4 - 10. شاشات اللعب داخل الغرفة */}
      {screen === 'room' && roomData && (
        <main className="max-w-4xl mx-auto px-4 space-y-5">
          {/* شريط حالة الغرفة وأدوات التحكم لصاحب الغرفة */}
          <div className="bg-[#FDFBF7] arabesque-border rounded-2xl p-4 flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <span className="px-3 py-1 rounded-xl bg-[#5C3A1A] text-[#F6E2B3] text-xs font-black">
                الجولة {roomData.currentRound} / {roomData.settings?.totalRounds}
              </span>
              <span className="text-xs font-bold text-[#6D4C41] flex items-center gap-1">
                <Users className="w-4 h-4 text-[#8B5A2B]" />
                {playersList.length} لاعبين
              </span>
            </div>

            {isHost && roomData.status !== 'waiting' && roomData.status !== 'finished' && (
              <div className="flex flex-wrap items-center gap-2">
                {roomData.status === 'question' && (
                  <button
                    onClick={handleTogglePause}
                    className="flex items-center gap-1 px-3 py-1.5 rounded-xl bg-amber-100 text-amber-900 text-xs font-extrabold hover:bg-amber-200 transition"
                  >
                    {roomData.paused ? <Play className="w-3.5 h-3.5" /> : <Pause className="w-3.5 h-3.5" />}
                    <span>{roomData.paused ? 'استئناف' : 'إيقاف مؤقت'}</span>
                  </button>
                )}
                <button
                  onClick={handleRestartRound}
                  className="flex items-center gap-1 px-3 py-1.5 rounded-xl bg-[#F7EFE2] border border-[#D7C2A3] text-[#4E342E] text-xs font-extrabold hover:bg-[#EAD8BE] transition"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>إعادة الجولة</span>
                </button>
                <button
                  onClick={handleEndGameNow}
                  className="flex items-center gap-1 px-3 py-1.5 rounded-xl bg-red-100 text-red-800 text-xs font-extrabold hover:bg-red-200 transition"
                >
                  <StopCircle className="w-3.5 h-3.5" />
                  <span>إنهاء اللعبة</span>
                </button>
              </div>
            )}
          </div>

          {/* 4. شاشة انتظار اللاعبين */}
          {roomData.status === 'waiting' && (
            <div className="bg-[#FDFBF7] arabesque-border rounded-3xl p-6 sm:p-8 space-y-6">
              <div className="text-center space-y-2">
                <span className="text-xs font-extrabold text-[#8B5A2B] uppercase tracking-wider">
                  رمز الغرفة لمشاركته مع أصدقائك
                </span>
                <div className="flex items-center justify-center gap-3">
                  <div
                    dir="ltr"
                    className="px-6 py-3 rounded-2xl bg-[#3E2723] text-[#F6E2B3] text-3xl font-black tracking-[0.25em] border-2 border-[#C8963E]"
                  >
                    {roomCode}
                  </div>
                  <button
                    onClick={copyRoomCode}
                    className="p-3.5 rounded-2xl bg-[#F7EFE2] border-2 border-[#C8963E] text-[#3E2723] hover:bg-[#EAD8BE] transition"
                    title="نسخ الرمز"
                  >
                    {copied ? <Check className="w-6 h-6 text-emerald-700" /> : <Copy className="w-6 h-6" />}
                  </button>
                </div>
              </div>

              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <h3 className="font-black text-base text-[#3E2723]">
                    اللاعبون المتواجدون ({playersList.length} / {roomData.settings?.maxPlayers})
                  </h3>
                  {isHost && (
                    <button
                      onClick={() => {
                        setTotalRounds(roomData.settings?.totalRounds || 5);
                        setMaxPlayers(roomData.settings?.maxPlayers || 8);
                        setEnabledCategories(roomData.settings?.enabledCategories || CATEGORIES.map((c) => c.id));
                        setShowSettingsModal(true);
                      }}
                      className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#F7EFE2] border border-[#D7C2A3] text-xs font-extrabold text-[#5C3A1A] hover:bg-[#EAD8BE]"
                    >
                      <Settings className="w-3.5 h-3.5" />
                      <span>تعديل الإعدادات</span>
                    </button>
                  )}
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {playersList.map((p) => (
                    <div
                      key={p.id}
                      className="flex items-center justify-between px-4 py-3 rounded-2xl bg-white border border-[#D7C2A3]"
                    >
                      <div className="flex items-center gap-2.5">
                        <div className="w-9 h-9 rounded-full bg-[#5C3A1A] text-[#F6E2B3] font-black flex items-center justify-center text-sm">
                          {p.name.charAt(0)}
                        </div>
                        <div>
                          <span className="font-extrabold text-sm text-[#3E2723] block">
                            {p.name} {p.id === playerId && '(أنت)'}
                          </span>
                          {p.id === roomData.hostId && (
                            <span className="text-[11px] font-bold text-[#9A6B36] flex items-center gap-1">
                              <Crown className="w-3 h-3" /> صاحب الغرفة
                            </span>
                          )}
                        </div>
                      </div>

                      {isHost && p.id !== playerId && (
                        <button
                          onClick={() => handleKickPlayer(p.id)}
                          className="p-2 rounded-xl text-red-600 hover:bg-red-50 transition"
                          title="إزالة اللاعب"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      )}
                    </div>
                  ))}
                </div>
              </div>

              {/* قاعدة الحد الأدنى للاعبين (2 لاعبين على الأقل) */}
              {isHost ? (
                <div className="space-y-3 pt-2">
                  {playersList.length < 2 && (
                    <div className="p-3.5 rounded-2xl bg-amber-50 border border-amber-300 text-amber-900 text-center text-sm font-extrabold">
                      تحتاج إلى لاعبين على الأقل لبدء اللعبة
                    </div>
                  )}
                  <button
                    disabled={playersList.length < 2}
                    onClick={handleStartGame}
                    className={`w-full py-4 rounded-2xl font-black text-lg flex items-center justify-center gap-2 shadow-lg transition ${
                      playersList.length < 2
                        ? 'bg-gray-300 text-gray-500 cursor-not-allowed'
                        : 'bg-gradient-to-l from-[#8B5A2B] to-[#3E2723] text-white hover:brightness-110'
                    }`}
                  >
                    <Play className="w-5 h-5" />
                    <span>بدء اللعبة الآن</span>
                  </button>
                </div>
              ) : (
                <div className="p-4 rounded-2xl bg-[#F7EFE2] text-center text-sm font-bold text-[#5C3A1A]">
                  بانتظار صاحب الغرفة لبدء اللعبة...
                </div>
              )}
            </div>
          )}

          {/* نافذة تعديل الإعدادات داخل الغرفة */}
          {showSettingsModal && isHost && (
            <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4">
              <div className="bg-[#FDFBF7] arabesque-border rounded-3xl p-6 max-w-lg w-full space-y-5">
                <h3 className="text-lg font-black text-[#3E2723]">تعديل إعدادات الغرفة</h3>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="text-xs font-bold block mb-1">الجولات: {totalRounds}</label>
                    <input
                      type="range"
                      min="2"
                      max="15"
                      value={totalRounds}
                      onChange={(e) => setTotalRounds(Number(e.target.value))}
                      className="w-full accent-[#8B5A2B]"
                    />
                  </div>
                  <div>
                    <label className="text-xs font-bold block mb-1">اللاعبون: {maxPlayers}</label>
                    <input
                      type="range"
                      min="2"
                      max="16"
                      value={maxPlayers}
                      onChange={(e) => setMaxPlayers(Number(e.target.value))}
                      className="w-full accent-[#8B5A2B]"
                    />
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-2 max-h-56 overflow-y-auto custom-scrollbar">
                  {CATEGORIES.map((cat) => {
                    const active = enabledCategories.includes(cat.id);
                    return (
                      <button
                        key={cat.id}
                        type="button"
                        onClick={() =>
                          setEnabledCategories((prev) =>
                            prev.includes(cat.id)
                              ? prev.filter((id) => id !== cat.id)
                              : [...prev, cat.id]
                          )
                        }
                        className={`px-3 py-2 rounded-xl text-xs font-bold text-right border ${
                          active ? 'bg-[#5C3A1A] text-white' : 'bg-white text-[#6D4C41]'
                        }`}
                      >
                        {cat.icon} {cat.name}
                      </button>
                    );
                  })}
                </div>
                <div className="flex gap-2">
                  <button
                    onClick={() => handleUpdateSettings(totalRounds, maxPlayers, enabledCategories)}
                    className="flex-1 py-3 rounded-xl bg-[#5C3A1A] text-white font-black text-sm"
                  >
                    حفظ التعديلات
                  </button>
                  <button
                    onClick={() => setShowSettingsModal(false)}
                    className="px-4 py-3 rounded-xl bg-gray-200 text-gray-800 font-bold text-sm"
                  >
                    إلغاء
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* 6. شاشة اختيار التصنيف لصاحب الدور */}
          {roomData.status === 'category_select' && (
            <div className="bg-[#FDFBF7] arabesque-border rounded-3xl p-6 sm:p-8 space-y-6">
              <div className="text-center space-y-2">
                <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#F7EFE2] border border-[#C8963E] text-sm font-black text-[#5C3A1A]">
                  <Sparkles className="w-4 h-4 text-[#9A6B36]" />
                  <span>
                    الدور الآن عند: {activeTurnPlayer?.name || 'اللاعب'} {isMyTurn && '(دورك!)'}
                  </span>
                </div>
                <h2 className="text-2xl font-black text-[#3E2723]">
                  {isMyTurn
                    ? 'اختر التصنيف الذي ستتنافسون فيه في هذه الجولة'
                    : `بانتظار ${activeTurnPlayer?.name || 'صاحب الدور'} لاختيار التصنيف...`}
                </h2>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
                {CATEGORIES.filter((c) =>
                  (roomData.settings?.enabledCategories || []).includes(c.id)
                ).map((cat) => (
                  <button
                    key={cat.id}
                    disabled={!isMyTurn && !isHost}
                    onClick={() => handleSelectCategory(cat.id)}
                    className={`p-4 rounded-2xl border-2 text-center space-y-1.5 transition ${
                      isMyTurn || isHost
                        ? 'bg-white border-[#D7C2A3] hover:border-[#8B5A2B] hover:bg-[#F7EFE2] shadow-sm cursor-pointer'
                        : 'bg-white/60 border-[#EAD8BE] opacity-75 cursor-not-allowed'
                    }`}
                  >
                    <span className="text-2xl block">{cat.icon}</span>
                    <span className="text-xs font-black text-[#3E2723] block">{cat.name}</span>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* 7. شاشة السؤال والإجابات والمؤقت 60 ثانية */}
          {roomData.status === 'question' && roomData.currentQuestion && (
            <div className="space-y-5">
              {/* بطاقة المؤقت والسؤال */}
              <div className="bg-[#FDFBF7] arabesque-border rounded-3xl p-6 space-y-5">
                <div className="flex items-center justify-between gap-4">
                  <span className="px-3.5 py-1.5 rounded-xl bg-[#F7EFE2] border border-[#C8963E] text-xs font-black text-[#5C3A1A]">
                    التصنيف: {CATEGORIES.find((c) => c.id === roomData.selectedCategory)?.name}
                  </span>

                  {/* عداد 60 ثانية المتزامن */}
                  <div
                    className={`flex items-center gap-2 px-4 py-2 rounded-2xl font-black text-lg border-2 ${
                      roomData.paused
                        ? 'bg-amber-100 border-amber-400 text-amber-900'
                        : timeLeft <= 10
                        ? 'bg-red-100 border-red-500 text-red-700 animate-pulse'
                        : 'bg-[#3E2723] border-[#C8963E] text-[#F6E2B3]'
                    }`}
                  >
                    <Clock className="w-5 h-5" />
                    <span>{roomData.paused ? 'متوقف مؤقتاً' : `${timeLeft} ثانية`}</span>
                  </div>
                </div>

                {/* شريط التقدم الزمني */}
                <div className="w-full h-2.5 bg-[#EAD8BE] rounded-full overflow-hidden">
                  <div
                    className={`h-full transition-all duration-500 ${
                      timeLeft <= 10 ? 'bg-red-600' : 'bg-[#8B5A2B]'
                    }`}
                    style={{ width: `${(timeLeft / 60) * 100}%` }}
                  />
                </div>

                <div className="bg-[#3E2723] text-[#FDFBF7] p-6 rounded-2xl text-center shadow-inner border border-[#C8963E]/40">
                  <h2 className="text-xl sm:text-2xl font-black leading-relaxed">
                    {roomData.currentQuestion.prompt}
                  </h2>
                  <p className="text-xs text-[#E6C384] mt-2 font-bold">
                    أدخل أكبر عدد ممكن من الإجابات الصحيحة المختلفة قبل انتهاء الوقت!
                  </p>
                </div>

                {/* رسالة التغذية الراجعة: إجابتك صحيحة، غيرها! */}
                {feedback && (
                  <div
                    className={`p-3.5 rounded-2xl border-2 flex items-center gap-2.5 text-sm font-black ${
                      feedback.type === 'success'
                        ? 'bg-emerald-50 border-emerald-500 text-emerald-900'
                        : feedback.type === 'duplicate'
                        ? 'bg-amber-50 border-amber-500 text-amber-900'
                        : 'bg-red-50 border-red-400 text-red-800'
                    }`}
                  >
                    {feedback.type === 'success' ? (
                      <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
                    ) : feedback.type === 'duplicate' ? (
                      <AlertCircle className="w-5 h-5 text-amber-600 shrink-0" />
                    ) : (
                      <XCircle className="w-5 h-5 text-red-600 shrink-0" />
                    )}
                    <span>{feedback.text}</span>
                  </div>
                )}

                {/* مرحلة الاختيارات المتعددة المتزامنة */}
                {roomData.currentQuestion.choices && (
                  <div className="space-y-2">
                    <span className="text-xs font-extrabold text-[#6D4C41] block">
                      خيارات سريعة (اضغط لاختيار إجابتك):
                    </span>
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                      {roomData.currentQuestion.choices.map((choice, idx) => {
                        const myPicked = (roomData.answersLog || []).some(
                          (item) =>
                            item.playerId === playerId &&
                            (normalizeArabic(item.rawText) === normalizeArabic(choice) ||
                              normalizeArabic(item.canonical) === normalizeArabic(choice))
                        );
                        return (
                          <button
                            key={idx}
                            type="button"
                            disabled={myPicked || myFinished || timeLeft <= 0 || roomData.paused || submitting}
                            onClick={() => handleSubmitAnswer(choice)}
                            className={`py-3 px-3 rounded-xl font-extrabold text-sm border-2 transition ${
                              myPicked
                                ? 'bg-emerald-100 border-emerald-500 text-emerald-900 cursor-default'
                                : 'bg-white border-[#D7C2A3] text-[#3E2723] hover:border-[#8B5A2B] hover:bg-[#F7EFE2] disabled:opacity-50'
                            }`}
                          >
                            {choice} {myPicked && '✓'}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                )}

                {/* حقل كتابة إجابات إضافية حرة */}
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    handleSubmitAnswer();
                  }}
                  className="flex flex-col sm:flex-row gap-2.5 pt-2"
                >
                  <input
                    type="text"
                    disabled={myFinished || timeLeft <= 0 || roomData.paused}
                    value={answerInput}
                    onChange={(e) => setAnswerInput(e.target.value)}
                    placeholder={
                      myFinished
                        ? 'لقد ضغطت زر انتهيت — بانتظار بقية اللاعبين...'
                        : 'اكتب إجابة صحيحة هنا ثم اضغط إرسال...'
                    }
                    className="flex-1 px-4 py-3.5 rounded-2xl bg-white border-2 border-[#D7C2A3] focus:border-[#8B5A2B] focus:outline-none font-bold text-[#3E2723] disabled:bg-gray-100"
                  />
                  <button
                    type="submit"
                    disabled={!answerInput.trim() || myFinished || timeLeft <= 0 || roomData.paused || submitting}
                    className="px-6 py-3.5 rounded-2xl bg-[#5C3A1A] text-white font-black flex items-center justify-center gap-2 hover:bg-[#3E2723] transition disabled:opacity-50"
                  >
                    <Send className="w-4 h-4" />
                    <span>إرسال</span>
                  </button>
                </form>

                {/* زر "انتهيت" للانتقال السريع عند انتهاء الجميع */}
                <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-[#EAD8BE]">
                  <div className="text-xs font-bold text-[#6D4C41]">
                    المنتهون: {Object.keys(roomData.finishedPlayers || {}).length} / {playersList.length}
                  </div>
                  <button
                    type="button"
                    disabled={myFinished || timeLeft <= 0}
                    onClick={handlePlayerDone}
                    className={`px-6 py-2.5 rounded-xl font-black text-sm transition ${
                      myFinished
                        ? 'bg-emerald-600 text-white cursor-default'
                        : 'bg-[#F7EFE2] border-2 border-[#8B5A2B] text-[#3E2723] hover:bg-[#EAD8BE]'
                    }`}
                  >
                    {myFinished ? '✓ انتهيت (بانتظار البقية)' : 'انتهيت من الإجابة'}
                  </button>
                </div>
              </div>

              {/* سجل الإجابات المباشر للجميع */}
              <div className="bg-[#FDFBF7] arabesque-border rounded-3xl p-5 space-y-3">
                <h3 className="font-black text-sm text-[#3E2723]">
                  الإجابات المباشرة في هذه الجولة ({(roomData.answersLog || []).length})
                </h3>
                {(roomData.answersLog || []).length === 0 ? (
                  <p className="text-xs text-[#6D4C41] text-center py-4">
                    لم تُسجل أي إجابة صحيحة بعد.. كن أول من يجيب!
                  </p>
                ) : (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 max-h-56 overflow-y-auto custom-scrollbar">
                    {[...(roomData.answersLog || [])].reverse().map((item) => (
                      <div
                        key={item.id}
                        className={`px-3.5 py-2.5 rounded-xl border text-xs flex items-center justify-between ${
                          item.pointsAwarded > 0
                            ? 'bg-emerald-50/80 border-emerald-300'
                            : 'bg-amber-50/80 border-amber-300'
                        }`}
                      >
                        <div>
                          <span className="font-black text-[#3E2723]">{item.playerName}: </span>
                          <span className="font-bold text-[#5C3A1A]">{item.canonical}</span>
                        </div>
                        <span
                          className={`font-black px-2 py-0.5 rounded-lg ${
                            item.pointsAwarded > 0
                              ? 'bg-emerald-600 text-white'
                              : 'bg-amber-500 text-white'
                          }`}
                        >
                          {item.pointsAwarded > 0 ? '+2' : 'مكررة (+1 لصاحبها)'}
                        </span>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          )}

          {/* 8. شاشة ملخص نقاط الجولة قبل الانتقال للجولة التالية */}
          {roomData.status === 'round_summary' && (
            <div className="bg-[#FDFBF7] arabesque-border rounded-3xl p-6 sm:p-8 space-y-6">
              <div className="text-center space-y-1">
                <span className="text-xs font-extrabold text-[#8B5A2B]">
                  انتهت الجولة {roomData.currentRound} من {roomData.settings?.totalRounds}
                </span>
                <h2 className="text-2xl font-black text-[#3E2723]">ملخص النقاط والترتيب الحالي</h2>
              </div>

              <div className="space-y-2.5">
                {leaderboard.map((p, idx) => {
                  const roundGain = roomData.roundPointsEarned?.[p.id] || 0;
                  return (
                    <div
                      key={p.id}
                      className="flex items-center justify-between px-4 py-3.5 rounded-2xl bg-white border border-[#D7C2A3]"
                    >
                      <div className="flex items-center gap-3">
                        <span className="w-8 h-8 rounded-xl bg-[#5C3A1A] text-[#F6E2B3] font-black flex items-center justify-center text-sm">
                          #{idx + 1}
                        </span>
                        <div>
                          <span className="font-black text-sm text-[#3E2723] block">{p.name}</span>
                          <span className="text-[11px] text-[#6D4C41]">
                            إجابات صحيحة: {p.correctCount || 0}
                          </span>
                        </div>
                      </div>

                      <div className="flex items-center gap-3">
                        {roundGain > 0 && (
                          <span className="px-2.5 py-1 rounded-lg bg-emerald-100 text-emerald-800 text-xs font-black">
                            +{roundGain} في الجولة
                          </span>
                        )}
                        <span className="text-lg font-black text-[#3E2723]">
                          {p.score || 0} <span className="text-xs font-bold">نقطة</span>
                        </span>
                      </div>
                    </div>
                  );
                })}
              </div>

              {isHost ? (
                <button
                  onClick={handleNextRound}
                  className="w-full py-4 rounded-2xl bg-gradient-to-l from-[#8B5A2B] to-[#3E2723] text-white font-black text-lg flex items-center justify-center gap-2 shadow-lg hover:brightness-110 transition"
                >
                  <SkipForward className="w-5 h-5" />
                  <span>
                    {(roomData.currentRound || 1) >= (roomData.settings?.totalRounds || 5)
                      ? 'عرض النتيجة النهائية وإعلان الفائز'
                      : 'الانتقال إلى الجولة التالية'}
                  </span>
                </button>
              ) : (
                <div className="p-4 rounded-2xl bg-[#F7EFE2] text-center text-sm font-bold text-[#5C3A1A]">
                  بانتظار صاحب الغرفة للانتقال إلى المرحلة التالية...
                </div>
              )}
            </div>
          )}

          {/* 9 & 10. شاشة المتصدرين ونهاية اللعبة */}
          {roomData.status === 'finished' && (
            <div className="bg-[#FDFBF7] arabesque-border rounded-3xl p-6 sm:p-8 space-y-6 text-center">
              <div className="space-y-2">
                <Trophy className="w-16 h-16 text-[#C8963E] mx-auto animate-bounce" />
                <h2 className="text-3xl font-black text-[#3E2723]">نهاية اللعبة!</h2>
                {leaderboard[0] && (
                  <p className="text-base font-extrabold text-[#8B5A2B]">
                    البطل المتصدر: <span className="text-[#3E2723] underline">{leaderboard[0].name}</span> برصيد {leaderboard[0].score || 0} نقطة
                  </p>
                )}
              </div>

              {/* منصة التتويج لأول 3 مراكز */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2">
                {leaderboard.slice(0, 3).map((p, index) => {
                  const medals = ['🥇 المركز الأول', '🥈 المركز الثاني', '🥉 المركز الثالث'];
                  const styles = [
                    'bg-gradient-to-b from-amber-100 to-amber-50 border-amber-400 scale-105 shadow-md',
                    'bg-slate-50 border-slate-300',
                    'bg-orange-50/70 border-orange-300'
                  ];
                  return (
                    <div
                      key={p.id}
                      className={`p-4 rounded-2xl border-2 space-y-1 ${styles[index]}`}
                    >
                      <span className="text-xs font-black block">{medals[index]}</span>
                      <span className="text-lg font-black text-[#3E2723] block">{p.name}</span>
                      <span className="text-sm font-extrabold text-[#8B5A2B] block">
                        {p.score || 0} نقطة
                      </span>
                    </div>
                  );
                })}
              </div>

              {/* جدول ترتيب جميع اللاعبين */}
              <div className="space-y-2 text-right pt-2">
                <h3 className="font-black text-sm text-[#4E342E]">الترتيب العام لجميع اللاعبين:</h3>
                {leaderboard.map((p, idx) => (
                  <div
                    key={p.id}
                    className="flex items-center justify-between px-4 py-3 rounded-xl bg-white border border-[#D7C2A3]"
                  >
                    <div className="flex items-center gap-2.5">
                      <span className="font-black text-sm text-[#8B5A2B]">#{idx + 1}</span>
                      <span className="font-extrabold text-sm text-[#3E2723]">{p.name}</span>
                    </div>
                    <div className="flex items-center gap-4 text-xs font-bold">
                      <span className="text-[#6D4C41]">إجابات صحيحة: {p.correctCount || 0}</span>
                      <span className="text-sm font-black text-[#3E2723]">{p.score || 0} نقطة</span>
                    </div>
                  </div>
                ))}
              </div>

              <div className="flex flex-col sm:flex-row gap-3 pt-4">
                {isHost && (
                  <button
                    onClick={handlePlayAgain}
                    className="flex-1 py-4 rounded-2xl bg-gradient-to-l from-[#8B5A2B] to-[#3E2723] text-white font-black text-base shadow-lg hover:brightness-110 transition"
                  >
                    لعب جولة جديدة بنفس الغرفة
                  </button>
                )}
                <button
                  onClick={() => {
                    setRoomCode('');
                    setRoomData(null);
                    setScreen('home');
                  }}
                  className="py-4 px-6 rounded-2xl bg-[#F7EFE2] border-2 border-[#C8963E] text-[#3E2723] font-black text-base hover:bg-[#EAD8BE] transition"
                >
                  العودة للقائمة الرئيسية
                </button>
              </div>
            </div>
          )}
        </main>
      )}
    </div>
  );
}

export default function App() {
  return (
    <ErrorBoundary>
      <SaadGameContent />
    </ErrorBoundary>
  );
}
