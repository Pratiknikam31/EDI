// src/pages/ProfilePage.jsx
import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { useLanguage } from '../context/LanguageContext';
import { Header } from '../components/layout/Header';
import navLinks from '../data/navLinks';
import { PrimaryButton, SecondaryButton } from '../components/common/Button';
import DNAHelixBackground from '../components/features/DNAHelixBackground';
import api from '../utils/api';

// Chart.js imports
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  Title,
  Tooltip,
  Legend,
  Filler,
} from 'chart.js';
import { Line, Bar } from 'react-chartjs-2';

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  Title,
  Tooltip,
  Legend,
  Filler
);

const ProfilePage = () => {
  const { user, updateProfile } = useAuth();
  const { t } = useLanguage();

  const [activeTab, setActiveTab] = useState('overview'); // 'overview' | 'progress' | 'activity' | 'insights'
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState({
    weight: user?.weight || '',
    height: user?.height || '',
    age: user?.age || '',
    gender: user?.gender || '',
    bodyType: user?.bodyType || '',
    diet: user?.diet || '',
    activityLevel: user?.activityLevel || '',
    healthGoals: user?.healthGoals || '',
  });

  // Tracking stats and logs from backend
  const [stats, setStats] = useState(null);
  const [logs, setLogs] = useState([]);
  const [loadingData, setLoadingData] = useState(false);
  const [showLogModal, setShowLogModal] = useState(false);
  const [logForm, setLogForm] = useState({
    waterIntake: '',
    sleepHours: '',
    activityMinutes: '',
    weight: user?.weight || '',
    notes: '',
  });
  const [logSaving, setLogSaving] = useState(false);

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    setLoadingData(true);
    try {
      const [statsRes, logsRes] = await Promise.all([
        api.get('/wellness/stats').catch(() => ({ data: { data: null } })),
        api.get('/wellness/tracking?limit=14').catch(() => ({ data: { data: [] } })),
      ]);
      if (statsRes.data?.data) {
        setStats(statsRes.data.data);
      }
      if (logsRes.data?.data) {
        setLogs(logsRes.data.data);
      }
    } catch (err) {
      console.warn('Dashboard data fetch error:', err);
    } finally {
      setLoadingData(false);
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const result = await updateProfile(formData);
    if (result.success) {
      setIsEditing(false);
      fetchDashboardData();
    } else {
      alert(result.error);
    }
  };

  const handleSaveLog = async (e) => {
    e.preventDefault();
    setLogSaving(true);
    try {
      await api.post('/wellness/tracking', logForm);
      setShowLogModal(false);
      setLogForm({
        waterIntake: '',
        sleepHours: '',
        activityMinutes: '',
        weight: logForm.weight || user?.weight || '',
        notes: '',
      });
      fetchDashboardData();
    } catch (err) {
      console.error('Failed to save tracking log:', err);
      alert('Unable to save log right now. Please try again.');
    } finally {
      setLogSaving(false);
    }
  };

  // Prepare chart datasets from actual logs
  const dates = logs.map(l => l.date ? l.date.slice(5) : ''); // MM-DD
  const weightData = logs.filter(l => l.weight > 0);
  const hasWeightTrend = weightData.length >= 2;
  const hasActivityData = logs.some(l => l.activityMinutes > 0);
  const hasSleepData = logs.some(l => l.sleepHours > 0);
  const hasWaterData = logs.some(l => l.waterIntake > 0);

  const weightChartConfig = {
    labels: logs.map(l => l.date ? l.date.slice(5) : ''),
    datasets: [
      {
        label: 'Weight (kg)',
        data: logs.map(l => l.weight || null),
        borderColor: '#0d9488',
        backgroundColor: 'rgba(13, 148, 136, 0.1)',
        fill: true,
        tension: 0.3,
        spanGaps: true,
      },
    ],
  };

  const activityChartConfig = {
    labels: dates,
    datasets: [
      {
        label: 'Activity (Minutes)',
        data: logs.map(l => l.activityMinutes || 0),
        backgroundColor: '#10b981',
        borderRadius: 8,
      },
    ],
  };

  const sleepChartConfig = {
    labels: dates,
    datasets: [
      {
        label: 'Sleep (Hours)',
        data: logs.map(l => l.sleepHours || 0),
        borderColor: '#6366f1',
        backgroundColor: 'rgba(99, 102, 241, 0.1)',
        fill: true,
        tension: 0.3,
      },
    ],
  };

  const waterChartConfig = {
    labels: dates,
    datasets: [
      {
        label: 'Water Intake (Liters)',
        data: logs.map(l => l.waterIntake || 0),
        backgroundColor: '#06b6d4',
        borderRadius: 8,
      },
    ],
  };

  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { display: false },
    },
    scales: {
      y: {
        beginAtZero: false,
        grid: { color: 'rgba(226, 232, 240, 0.6)' },
        ticks: { font: { size: 10 } },
      },
      x: {
        grid: { display: false },
        ticks: { font: { size: 10 } },
      },
    },
  };

  const currentWeight = stats?.weight || user?.weight;
  const currentBMI = stats?.bmi;
  const bmiCategory = stats?.bmiCategory || 'Not tracked yet';
  const assessmentScore = user?.latestHealthRiskAssessment?.overallScore;

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary-50 via-white to-health-50 text-slate-800">
      <Header logoSrc="/AyuCare_Logo.png" navItems={navLinks} logoHeight="h-12" />
      
      <div className="relative overflow-hidden py-10">
        <DNAHelixBackground />
        
        <div className="relative z-10 container mx-auto px-4 max-w-5xl">
          {/* Profile Card Header */}
          <div className="bg-white rounded-3xl shadow-xl overflow-hidden border border-slate-200/80 mb-8">
            <div className="bg-gradient-to-r from-teal-700 via-teal-600 to-emerald-600 px-8 py-8 text-white relative">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6">
                <div className="flex items-center space-x-5">
                  <div className="w-20 h-20 rounded-2xl bg-white text-teal-700 flex items-center justify-center text-3xl font-extrabold shadow-lg border-2 border-white/40">
                    {user?.username?.charAt(0).toUpperCase() || 'U'}
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <h1 className="text-2xl sm:text-3xl font-bold font-rajdhani">{user?.username || 'User Profile'}</h1>
                      {user?.bodyType && (
                        <span className="px-2.5 py-0.5 rounded-full bg-white/20 text-teal-50 text-xs font-bold backdrop-blur-xs">
                          {user.bodyType}
                        </span>
                      )}
                    </div>
                    <p className="text-white/80 text-xs sm:text-sm mt-1 flex items-center">
                      <svg className="w-3.5 h-3.5 mr-1.5 opacity-80" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"></path></svg>
                      {user?.email || 'user@example.com'}
                    </p>
                  </div>
                </div>
                
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => setShowLogModal(true)}
                    className="bg-white text-teal-800 hover:bg-teal-50 transition-colors font-bold px-4 py-2.5 rounded-xl text-xs flex items-center shadow-sm"
                  >
                    <span>+ Log Today's Wellness</span>
                  </button>

                  {!isEditing && activeTab === 'overview' && (
                    <button
                      onClick={() => setIsEditing(true)}
                      className="bg-white/20 hover:bg-white/30 transition-colors backdrop-blur-sm px-4 py-2.5 rounded-xl text-xs font-medium flex items-center text-white border border-white/30"
                    >
                      <svg className="w-3.5 h-3.5 mr-1.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z"></path></svg>
                      {t('profile.editProfile')}
                    </button>
                  )}
                </div>
              </div>

              {/* Sub-Navigation Tabs */}
              <div className="flex items-center gap-2 mt-8 pt-4 border-t border-white/20 overflow-x-auto text-xs font-bold">
                <button
                  onClick={() => { setActiveTab('overview'); setIsEditing(false); }}
                  className={`px-4 py-2 rounded-xl transition-all ${
                    activeTab === 'overview'
                      ? 'bg-white text-teal-900 shadow-sm'
                      : 'text-white/80 hover:bg-white/10'
                  }`}
                >
                  Overview
                </button>
                <button
                  onClick={() => setActiveTab('progress')}
                  className={`px-4 py-2 rounded-xl transition-all ${
                    activeTab === 'progress'
                      ? 'bg-white text-teal-900 shadow-sm'
                      : 'text-white/80 hover:bg-white/10'
                  }`}
                >
                  Progress & Charts
                </button>
                <button
                  onClick={() => setActiveTab('activity')}
                  className={`px-4 py-2 rounded-xl transition-all ${
                    activeTab === 'activity'
                      ? 'bg-white text-teal-900 shadow-sm'
                      : 'text-white/80 hover:bg-white/10'
                  }`}
                >
                  Recent Activity
                </button>
                <button
                  onClick={() => setActiveTab('insights')}
                  className={`px-4 py-2 rounded-xl transition-all ${
                    activeTab === 'insights'
                      ? 'bg-white text-teal-900 shadow-sm'
                      : 'text-white/80 hover:bg-white/10'
                  }`}
                >
                  Wellness Summary
                </button>
              </div>
            </div>

            {/* Tab 1: Profile Overview & Edit Form */}
            {activeTab === 'overview' && (
              <div className="p-8">
                <h2 className="text-2xl font-bold text-gray-800 mb-6 font-rajdhani border-b pb-2">
                  {t('profile.healthWellnessProfile')}
                </h2>

                {isEditing ? (
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <label className="text-sm font-medium text-gray-700">{t('profile.age')}</label>
                        <input type="number" name="age" value={formData.age} onChange={handleChange} className="w-full p-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500 outline-none transition-all" placeholder={t('profile.years')} />
                      </div>
                      <div className="space-y-2">
                        <label className="text-sm font-medium text-gray-700">{t('profile.gender')}</label>
                        <select name="gender" value={formData.gender} onChange={handleChange} className="w-full p-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500 outline-none transition-all">
                          <option value="">{t('profile.select')}</option>
                          <option value="Male">{t('profile.male')}</option>
                          <option value="Female">{t('profile.female')}</option>
                          <option value="Other">{t('profile.other')}</option>
                        </select>
                      </div>
                      <div className="space-y-2">
                        <label className="text-sm font-medium text-gray-700">{t('profile.weight')}</label>
                        <input type="number" name="weight" value={formData.weight} onChange={handleChange} className="w-full p-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500 outline-none transition-all" placeholder="e.g. 70" />
                      </div>
                      <div className="space-y-2">
                        <label className="text-sm font-medium text-gray-700">{t('profile.height')}</label>
                        <input type="number" name="height" value={formData.height} onChange={handleChange} className="w-full p-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500 outline-none transition-all" placeholder="e.g. 175" />
                      </div>

                      <div className="space-y-2">
                        <label className="text-sm font-medium text-gray-700">{t('profile.ayurvedicBodyType')}</label>
                        <select name="bodyType" value={formData.bodyType} onChange={handleChange} className="w-full p-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500 outline-none transition-all">
                          <option value="">{t('profile.notSure')}</option>
                          <option value="Vata">{t('profile.vata')}</option>
                          <option value="Pitta">{t('profile.pitta')}</option>
                          <option value="Kapha">{t('profile.kapha')}</option>
                          <option value="Vata-Pitta">Vata-Pitta</option>
                          <option value="Pitta-Kapha">Pitta-Kapha</option>
                          <option value="Tri-Dosha">Tri-Dosha</option>
                        </select>
                      </div>
                      <div className="space-y-2">
                        <label className="text-sm font-medium text-gray-700">{t('profile.dietaryPreferences')}</label>
                        <select name="diet" value={formData.diet} onChange={handleChange} className="w-full p-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500 outline-none transition-all">
                          <option value="">{t('profile.select')}</option>
                          <option value="Vegetarian">{t('profile.vegetarian')}</option>
                          <option value="Vegan">{t('profile.vegan')}</option>
                          <option value="Non-Vegetarian">{t('profile.nonVegetarian')}</option>
                          <option value="Pescatarian">{t('profile.pescatarian')}</option>
                        </select>
                      </div>
                      <div className="space-y-2 md:col-span-2">
                        <label className="text-sm font-medium text-gray-700">{t('profile.activityLevel')}</label>
                        <select name="activityLevel" value={formData.activityLevel} onChange={handleChange} className="w-full p-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500 outline-none transition-all">
                          <option value="">{t('profile.select')}</option>
                          <option value="Sedentary">{t('profile.sedentary')}</option>
                          <option value="Lightly Active">{t('profile.lightlyActive')}</option>
                          <option value="Moderately Active">{t('profile.moderatelyActive')}</option>
                          <option value="Very Active">{t('profile.veryActive')}</option>
                        </select>
                      </div>
                      <div className="space-y-2 md:col-span-2">
                        <label className="text-sm font-medium text-gray-700">{t('profile.primaryHealthGoals')}</label>
                        <textarea name="healthGoals" value={formData.healthGoals} onChange={handleChange} rows="3" className="w-full p-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500 outline-none transition-all resize-none" placeholder={t('profile.healthGoalsPlaceholder')}></textarea>
                      </div>
                    </div>

                    <div className="flex justify-end space-x-4 pt-4 border-t">
                      <SecondaryButton type="button" onClick={() => setIsEditing(false)}>{t('common.cancel')}</SecondaryButton>
                      <PrimaryButton type="submit">{t('profile.saveChanges')}</PrimaryButton>
                    </div>
                  </form>
                ) : (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-y-8 gap-x-12">
                    <div className="flex items-start">
                      <div className="w-12 h-12 bg-blue-50 text-blue-500 rounded-xl flex items-center justify-center mr-4">
                        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"></path></svg>
                      </div>
                      <div>
                        <p className="text-sm text-gray-500 font-medium">{t('profile.demographics')}</p>
                        <p className="text-gray-800 font-semibold mt-1">
                          {user?.age ? `${user.age} ${t('profile.years')}` : t('profile.notSpecified')} • {user?.gender || t('profile.notSpecified')}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-start">
                      <div className="w-12 h-12 bg-green-50 text-green-500 rounded-xl flex items-center justify-center mr-4">
                        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 6l3 1m0 0l-3 9a5.002 5.002 0 006.001 0M6 7l3 9M6 7l6-2m6 2l3-1m-3 1l-3 9a5.002 5.002 0 006.001 0M18 7l3 9m-3-9l-6-2m0-2v2m0 16V5m0 16H9m3 0h3"></path></svg>
                      </div>
                      <div>
                        <p className="text-sm text-gray-500 font-medium">{t('profile.physicalMetrics')}</p>
                        <p className="text-gray-800 font-semibold mt-1">
                          {user?.weight ? `${user.weight} kg` : '-'} / {user?.height ? `${user.height} cm` : '-'}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-start">
                      <div className="w-12 h-12 bg-purple-50 text-purple-500 rounded-xl flex items-center justify-center mr-4">
                        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14.828 14.828a4 4 0 01-5.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
                      </div>
                      <div>
                        <p className="text-sm text-gray-500 font-medium">{t('profile.ayurvedicDosha')}</p>
                        <p className="text-gray-800 font-semibold mt-1">
                          {user?.bodyType || t('profile.notDeterminedYet')}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-start">
                      <div className="w-12 h-12 bg-orange-50 text-orange-500 rounded-xl flex items-center justify-center mr-4">
                        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 15.546c-.523 0-1.046.151-1.5.454a2.704 2.704 0 01-3 0 2.704 2.704 0 00-3 0 2.704 2.704 0 01-3 0 2.704 2.704 0 00-3 0 2.704 2.704 0 01-3 0 2.701 2.701 0 00-1.5-.454M9 6v2m3-2v2m3-2v2M9 3h.01M12 3h.01M15 3h.01M21 21v-7a2 2 0 00-2-2H5a2 2 0 00-2 2v7h18zm-3-9v-2a2 2 0 00-2-2H8a2 2 0 00-2 2v2h12z"></path></svg>
                      </div>
                      <div>
                        <p className="text-sm text-gray-500 font-medium">{t('profile.dietaryActivity')}</p>
                        <p className="text-gray-800 font-semibold mt-1">
                          {user?.diet || t('profile.anyDiet')} diet • {user?.activityLevel || t('profile.unknownActivity')} activity
                        </p>
                      </div>
                    </div>

                    <div className="md:col-span-2 bg-health-50 rounded-xl p-5 border border-health-100">
                      <p className="text-sm text-health-700 font-medium mb-2">{t('profile.primaryHealthGoals')}</p>
                      <p className="text-gray-800">
                        {user?.healthGoals || t('profile.noHealthGoals')}
                      </p>
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* Tab 2: Progress & Visual Charts */}
            {activeTab === 'progress' && (
              <div className="p-8 space-y-8">
                {/* Statistic Cards B */}
                <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
                  <div className="p-4 rounded-2xl bg-teal-50 border border-teal-100 text-center">
                    <p className="text-[10px] font-bold text-teal-700 uppercase">Weight</p>
                    <p className="text-lg font-extrabold text-teal-950 mt-1">
                      {currentWeight ? `${currentWeight} kg` : 'Not tracked'}
                    </p>
                  </div>
                  <div className="p-4 rounded-2xl bg-blue-50 border border-blue-100 text-center">
                    <p className="text-[10px] font-bold text-blue-700 uppercase">BMI</p>
                    <p className="text-lg font-extrabold text-blue-950 mt-1">
                      {currentBMI || 'Not tracked'}
                    </p>
                    <p className="text-[9px] text-blue-600 truncate">{bmiCategory}</p>
                  </div>
                  <div className="p-4 rounded-2xl bg-cyan-50 border border-cyan-100 text-center">
                    <p className="text-[10px] font-bold text-cyan-700 uppercase">Avg Water</p>
                    <p className="text-lg font-extrabold text-cyan-950 mt-1">
                      {stats?.avgWater ? `${stats.avgWater} L` : 'Not tracked'}
                    </p>
                  </div>
                  <div className="p-4 rounded-2xl bg-indigo-50 border border-indigo-100 text-center">
                    <p className="text-[10px] font-bold text-indigo-700 uppercase">Avg Sleep</p>
                    <p className="text-lg font-extrabold text-indigo-950 mt-1">
                      {stats?.avgSleep ? `${stats.avgSleep} hrs` : 'Not tracked'}
                    </p>
                  </div>
                  <div className="p-4 rounded-2xl bg-emerald-50 border border-emerald-100 text-center">
                    <p className="text-[10px] font-bold text-emerald-700 uppercase">Activity</p>
                    <p className="text-lg font-extrabold text-emerald-950 mt-1">
                      {stats?.totalActivity ? `${stats.totalActivity} min` : 'Not tracked'}
                    </p>
                  </div>
                  <div className="p-4 rounded-2xl bg-amber-50 border border-amber-100 text-center">
                    <p className="text-[10px] font-bold text-amber-700 uppercase">Assessment</p>
                    <p className="text-lg font-extrabold text-amber-950 mt-1">
                      {assessmentScore ? `${assessmentScore}/100` : 'Not taken'}
                    </p>
                  </div>
                </div>

                {/* Charts Area */}
                {logs.length === 0 ? (
                  <div className="p-12 text-center bg-slate-50 rounded-2xl border border-slate-200">
                    <span className="text-3xl block mb-2">📈</span>
                    <h3 className="text-base font-bold text-slate-800">No progress data yet</h3>
                    <p className="text-xs text-slate-500 max-w-md mx-auto mt-1 mb-5">
                      Start tracking your daily wellness activities (water, sleep, activity, weight) to view historical trends and charts.
                    </p>
                    <button
                      onClick={() => setShowLogModal(true)}
                      className="px-5 py-2.5 bg-gradient-to-r from-teal-600 to-emerald-600 text-white rounded-xl text-xs font-bold shadow-sm"
                    >
                      Log First Activity Entry
                    </button>
                  </div>
                ) : (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {/* Activity Chart */}
                    <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs">
                      <h3 className="text-xs font-bold text-slate-800 mb-3 flex items-center justify-between">
                        <span>🏃 Physical Activity (Minutes)</span>
                        <span className="text-[10px] text-slate-400 font-normal">Recent logs</span>
                      </h3>
                      <div className="h-52">
                        <Bar data={activityChartConfig} options={chartOptions} />
                      </div>
                    </div>

                    {/* Sleep Chart */}
                    <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs">
                      <h3 className="text-xs font-bold text-slate-800 mb-3 flex items-center justify-between">
                        <span>💤 Sleep Duration (Hours)</span>
                        <span className="text-[10px] text-slate-400 font-normal">Recent logs</span>
                      </h3>
                      <div className="h-52">
                        <Line data={sleepChartConfig} options={chartOptions} />
                      </div>
                    </div>

                    {/* Water Intake Chart */}
                    <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs">
                      <h3 className="text-xs font-bold text-slate-800 mb-3 flex items-center justify-between">
                        <span>💧 Daily Water Intake (Liters)</span>
                        <span className="text-[10px] text-slate-400 font-normal">Recent logs</span>
                      </h3>
                      <div className="h-52">
                        <Bar data={waterChartConfig} options={chartOptions} />
                      </div>
                    </div>

                    {/* Weight Trend Chart */}
                    <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs">
                      <h3 className="text-xs font-bold text-slate-800 mb-3 flex items-center justify-between">
                        <span>⚖️ Weight Trend (kg)</span>
                        <span className="text-[10px] text-slate-400 font-normal">Tracked points</span>
                      </h3>
                      <div className="h-52">
                        <Line data={weightChartConfig} options={chartOptions} />
                      </div>
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* Tab 3: Recent Activity */}
            {activeTab === 'activity' && (
              <div className="p-8">
                <h2 className="text-xl font-bold text-slate-900 mb-4 font-sans">
                  Recent Wellness Activity
                </h2>

                {stats?.recentActivities && stats.recentActivities.length > 0 ? (
                  <div className="space-y-3">
                    {stats.recentActivities.map((act, idx) => (
                      <div key={idx} className="p-4 bg-slate-50 hover:bg-slate-100/80 transition-colors rounded-2xl border border-slate-200 flex items-start justify-between gap-4">
                        <div>
                          <p className="font-bold text-xs text-slate-900">{act.title}</p>
                          <p className="text-xs text-slate-500 mt-0.5">{act.subtitle}</p>
                        </div>
                        <span className="text-[10px] font-semibold text-slate-400 whitespace-nowrap">
                          {act.date ? new Date(act.date).toLocaleDateString() : ''}
                        </span>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="p-8 text-center bg-slate-50 rounded-2xl border border-slate-200 text-xs text-slate-500">
                    No recent activities recorded yet. Complete an assessment or log a meal to get started.
                  </div>
                )}
              </div>
            )}

            {/* Tab 4: Wellness Summary */}
            {activeTab === 'insights' && (
              <div className="p-8 space-y-6">
                <h2 className="text-xl font-bold text-slate-900 font-sans">
                  Wellness Data Summary & Observations
                </h2>

                <div className="p-6 bg-gradient-to-br from-teal-50/70 to-emerald-50/50 rounded-2xl border border-teal-200">
                  <h3 className="text-xs font-bold text-teal-950 uppercase tracking-wider mb-2 flex items-center gap-2">
                    <span>🧠</span> Data-Driven Wellness Insights
                  </h3>
                  <p className="text-sm text-slate-700 leading-relaxed">
                    {stats?.wellnessSummary || 'Continue tracking your hydration and sleep habits to receive tailored consistency observations.'}
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                  <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200">
                    <p className="font-bold text-slate-800 mb-1">🌿 Constitutional Alignment</p>
                    <p className="text-slate-600">
                      {user?.bodyType
                        ? `Your identified constitution is ${user.bodyType}. Favor lifestyle routines and foods that maintain internal equilibrium.`
                        : 'Discover your Ayurvedic constitution by taking the Dosha Quiz.'}
                    </p>
                  </div>
                  <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200">
                    <p className="font-bold text-slate-800 mb-1">🎯 Goal Progression</p>
                    <p className="text-slate-600">
                      {user?.healthGoals
                        ? `Target: "${user.healthGoals}". Progress is monitored via daily hydration, activity, and sleep rhythms.`
                        : 'Set a health & wellness goal in your profile overview.'}
                    </p>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Log Today's Wellness Modal */}
      {showLogModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-xs animate-in fade-in duration-200">
          <div className="bg-white rounded-3xl shadow-2xl max-w-md w-full p-6 sm:p-8 border border-slate-200">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-lg font-bold text-slate-900">Log Today's Wellness</h3>
              <button
                onClick={() => setShowLogModal(false)}
                className="p-1 rounded-full hover:bg-slate-100 text-slate-400 hover:text-slate-600"
              >
                ✕
              </button>
            </div>
            <p className="text-xs text-slate-600 mb-5">
              Record your daily habits to update your charts and personal wellness score.
            </p>

            <form onSubmit={handleSaveLog} className="space-y-4">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Water (Liters)</label>
                  <input
                    type="number"
                    step="0.1"
                    min="0"
                    max="10"
                    value={logForm.waterIntake}
                    onChange={(e) => setLogForm({ ...logForm, waterIntake: e.target.value })}
                    placeholder="e.g. 2.2"
                    className="w-full p-2.5 rounded-xl border border-slate-200 text-xs focus:border-teal-500 outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Sleep (Hours)</label>
                  <input
                    type="number"
                    step="0.5"
                    min="0"
                    max="24"
                    value={logForm.sleepHours}
                    onChange={(e) => setLogForm({ ...logForm, sleepHours: e.target.value })}
                    placeholder="e.g. 7.5"
                    className="w-full p-2.5 rounded-xl border border-slate-200 text-xs focus:border-teal-500 outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Activity (Minutes)</label>
                  <input
                    type="number"
                    min="0"
                    max="600"
                    value={logForm.activityMinutes}
                    onChange={(e) => setLogForm({ ...logForm, activityMinutes: e.target.value })}
                    placeholder="e.g. 45"
                    className="w-full p-2.5 rounded-xl border border-slate-200 text-xs focus:border-teal-500 outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Weight (kg)</label>
                  <input
                    type="number"
                    step="0.1"
                    min="20"
                    max="300"
                    value={logForm.weight}
                    onChange={(e) => setLogForm({ ...logForm, weight: e.target.value })}
                    placeholder="e.g. 68"
                    className="w-full p-2.5 rounded-xl border border-slate-200 text-xs focus:border-teal-500 outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Notes / Reflection</label>
                <input
                  type="text"
                  value={logForm.notes}
                  onChange={(e) => setLogForm({ ...logForm, notes: e.target.value })}
                  placeholder="e.g. Practiced morning pranayama, felt energetic"
                  className="w-full p-2.5 rounded-xl border border-slate-200 text-xs focus:border-teal-500 outline-none"
                />
              </div>

              <div className="flex justify-end gap-3 pt-4 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => setShowLogModal(false)}
                  className="px-4 py-2 rounded-xl text-xs font-semibold text-slate-600 hover:bg-slate-100"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={logSaving}
                  className="px-5 py-2 bg-gradient-to-r from-teal-600 to-emerald-600 text-white rounded-xl text-xs font-bold shadow-sm disabled:opacity-60"
                >
                  {logSaving ? 'Saving...' : 'Save Entry'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default ProfilePage;
