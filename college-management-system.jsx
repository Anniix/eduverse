import { useState, useEffect, useRef } from "react";

// ============================================================
// DATA & STATE
// ============================================================
const INITIAL_USERS = [
  { id: 1, name: "Dr. Rajesh Kumar", email: "admin@college.edu", password: "admin123", role: "admin", avatar: "RK" },
  { id: 2, name: "Prof. Anjali Sharma", email: "teacher@college.edu", password: "teacher123", role: "teacher", subject: "Mathematics", avatar: "AS" },
  { id: 3, name: "Rahul Verma", email: "student@college.edu", password: "student123", role: "student", rollNo: "CS2024001", dept: "Computer Science", semester: 3, avatar: "RV" },
];

const INITIAL_STUDENTS = [
  { id: 1, name: "Rahul Verma", rollNo: "CS2024001", email: "rahul@college.edu", dept: "Computer Science", semester: 3, phone: "9876543210", dob: "2003-05-14", address: "Mumbai", fees: 75000, feesPaid: 50000, status: "active", avatar: "RV", joinDate: "2023-08-01" },
  { id: 2, name: "Priya Nair", rollNo: "CS2024002", email: "priya@college.edu", dept: "Computer Science", semester: 3, phone: "9876543211", dob: "2003-07-22", address: "Pune", fees: 75000, feesPaid: 75000, status: "active", avatar: "PN", joinDate: "2023-08-01" },
  { id: 3, name: "Arjun Singh", rollNo: "EC2024001", email: "arjun@college.edu", dept: "Electronics", semester: 2, phone: "9876543212", dob: "2004-01-10", address: "Delhi", fees: 70000, feesPaid: 35000, status: "active", avatar: "AS", joinDate: "2024-01-15" },
  { id: 4, name: "Meera Patel", rollNo: "ME2024001", email: "meera@college.edu", dept: "Mechanical", semester: 4, phone: "9876543213", dob: "2002-11-30", address: "Ahmedabad", fees: 68000, feesPaid: 68000, status: "active", avatar: "MP", joinDate: "2022-08-01" },
  { id: 5, name: "Karan Mehta", rollNo: "CS2024003", email: "karan@college.edu", dept: "Computer Science", semester: 1, phone: "9876543214", dob: "2005-03-18", address: "Surat", fees: 75000, feesPaid: 0, status: "inactive", avatar: "KM", joinDate: "2024-08-01" },
];

const INITIAL_ATTENDANCE = {
  "CS2024001": { "2025-01-06": true, "2025-01-07": true, "2025-01-08": false, "2025-01-09": true, "2025-01-10": true, "2025-01-13": true, "2025-01-14": false },
  "CS2024002": { "2025-01-06": true, "2025-01-07": true, "2025-01-08": true, "2025-01-09": true, "2025-01-10": false, "2025-01-13": true, "2025-01-14": true },
  "EC2024001": { "2025-01-06": false, "2025-01-07": true, "2025-01-08": true, "2025-01-09": false, "2025-01-10": true, "2025-01-13": true, "2025-01-14": true },
  "ME2024001": { "2025-01-06": true, "2025-01-07": true, "2025-01-08": true, "2025-01-09": true, "2025-01-10": true, "2025-01-13": false, "2025-01-14": true },
  "CS2024003": { "2025-01-06": false, "2025-01-07": false, "2025-01-08": true, "2025-01-09": false, "2025-01-10": false, "2025-01-13": false, "2025-01-14": false },
};

const INITIAL_INVENTORY = [
  { id: 1, name: "Dell Laptop", category: "Electronics", quantity: 45, available: 32, condition: "Good", location: "Lab-1", value: 45000, lastUpdated: "2025-01-10" },
  { id: 2, name: "Projector", category: "AV Equipment", quantity: 12, available: 10, condition: "Good", location: "Class-A", value: 35000, lastUpdated: "2025-01-08" },
  { id: 3, name: "Library Books", category: "Books", quantity: 2500, available: 1876, condition: "Mixed", location: "Library", value: 500, lastUpdated: "2025-01-12" },
  { id: 4, name: "Lab Microscope", category: "Lab Equipment", quantity: 20, available: 18, condition: "Excellent", location: "Bio-Lab", value: 25000, lastUpdated: "2025-01-05" },
  { id: 5, name: "Whiteboard", category: "Furniture", quantity: 30, available: 30, condition: "Good", location: "Various", value: 3500, lastUpdated: "2024-12-20" },
  { id: 6, name: "Chemistry Kit", category: "Lab Equipment", quantity: 15, available: 12, condition: "Good", location: "Chem-Lab", value: 8000, lastUpdated: "2025-01-11" },
];

const FEES_PAYMENTS = [
  { id: 1, studentId: "CS2024001", studentName: "Rahul Verma", amount: 25000, date: "2024-09-01", method: "Online", status: "Paid", receipt: "RCP001" },
  { id: 2, studentId: "CS2024001", studentName: "Rahul Verma", amount: 25000, date: "2024-12-01", method: "Bank Transfer", status: "Paid", receipt: "RCP002" },
  { id: 3, studentId: "CS2024002", studentName: "Priya Nair", amount: 75000, date: "2024-08-15", method: "Online", status: "Paid", receipt: "RCP003" },
  { id: 4, studentId: "EC2024001", studentName: "Arjun Singh", amount: 35000, date: "2024-09-10", method: "Cash", status: "Paid", receipt: "RCP004" },
  { id: 5, studentId: "ME2024001", studentName: "Meera Patel", amount: 68000, date: "2024-08-20", method: "DD", status: "Paid", receipt: "RCP005" },
];

// ============================================================
// STYLES
// ============================================================
const globalStyles = `
  @import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;500;600;700;800&family=DM+Sans:wght@300;400;500;600&display=swap');

  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

  :root {
    --bg: #030712;
    --bg2: #0d1117;
    --bg3: #111827;
    --card: #161b27;
    --card2: #1c2333;
    --border: #1f2937;
    --border2: #2d3748;
    --primary: #6366f1;
    --primary2: #818cf8;
    --accent: #f59e0b;
    --accent2: #fbbf24;
    --green: #10b981;
    --red: #ef4444;
    --blue: #3b82f6;
    --purple: #a855f7;
    --cyan: #06b6d4;
    --text: #f1f5f9;
    --text2: #94a3b8;
    --text3: #64748b;
    --glow: 0 0 40px rgba(99,102,241,0.15);
  }

  body {
    font-family: 'DM Sans', sans-serif;
    background: var(--bg);
    color: var(--text);
    min-height: 100vh;
    overflow-x: hidden;
  }

  h1,h2,h3,h4,h5 { font-family: 'Syne', sans-serif; }

  ::-webkit-scrollbar { width: 6px; height: 6px; }
  ::-webkit-scrollbar-track { background: var(--bg2); }
  ::-webkit-scrollbar-thumb { background: var(--border2); border-radius: 3px; }
  ::-webkit-scrollbar-thumb:hover { background: var(--primary); }

  @keyframes fadeIn { from { opacity:0; transform: translateY(20px); } to { opacity:1; transform: translateY(0); } }
  @keyframes slideLeft { from { opacity:0; transform: translateX(-30px); } to { opacity:1; transform: translateX(0); } }
  @keyframes slideRight { from { opacity:0; transform: translateX(30px); } to { opacity:1; transform: translateX(0); } }
  @keyframes scaleIn { from { opacity:0; transform: scale(0.9); } to { opacity:1; transform: scale(1); } }
  @keyframes pulse { 0%,100% { opacity:1; } 50% { opacity:0.5; } }
  @keyframes spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
  @keyframes shimmer { 0% { background-position: -200% 0; } 100% { background-position: 200% 0; } }
  @keyframes float { 0%,100% { transform: translateY(0); } 50% { transform: translateY(-8px); } }
  @keyframes glow { 0%,100% { box-shadow: 0 0 20px rgba(99,102,241,0.3); } 50% { box-shadow: 0 0 40px rgba(99,102,241,0.6); } }
  @keyframes orbit { from { transform: rotate(0deg) translateX(60px) rotate(0deg); } to { transform: rotate(360deg) translateX(60px) rotate(-360deg); } }
  @keyframes countUp { from { opacity:0; transform: scale(0.5); } to { opacity:1; transform: scale(1); } }
  @keyframes borderFlow {
    0% { border-image-source: linear-gradient(0deg, #6366f1, #a855f7, #06b6d4); }
    33% { border-image-source: linear-gradient(120deg, #a855f7, #06b6d4, #6366f1); }
    66% { border-image-source: linear-gradient(240deg, #06b6d4, #6366f1, #a855f7); }
    100% { border-image-source: linear-gradient(360deg, #6366f1, #a855f7, #06b6d4); }
  }

  .page-enter { animation: fadeIn 0.4s ease forwards; }
  .slide-left { animation: slideLeft 0.4s ease forwards; }
  .slide-right { animation: slideRight 0.4s ease forwards; }
  .scale-in { animation: scaleIn 0.3s ease forwards; }
  .float-anim { animation: float 3s ease-in-out infinite; }

  .btn {
    display: inline-flex; align-items: center; gap: 8px;
    padding: 10px 20px; border-radius: 10px; font-size: 14px;
    font-weight: 600; cursor: pointer; border: none; outline: none;
    transition: all 0.2s ease; font-family: 'DM Sans', sans-serif;
    position: relative; overflow: hidden;
  }
  .btn::after {
    content: ''; position: absolute; inset: 0;
    background: white; opacity: 0; transition: opacity 0.2s;
  }
  .btn:hover::after { opacity: 0.08; }
  .btn:active { transform: scale(0.97); }

  .btn-primary { background: var(--primary); color: white; }
  .btn-primary:hover { background: #4f46e5; box-shadow: 0 0 20px rgba(99,102,241,0.4); }
  .btn-success { background: var(--green); color: white; }
  .btn-success:hover { background: #059669; box-shadow: 0 0 20px rgba(16,185,129,0.4); }
  .btn-danger { background: var(--red); color: white; }
  .btn-danger:hover { background: #dc2626; }
  .btn-ghost { background: var(--card2); color: var(--text2); border: 1px solid var(--border); }
  .btn-ghost:hover { background: var(--border); color: var(--text); }
  .btn-sm { padding: 6px 12px; font-size: 12px; border-radius: 7px; }
  .btn-icon { width: 34px; height: 34px; padding: 0; justify-content: center; border-radius: 8px; }

  input, select, textarea {
    background: var(--bg2); border: 1px solid var(--border); color: var(--text);
    border-radius: 10px; padding: 10px 14px; font-family: 'DM Sans', sans-serif;
    font-size: 14px; outline: none; transition: all 0.2s ease; width: 100%;
  }
  input:focus, select:focus, textarea:focus {
    border-color: var(--primary); box-shadow: 0 0 0 3px rgba(99,102,241,0.15);
  }
  input::placeholder, textarea::placeholder { color: var(--text3); }

  .card {
    background: var(--card); border: 1px solid var(--border);
    border-radius: 16px; padding: 24px;
    transition: all 0.3s ease;
  }
  .card:hover { border-color: var(--border2); }

  .badge {
    display: inline-flex; align-items: center; gap: 4px;
    padding: 3px 10px; border-radius: 20px; font-size: 11px; font-weight: 600;
  }
  .badge-green { background: rgba(16,185,129,0.15); color: #10b981; }
  .badge-red { background: rgba(239,68,68,0.15); color: #ef4444; }
  .badge-blue { background: rgba(59,130,246,0.15); color: #3b82f6; }
  .badge-yellow { background: rgba(245,158,11,0.15); color: #f59e0b; }
  .badge-purple { background: rgba(168,85,247,0.15); color: #a855f7; }
  .badge-cyan { background: rgba(6,182,212,0.15); color: #06b6d4; }

  table { width: 100%; border-collapse: collapse; }
  th { text-align: left; padding: 12px 16px; font-size: 11px; font-weight: 600; color: var(--text3); text-transform: uppercase; letter-spacing: 0.08em; border-bottom: 1px solid var(--border); }
  td { padding: 14px 16px; font-size: 13px; border-bottom: 1px solid var(--border); transition: background 0.15s; }
  tr:hover td { background: rgba(255,255,255,0.02); }
  tr:last-child td { border-bottom: none; }

  .modal-overlay {
    position: fixed; inset: 0; background: rgba(0,0,0,0.7); backdrop-filter: blur(8px);
    z-index: 1000; display: flex; align-items: center; justify-content: center;
    animation: fadeIn 0.2s ease;
  }
  .modal {
    background: var(--card); border: 1px solid var(--border2);
    border-radius: 20px; padding: 32px; max-width: 560px; width: 90%;
    max-height: 90vh; overflow-y: auto; animation: scaleIn 0.3s ease;
  }

  .stat-card {
    background: var(--card); border: 1px solid var(--border);
    border-radius: 16px; padding: 20px 24px;
    transition: all 0.3s ease; position: relative; overflow: hidden;
  }
  .stat-card::before {
    content: ''; position: absolute; top: -50%; right: -20%;
    width: 120px; height: 120px; border-radius: 50%;
    opacity: 0.07; transition: all 0.3s;
  }
  .stat-card:hover { transform: translateY(-4px); box-shadow: var(--glow); border-color: var(--border2); }
  .stat-card:hover::before { opacity: 0.12; transform: scale(1.2); }

  .sidebar-link {
    display: flex; align-items: center; gap: 12px; padding: 10px 14px;
    border-radius: 10px; cursor: pointer; transition: all 0.2s ease;
    font-size: 14px; font-weight: 500; color: var(--text2);
    position: relative; overflow: hidden;
  }
  .sidebar-link::before {
    content: ''; position: absolute; left: 0; top: 0; bottom: 0;
    width: 3px; border-radius: 0 3px 3px 0; background: var(--primary);
    transform: scaleY(0); transition: transform 0.2s;
  }
  .sidebar-link:hover { background: rgba(99,102,241,0.08); color: var(--text); }
  .sidebar-link.active { background: rgba(99,102,241,0.12); color: var(--primary2); }
  .sidebar-link.active::before { transform: scaleY(1); }

  .progress-bar {
    height: 6px; background: var(--border); border-radius: 3px; overflow: hidden;
  }
  .progress-fill {
    height: 100%; border-radius: 3px; transition: width 1s ease;
  }

  .notification { animation: slideRight 0.3s ease forwards; }

  .grid-2 { display: grid; grid-template-columns: 1fr 1fr; gap: 16px; }
  .grid-3 { display: grid; grid-template-columns: 1fr 1fr 1fr; gap: 16px; }
  .grid-4 { display: grid; grid-template-columns: 1fr 1fr 1fr 1fr; gap: 16px; }

  @media (max-width: 768px) {
    .grid-2, .grid-3, .grid-4 { grid-template-columns: 1fr; }
    .hide-mobile { display: none; }
  }
`;

// ============================================================
// ICONS (SVG)
// ============================================================
const Icon = ({ name, size = 16, color = "currentColor" }) => {
  const icons = {
    dashboard: <svg width={size} height={size} fill="none" stroke={color} viewBox="0 0 24 24"><rect x="3" y="3" width="7" height="7" rx="1" strokeWidth="2"/><rect x="14" y="3" width="7" height="7" rx="1" strokeWidth="2"/><rect x="3" y="14" width="7" height="7" rx="1" strokeWidth="2"/><rect x="14" y="14" width="7" height="7" rx="1" strokeWidth="2"/></svg>,
    students: <svg width={size} height={size} fill="none" stroke={color} viewBox="0 0 24 24"><path strokeWidth="2" d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4" strokeWidth="2"/><path strokeWidth="2" d="M23 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"/></svg>,
    attendance: <svg width={size} height={size} fill="none" stroke={color} viewBox="0 0 24 24"><rect x="3" y="4" width="18" height="18" rx="2" strokeWidth="2"/><line x1="16" y1="2" x2="16" y2="6" strokeWidth="2"/><line x1="8" y1="2" x2="8" y2="6" strokeWidth="2"/><line x1="3" y1="10" x2="21" y2="10" strokeWidth="2"/><path strokeWidth="2" d="m9 16 2 2 4-4"/></svg>,
    fees: <svg width={size} height={size} fill="none" stroke={color} viewBox="0 0 24 24"><line x1="12" y1="1" x2="12" y2="23" strokeWidth="2"/><path strokeWidth="2" d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/></svg>,
    inventory: <svg width={size} height={size} fill="none" stroke={color} viewBox="0 0 24 24"><path strokeWidth="2" d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/><polyline points="3.27 6.96 12 12.01 20.73 6.96" strokeWidth="2"/><line x1="12" y1="22.08" x2="12" y2="12" strokeWidth="2"/></svg>,
    teachers: <svg width={size} height={size} fill="none" stroke={color} viewBox="0 0 24 24"><path strokeWidth="2" d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4" strokeWidth="2"/></svg>,
    logout: <svg width={size} height={size} fill="none" stroke={color} viewBox="0 0 24 24"><path strokeWidth="2" d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7" strokeWidth="2"/><line x1="21" y1="12" x2="9" y2="12" strokeWidth="2"/></svg>,
    plus: <svg width={size} height={size} fill="none" stroke={color} viewBox="0 0 24 24"><line x1="12" y1="5" x2="12" y2="19" strokeWidth="2"/><line x1="5" y1="12" x2="19" y2="12" strokeWidth="2"/></svg>,
    edit: <svg width={size} height={size} fill="none" stroke={color} viewBox="0 0 24 24"><path strokeWidth="2" d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path strokeWidth="2" d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/></svg>,
    trash: <svg width={size} height={size} fill="none" stroke={color} viewBox="0 0 24 24"><polyline points="3 6 5 6 21 6" strokeWidth="2"/><path strokeWidth="2" d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/></svg>,
    eye: <svg width={size} height={size} fill="none" stroke={color} viewBox="0 0 24 24"><path strokeWidth="2" d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3" strokeWidth="2"/></svg>,
    search: <svg width={size} height={size} fill="none" stroke={color} viewBox="0 0 24 24"><circle cx="11" cy="11" r="8" strokeWidth="2"/><line x1="21" y1="21" x2="16.65" y2="16.65" strokeWidth="2"/></svg>,
    close: <svg width={size} height={size} fill="none" stroke={color} viewBox="0 0 24 24"><line x1="18" y1="6" x2="6" y2="18" strokeWidth="2"/><line x1="6" y1="6" x2="18" y2="18" strokeWidth="2"/></svg>,
    check: <svg width={size} height={size} fill="none" stroke={color} viewBox="0 0 24 24"><polyline points="20 6 9 17 4 12" strokeWidth="2.5"/></svg>,
    bell: <svg width={size} height={size} fill="none" stroke={color} viewBox="0 0 24 24"><path strokeWidth="2" d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/><path strokeWidth="2" d="M13.73 21a2 2 0 0 1-3.46 0"/></svg>,
    chevron: <svg width={size} height={size} fill="none" stroke={color} viewBox="0 0 24 24"><polyline points="9 18 15 12 9 6" strokeWidth="2"/></svg>,
    down: <svg width={size} height={size} fill="none" stroke={color} viewBox="0 0 24 24"><polyline points="6 9 12 15 18 9" strokeWidth="2"/></svg>,
    settings: <svg width={size} height={size} fill="none" stroke={color} viewBox="0 0 24 24"><circle cx="12" cy="12" r="3" strokeWidth="2"/><path strokeWidth="2" d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83-2.83l.06-.06A1.65 1.65 0 0 0 4.68 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 2.83-2.83l.06.06A1.65 1.65 0 0 0 9 4.68a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 2.83l-.06.06A1.65 1.65 0 0 0 19.4 9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/></svg>,
    chart: <svg width={size} height={size} fill="none" stroke={color} viewBox="0 0 24 24"><line x1="18" y1="20" x2="18" y2="10" strokeWidth="2"/><line x1="12" y1="20" x2="12" y2="4" strokeWidth="2"/><line x1="6" y1="20" x2="6" y2="14" strokeWidth="2"/></svg>,
    refresh: <svg width={size} height={size} fill="none" stroke={color} viewBox="0 0 24 24"><polyline points="23 4 23 10 17 10" strokeWidth="2"/><polyline points="1 20 1 14 7 14" strokeWidth="2"/><path strokeWidth="2" d="M3.51 9a9 9 0 0 1 14.85-3.36L23 10M1 14l4.64 4.36A9 9 0 0 0 20.49 15"/></svg>,
    book: <svg width={size} height={size} fill="none" stroke={color} viewBox="0 0 24 24"><path strokeWidth="2" d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path strokeWidth="2" d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/></svg>,
    filter: <svg width={size} height={size} fill="none" stroke={color} viewBox="0 0 24 24"><polygon points="22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3" strokeWidth="2"/></svg>,
    download: <svg width={size} height={size} fill="none" stroke={color} viewBox="0 0 24 24"><path strokeWidth="2" d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10" strokeWidth="2"/><line x1="12" y1="15" x2="12" y2="3" strokeWidth="2"/></svg>,
    grad: <svg width={size} height={size} fill="none" stroke={color} viewBox="0 0 24 24"><path strokeWidth="2" d="M22 10v6M2 10l10-5 10 5-10 5z"/><path strokeWidth="2" d="M6 12v5c3 3 9 3 12 0v-5"/></svg>,
    warning: <svg width={size} height={size} fill="none" stroke={color} viewBox="0 0 24 24"><path strokeWidth="2" d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/><line x1="12" y1="9" x2="12" y2="13" strokeWidth="2"/><line x1="12" y1="17" x2="12.01" y2="17" strokeWidth="3"/></svg>,
  };
  return icons[name] || null;
};

// ============================================================
// NOTIFICATION SYSTEM
// ============================================================
let notifyFn = null;
const notify = (msg, type = "success") => notifyFn && notifyFn(msg, type);

const NotificationSystem = () => {
  const [notes, setNotes] = useState([]);
  useEffect(() => {
    notifyFn = (msg, type) => {
      const id = Date.now();
      setNotes(n => [...n, { id, msg, type }]);
      setTimeout(() => setNotes(n => n.filter(x => x.id !== id)), 3500);
    };
  }, []);
  const colors = { success: "#10b981", error: "#ef4444", info: "#6366f1", warning: "#f59e0b" };
  return (
    <div style={{ position: "fixed", top: 20, right: 20, zIndex: 9999, display: "flex", flexDirection: "column", gap: 10 }}>
      {notes.map(n => (
        <div key={n.id} className="notification" style={{
          background: "var(--card)", border: `1px solid ${colors[n.type]}40`,
          borderLeft: `4px solid ${colors[n.type]}`, borderRadius: 12,
          padding: "12px 18px", minWidth: 280, display: "flex", alignItems: "center",
          gap: 10, boxShadow: `0 8px 30px rgba(0,0,0,0.3)`,
          animation: "slideRight 0.3s ease"
        }}>
          <div style={{ width: 8, height: 8, borderRadius: "50%", background: colors[n.type], flexShrink: 0 }} />
          <span style={{ fontSize: 13, color: "var(--text)" }}>{n.msg}</span>
        </div>
      ))}
    </div>
  );
};

// ============================================================
// LOGIN PAGE — ULTRA ANIMATED
// ============================================================

const loginExtraStyles = `
  @keyframes morphBlob1 {
    0%,100% { border-radius: 60% 40% 30% 70% / 60% 30% 70% 40%; transform: rotate(0deg) scale(1); }
    33%      { border-radius: 30% 60% 70% 40% / 50% 60% 30% 60%; transform: rotate(120deg) scale(1.05); }
    66%      { border-radius: 50% 60% 20% 80% / 40% 70% 60% 30%; transform: rotate(240deg) scale(0.97); }
  }
  @keyframes morphBlob2 {
    0%,100% { border-radius: 40% 60% 60% 40% / 40% 50% 60% 50%; transform: rotate(0deg) scale(1); }
    33%      { border-radius: 70% 30% 40% 60% / 60% 40% 50% 40%; transform: rotate(-120deg) scale(1.08); }
    66%      { border-radius: 30% 70% 80% 20% / 50% 30% 70% 50%; transform: rotate(-240deg) scale(0.95); }
  }
  @keyframes morphBlob3 {
    0%,100% { border-radius: 50% 50% 50% 50%; transform: scale(1) rotate(0deg); }
    50%      { border-radius: 30% 70% 40% 60% / 60% 30% 70% 40%; transform: scale(1.1) rotate(180deg); }
  }
  @keyframes gridMove { from { transform: translateY(0); } to { transform: translateY(40px); } }
  @keyframes scanLine { 0% { top: -5%; } 100% { top: 105%; } }
  @keyframes particleDrift {
    0%   { transform: translateY(0) translateX(0) rotate(0deg); opacity: 0; }
    10%  { opacity: 1; }
    90%  { opacity: 1; }
    100% { transform: translateY(-120vh) translateX(60px) rotate(720deg); opacity: 0; }
  }
  @keyframes ringPulse {
    0%   { transform: scale(0.8); opacity: 0.6; }
    100% { transform: scale(2.2); opacity: 0; }
  }
  @keyframes textReveal {
    0%   { opacity: 0; transform: translateY(30px) skewY(3deg); filter: blur(6px); }
    100% { opacity: 1; transform: translateY(0) skewY(0deg); filter: blur(0); }
  }
  @keyframes borderGlow {
    0%,100% { box-shadow: 0 0 0 0 rgba(99,102,241,0), 0 40px 80px rgba(0,0,0,0.6); border-color: #1f2937; }
    50%      { box-shadow: 0 0 0 1px rgba(99,102,241,0.4), 0 0 60px rgba(99,102,241,0.15), 0 40px 80px rgba(0,0,0,0.6); border-color: rgba(99,102,241,0.5); }
  }
  @keyframes inputFocusGlow {
    0%   { box-shadow: 0 0 0 0 rgba(99,102,241,0); }
    100% { box-shadow: 0 0 0 4px rgba(99,102,241,0.18); }
  }
  @keyframes statFloat {
    0%,100% { transform: translateY(0) rotate(-2deg); }
    50%      { transform: translateY(-10px) rotate(2deg); }
  }
  @keyframes shimmerSlide {
    0%   { left: -100%; }
    100% { left: 200%; }
  }
  @keyframes logoSpin {
    0%   { transform: rotateY(0deg); }
    100% { transform: rotateY(360deg); }
  }
  @keyframes typewriter {
    from { width: 0; }
    to   { width: 100%; }
  }
  @keyframes cursorBlink {
    0%,100% { opacity: 1; }
    50%      { opacity: 0; }
  }
  @keyframes waveX {
    0%,100% { transform: scaleX(1); }
    50%      { transform: scaleX(1.06); }
  }

  .login-card-animated { animation: borderGlow 4s ease infinite; }
  .text-reveal-1 { animation: textReveal 0.7s cubic-bezier(0.16,1,0.3,1) 0.1s both; }
  .text-reveal-2 { animation: textReveal 0.7s cubic-bezier(0.16,1,0.3,1) 0.25s both; }
  .text-reveal-3 { animation: textReveal 0.7s cubic-bezier(0.16,1,0.3,1) 0.4s both; }
  .text-reveal-4 { animation: textReveal 0.7s cubic-bezier(0.16,1,0.3,1) 0.55s both; }
  .text-reveal-5 { animation: textReveal 0.7s cubic-bezier(0.16,1,0.3,1) 0.7s both; }
  .text-reveal-6 { animation: textReveal 0.7s cubic-bezier(0.16,1,0.3,1) 0.85s both; }
  .stat-card-float { animation: statFloat 4s ease-in-out infinite; }
  .stat-card-float-2 { animation: statFloat 5s ease-in-out 1s infinite; }
  .stat-card-float-3 { animation: statFloat 3.5s ease-in-out 0.5s infinite; }
`;

const PARTICLES = Array.from({ length: 30 }, (_, i) => ({
  id: i,
  left: Math.random() * 100,
  size: Math.random() * 5 + 2,
  delay: Math.random() * 8,
  duration: 8 + Math.random() * 10,
  hue: [240, 260, 280, 300, 200][Math.floor(Math.random() * 5)],
  shape: Math.random() > 0.5 ? "50%" : Math.random() > 0.5 ? "4px" : "0%",
}));

const LoginPage = ({ onLogin }) => {
  const [mode, setMode] = useState("login");
  const [form, setForm] = useState({ name: "", email: "", password: "", role: "student" });
  const [loading, setLoading] = useState(false);
  const [users, setUsers] = useState(INITIAL_USERS);
  const [err, setErr] = useState("");
  const [focusField, setFocusField] = useState(null);
  const [btnHover, setBtnHover] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => { setTimeout(() => setMounted(true), 50); }, []);

  const handleSubmit = () => {
    setErr("");
    setLoading(true);
    setTimeout(() => {
      if (mode === "login") {
        const user = users.find(u => u.email === form.email && u.password === form.password);
        if (user) { onLogin(user, users); notify("Welcome back, " + user.name + "!"); }
        else { setErr("Invalid email or password"); setLoading(false); }
      } else {
        if (!form.name || !form.email || !form.password) { setErr("All fields required"); setLoading(false); return; }
        const newUser = { id: Date.now(), ...form, avatar: form.name.split(" ").map(n=>n[0]).join("").slice(0,2).toUpperCase() };
        setUsers(prev => [...prev, newUser]);
        notify("Account created! Please login.");
        setMode("login");
        setLoading(false);
      }
    }, 900);
  };

  const features = [
    { icon: "students", label: "Student Records & CRUD", color: "#6366f1" },
    { icon: "attendance", label: "Smart Attendance Tracking", color: "#10b981" },
    { icon: "fees", label: "Fee Payment Management", color: "#f59e0b" },
    { icon: "inventory", label: "Campus Inventory Control", color: "#a855f7" },
  ];

  const stats = [
    { label: "Students", value: "1,200+", color: "#6366f1", float: "stat-card-float" },
    { label: "Departments", value: "12", color: "#10b981", float: "stat-card-float-2" },
    { label: "Uptime", value: "99.9%", color: "#f59e0b", float: "stat-card-float-3" },
  ];

  return (
    <>
      <style>{loginExtraStyles}</style>
      <div style={{ minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center", position: "relative", overflow: "hidden", background: "#030712" }}>

        {/* === DEEP BACKGROUND LAYERS === */}
        {/* Noise texture overlay */}
        <div style={{ position: "absolute", inset: 0, opacity: 0.03, backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E")`, backgroundSize: "200px 200px" }} />

        {/* Grid lines */}
        <div style={{
          position: "absolute", inset: 0, opacity: 0.04,
          backgroundImage: "linear-gradient(rgba(99,102,241,1) 1px, transparent 1px), linear-gradient(90deg, rgba(99,102,241,1) 1px, transparent 1px)",
          backgroundSize: "40px 40px",
          animation: "gridMove 8s linear infinite",
        }} />

        {/* Scan line */}
        <div style={{
          position: "absolute", left: 0, right: 0, height: "2px",
          background: "linear-gradient(90deg, transparent, rgba(99,102,241,0.4), rgba(168,85,247,0.4), transparent)",
          animation: "scanLine 6s linear infinite", zIndex: 1, pointerEvents: "none"
        }} />

        {/* Large morphing blobs */}
        <div style={{
          position: "absolute", width: 600, height: 600, left: "-15%", top: "-20%",
          background: "radial-gradient(circle, rgba(99,102,241,0.12) 0%, transparent 70%)",
          animation: "morphBlob1 14s ease-in-out infinite",
        }} />
        <div style={{
          position: "absolute", width: 500, height: 500, right: "-10%", bottom: "-15%",
          background: "radial-gradient(circle, rgba(168,85,247,0.1) 0%, transparent 70%)",
          animation: "morphBlob2 18s ease-in-out infinite",
        }} />
        <div style={{
          position: "absolute", width: 300, height: 300, right: "30%", top: "10%",
          background: "radial-gradient(circle, rgba(6,182,212,0.07) 0%, transparent 70%)",
          animation: "morphBlob3 10s ease-in-out infinite",
        }} />

        {/* Pulsing rings */}
        {[0, 0.8, 1.6].map((delay, i) => (
          <div key={i} style={{
            position: "absolute", left: "50%", top: "50%",
            width: 300 + i * 100, height: 300 + i * 100,
            borderRadius: "50%", border: "1px solid rgba(99,102,241,0.15)",
            transform: "translate(-50%,-50%)",
            animation: `ringPulse ${4 + i}s ease-out ${delay}s infinite`,
            pointerEvents: "none",
          }} />
        ))}

        {/* Drifting particles */}
        {PARTICLES.map(p => (
          <div key={p.id} style={{
            position: "absolute", bottom: "-10px",
            left: `${p.left}%`,
            width: p.size, height: p.size,
            borderRadius: p.shape,
            background: `hsl(${p.hue}, 70%, 65%)`,
            animation: `particleDrift ${p.duration}s linear ${p.delay}s infinite`,
            opacity: 0,
          }} />
        ))}

        {/* === MAIN CONTENT === */}
        <div style={{
          display: "flex", gap: 64, alignItems: "center",
          padding: "0 32px", width: "100%", maxWidth: 1140,
          position: "relative", zIndex: 2,
        }}>

          {/* ── LEFT BRAND PANEL ── */}
          <div className="hide-mobile" style={{ flex: 1 }}>

            {/* Logo */}
            <div className="text-reveal-1" style={{ display: "flex", alignItems: "center", gap: 16, marginBottom: 36 }}>
              <div style={{
                width: 60, height: 60, borderRadius: 18, position: "relative",
                background: "linear-gradient(135deg, #6366f1, #a855f7)",
                display: "flex", alignItems: "center", justifyContent: "center",
                boxShadow: "0 0 0 0 rgba(99,102,241,0.4)",
                animation: "glow 3s ease-in-out infinite",
              }}>
                {/* Logo shimmer */}
                <div style={{
                  position: "absolute", top: 0, left: 0, right: 0, bottom: 0, borderRadius: 18, overflow: "hidden",
                }}>
                  <div style={{
                    position: "absolute", top: 0, bottom: 0, width: "40%",
                    background: "linear-gradient(90deg, transparent, rgba(255,255,255,0.25), transparent)",
                    animation: "shimmerSlide 3s ease-in-out 1s infinite",
                  }} />
                </div>
                <Icon name="grad" size={30} color="white" />
              </div>
              <div>
                <div style={{ fontSize: 26, fontWeight: 800, fontFamily: "Syne", letterSpacing: "-0.02em", background: "linear-gradient(90deg, #f1f5f9, #94a3b8)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>EduVerse</div>
                <div style={{ fontSize: 11, color: "var(--text3)", letterSpacing: "0.12em", textTransform: "uppercase", fontWeight: 600 }}>College Management System</div>
              </div>
            </div>

            {/* Headline */}
            <div style={{ marginBottom: 28, overflow: "hidden" }}>
              <div className="text-reveal-2" style={{ fontSize: 52, fontWeight: 800, fontFamily: "Syne", lineHeight: 1.08, letterSpacing: "-0.03em" }}>
                <span style={{ color: "#f1f5f9" }}>Manage Your</span>
              </div>
              <div className="text-reveal-3" style={{ fontSize: 52, fontWeight: 800, fontFamily: "Syne", lineHeight: 1.08, letterSpacing: "-0.03em" }}>
                <span style={{
                  background: "linear-gradient(135deg, #6366f1 0%, #a855f7 40%, #06b6d4 100%)",
                  WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent",
                  animation: "waveX 4s ease-in-out infinite",
                  display: "inline-block",
                }}>Campus Smart.</span>
              </div>
            </div>

            <div className="text-reveal-4" style={{ color: "var(--text2)", lineHeight: 1.75, maxWidth: 420, fontSize: 15, marginBottom: 36 }}>
              A powerful all-in-one platform for managing students, attendance, fees, and campus inventory — with real-time insights and role-based access.
            </div>

            {/* Feature list */}
            <div style={{ display: "flex", flexDirection: "column", gap: 12, marginBottom: 40 }}>
              {features.map((f, i) => (
                <div key={i} className={`text-reveal-${Math.min(i + 4, 6)}`}
                  style={{ display: "flex", alignItems: "center", gap: 14 }}>
                  <div style={{
                    width: 36, height: 36, borderRadius: 10,
                    background: `${f.color}18`, border: `1px solid ${f.color}30`,
                    display: "flex", alignItems: "center", justifyContent: "center",
                    flexShrink: 0, transition: "all 0.3s",
                  }}>
                    <Icon name={f.icon} size={16} color={f.color} />
                  </div>
                  <span style={{ fontSize: 14, color: "var(--text2)", fontWeight: 500 }}>{f.label}</span>
                  <div style={{ flex: 1, height: 1, background: `linear-gradient(90deg, ${f.color}30, transparent)`, marginLeft: 4 }} />
                </div>
              ))}
            </div>

            {/* Floating stat cards */}
            <div style={{ display: "flex", gap: 12 }}>
              {stats.map((s, i) => (
                <div key={i} className={s.float} style={{
                  background: "var(--card)", border: `1px solid ${s.color}25`,
                  borderRadius: 14, padding: "14px 20px", flex: 1,
                  position: "relative", overflow: "hidden",
                }}>
                  <div style={{ position: "absolute", inset: 0, background: `radial-gradient(circle at 80% 20%, ${s.color}10, transparent 60%)` }} />
                  <div style={{ fontSize: 22, fontWeight: 800, fontFamily: "Syne", color: s.color }}>{s.value}</div>
                  <div style={{ fontSize: 11, color: "var(--text3)", fontWeight: 600, marginTop: 2 }}>{s.label}</div>
                </div>
              ))}
            </div>
          </div>

          {/* ── RIGHT FORM PANEL ── */}
          <div style={{ width: 430, flexShrink: 0, animation: "slideRight 0.7s cubic-bezier(0.16,1,0.3,1) both" }}>

            {/* Outer glow ring */}
            <div style={{
              position: "absolute", inset: -2, borderRadius: 28,
              background: "linear-gradient(135deg, rgba(99,102,241,0.3), rgba(168,85,247,0.2), rgba(6,182,212,0.1))",
              filter: "blur(12px)", zIndex: -1, animation: "glow 4s ease-in-out infinite",
            }} />

            <div className="login-card-animated" style={{
              background: "linear-gradient(145deg, #161b27, #0d1117)",
              border: "1px solid #1f2937",
              borderRadius: 26, padding: 38,
              position: "relative", overflow: "hidden",
            }}>
              {/* Card inner shimmer */}
              <div style={{
                position: "absolute", top: 0, left: 0, right: 0, height: "1px",
                background: "linear-gradient(90deg, transparent, rgba(99,102,241,0.6), rgba(168,85,247,0.4), transparent)",
              }} />
              <div style={{
                position: "absolute", bottom: 0, left: 0, right: 0, height: "1px",
                background: "linear-gradient(90deg, transparent, rgba(6,182,212,0.2), transparent)",
              }} />

              {/* Card title */}
              <div style={{ marginBottom: 28, textAlign: "center" }}>
                <div style={{ fontSize: 22, fontWeight: 800, fontFamily: "Syne", marginBottom: 6 }}>
                  {mode === "login" ? "Welcome Back" : "Create Account"}
                </div>
                <div style={{ fontSize: 13, color: "var(--text3)" }}>
                  {mode === "login" ? "Sign in to your EduVerse account" : "Join EduVerse today"}
                </div>
              </div>

              {/* Tab switcher */}
              <div style={{ display: "flex", gap: 4, marginBottom: 28, background: "#0d1117", borderRadius: 13, padding: 5, position: "relative" }}>
                {/* Sliding pill */}
                <div style={{
                  position: "absolute", top: 5, bottom: 5,
                  width: "calc(50% - 7px)",
                  left: mode === "login" ? 5 : "calc(50% + 2px)",
                  background: "linear-gradient(135deg, #6366f1, #7c3aed)",
                  borderRadius: 9, transition: "left 0.3s cubic-bezier(0.34,1.56,0.64,1)",
                  boxShadow: "0 4px 14px rgba(99,102,241,0.35)",
                }} />
                {["login", "register"].map(m => (
                  <button key={m} onClick={() => { setMode(m); setErr(""); }} style={{
                    flex: 1, padding: "10px", border: "none", borderRadius: 9, cursor: "pointer",
                    fontWeight: 700, fontSize: 14, transition: "color 0.2s", fontFamily: "Syne",
                    background: "transparent", color: mode === m ? "white" : "var(--text3)",
                    position: "relative", zIndex: 1,
                  }}>{m === "login" ? "Sign In" : "Register"}</button>
                ))}
              </div>

              {/* Fields */}
              <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
                {mode === "register" && (
                  <div style={{ animation: "fadeIn 0.3s ease" }}>
                    <label style={{ fontSize: 11, color: "var(--text3)", fontWeight: 700, display: "block", marginBottom: 7, letterSpacing: "0.08em" }}>FULL NAME</label>
                    <div style={{ position: "relative" }}>
                      <input placeholder="Enter your full name" value={form.name}
                        onChange={e => setForm(f => ({ ...f, name: e.target.value }))}
                        onFocus={() => setFocusField("name")} onBlur={() => setFocusField(null)}
                        style={{ paddingLeft: 42, transition: "all 0.3s", borderColor: focusField === "name" ? "#6366f1" : undefined }}
                      />
                      <div style={{ position: "absolute", left: 13, top: "50%", transform: "translateY(-50%)", opacity: focusField === "name" ? 1 : 0.4, transition: "opacity 0.2s" }}>
                        <Icon name="teachers" size={15} color="#6366f1" />
                      </div>
                    </div>
                  </div>
                )}
                {[
                  { key: "email", label: "EMAIL ADDRESS", type: "email", placeholder: "your@email.com", icon: "bell" },
                  { key: "password", label: "PASSWORD", type: "password", placeholder: "Enter your password", icon: "settings" },
                ].map(({ key, label, type, placeholder, icon }) => (
                  <div key={key}>
                    <label style={{ fontSize: 11, color: "var(--text3)", fontWeight: 700, display: "block", marginBottom: 7, letterSpacing: "0.08em" }}>{label}</label>
                    <div style={{ position: "relative" }}>
                      <input type={type} placeholder={placeholder} value={form[key]}
                        onChange={e => setForm(f => ({ ...f, [key]: e.target.value }))}
                        onFocus={() => setFocusField(key)} onBlur={() => setFocusField(null)}
                        onKeyDown={e => e.key === "Enter" && handleSubmit()}
                        style={{
                          paddingLeft: 42,
                          borderColor: focusField === key ? "#6366f1" : undefined,
                          transition: "all 0.3s",
                        }}
                      />
                      <div style={{ position: "absolute", left: 13, top: "50%", transform: "translateY(-50%)", opacity: focusField === key ? 1 : 0.4, transition: "opacity 0.2s", color: "#6366f1" }}>
                        <Icon name={icon} size={15} color={focusField === key ? "#6366f1" : "var(--text3)"} />
                      </div>
                      {/* animated underline */}
                      <div style={{
                        position: "absolute", bottom: 0, left: "10%", right: "10%", height: "2px", borderRadius: "1px",
                        background: "linear-gradient(90deg, #6366f1, #a855f7)",
                        transform: focusField === key ? "scaleX(1)" : "scaleX(0)",
                        transition: "transform 0.3s cubic-bezier(0.34,1.56,0.64,1)",
                        transformOrigin: "center",
                      }} />
                    </div>
                  </div>
                ))}
                {mode === "register" && (
                  <div style={{ animation: "fadeIn 0.3s ease" }}>
                    <label style={{ fontSize: 11, color: "var(--text3)", fontWeight: 700, display: "block", marginBottom: 7, letterSpacing: "0.08em" }}>ROLE</label>
                    <select value={form.role} onChange={e => setForm(f => ({ ...f, role: e.target.value }))}>
                      <option value="student">Student</option>
                      <option value="teacher">Teacher</option>
                    </select>
                  </div>
                )}

                {/* Error */}
                {err && (
                  <div style={{
                    fontSize: 13, color: "#ef4444", padding: "10px 14px",
                    background: "rgba(239,68,68,0.08)", borderRadius: 10,
                    border: "1px solid rgba(239,68,68,0.25)",
                    display: "flex", alignItems: "center", gap: 8,
                    animation: "scaleIn 0.2s ease",
                  }}>
                    <Icon name="warning" size={14} color="#ef4444" />{err}
                  </div>
                )}

                {/* Submit button */}
                <button
                  className="btn btn-primary"
                  onClick={handleSubmit}
                  disabled={loading}
                  onMouseEnter={() => setBtnHover(true)}
                  onMouseLeave={() => setBtnHover(false)}
                  style={{
                    width: "100%", justifyContent: "center", padding: "15px", fontSize: 15,
                    marginTop: 6, borderRadius: 13, position: "relative", overflow: "hidden",
                    background: "linear-gradient(135deg, #6366f1, #7c3aed)",
                    boxShadow: btnHover ? "0 0 30px rgba(99,102,241,0.5), 0 8px 24px rgba(99,102,241,0.3)" : "0 4px 14px rgba(99,102,241,0.2)",
                    transform: btnHover ? "translateY(-2px)" : "translateY(0)",
                    transition: "all 0.25s cubic-bezier(0.34,1.56,0.64,1)",
                    fontFamily: "Syne", fontWeight: 700, letterSpacing: "0.02em",
                  }}
                >
                  {/* Shimmer on hover */}
                  {btnHover && (
                    <div style={{
                      position: "absolute", top: 0, bottom: 0, width: "60%",
                      background: "linear-gradient(90deg, transparent, rgba(255,255,255,0.2), transparent)",
                      animation: "shimmerSlide 0.7s ease forwards",
                    }} />
                  )}
                  {loading ? (
                    <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                      <div style={{ width: 18, height: 18, border: "2.5px solid rgba(255,255,255,0.4)", borderTopColor: "white", borderRadius: "50%", animation: "spin 0.7s linear infinite" }} />
                      <span>Authenticating…</span>
                    </div>
                  ) : (
                    <span>{mode === "login" ? "Sign In →" : "Create Account →"}</span>
                  )}
                </button>
              </div>

              {/* Divider */}
              <div style={{ display: "flex", alignItems: "center", gap: 12, marginTop: 24 }}>
                <div style={{ flex: 1, height: 1, background: "var(--border)" }} />
                <span style={{ fontSize: 11, color: "var(--text3)", fontWeight: 600, letterSpacing: "0.08em" }}>SECURE LOGIN</span>
                <div style={{ flex: 1, height: 1, background: "var(--border)" }} />
              </div>
              <div style={{ display: "flex", justifyContent: "center", gap: 20, marginTop: 18 }}>
                {["SSL Encrypted", "Role-Based Access", "Data Protected"].map((t, i) => (
                  <div key={i} style={{ display: "flex", alignItems: "center", gap: 5, fontSize: 11, color: "var(--text3)" }}>
                    <div style={{ width: 6, height: 6, borderRadius: "50%", background: "#10b981" }} />
                    {t}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

// ============================================================
// LAYOUT
// ============================================================
const Layout = ({ user, children, activePage, setActivePage, onLogout }) => {
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const getNavItems = () => {
    const base = [{ id: "dashboard", label: "Dashboard", icon: "dashboard" }];
    if (user.role === "admin") return [...base,
      { id: "students", label: "Students", icon: "students" },
      { id: "teachers", label: "Teachers", icon: "teachers" },
      { id: "attendance", label: "Attendance", icon: "attendance" },
      { id: "fees", label: "Fees & Payments", icon: "fees" },
      { id: "inventory", label: "Inventory", icon: "inventory" },
      { id: "reports", label: "Reports", icon: "chart" },
    ];
    if (user.role === "teacher") return [...base,
      { id: "students", label: "My Students", icon: "students" },
      { id: "attendance", label: "Attendance", icon: "attendance" },
      { id: "reports", label: "Reports", icon: "chart" },
    ];
    return [...base,
      { id: "attendance", label: "My Attendance", icon: "attendance" },
      { id: "fees", label: "My Fees", icon: "fees" },
      { id: "reports", label: "My Reports", icon: "chart" },
    ];
  };

  const navItems = getNavItems();
  const roleColors = { admin: "#6366f1", teacher: "#10b981", student: "#f59e0b" };

  const SidebarContent = () => (
    <div style={{ height: "100%", display: "flex", flexDirection: "column" }}>
      {/* Logo */}
      <div style={{ padding: "24px 20px", borderBottom: "1px solid var(--border)", display: "flex", alignItems: "center", gap: 12 }}>
        <div style={{
          width: 40, height: 40, borderRadius: 12, background: "linear-gradient(135deg, #6366f1, #a855f7)",
          display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0,
          boxShadow: "0 0 20px rgba(99,102,241,0.3)"
        }}>
          <Icon name="grad" size={20} color="white" />
        </div>
        {!collapsed && <div><div style={{ fontWeight: 800, fontSize: 16, fontFamily: "Syne" }}>EduVerse</div><div style={{ fontSize: 10, color: "var(--text3)" }}>Management System</div></div>}
      </div>

      {/* Nav */}
      <nav style={{ flex: 1, padding: "16px 10px", overflowY: "auto" }}>
        {navItems.map(item => (
          <div key={item.id} className={`sidebar-link ${activePage === item.id ? "active" : ""}`}
            onClick={() => { setActivePage(item.id); setMobileOpen(false); }}
            style={{ marginBottom: 2 }}
          >
            <div style={{ color: activePage === item.id ? "var(--primary)" : "var(--text3)", transition: "color 0.2s", flexShrink: 0 }}>
              <Icon name={item.icon} size={18} />
            </div>
            {!collapsed && <span>{item.label}</span>}
          </div>
        ))}
      </nav>

      {/* User */}
      <div style={{ padding: "16px 10px", borderTop: "1px solid var(--border)" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10, padding: "10px 14px", borderRadius: 10, background: "var(--card2)" }}>
          <div style={{
            width: 36, height: 36, borderRadius: 10, flexShrink: 0,
            background: `linear-gradient(135deg, ${roleColors[user.role]}, ${roleColors[user.role]}88)`,
            display: "flex", alignItems: "center", justifyContent: "center",
            fontSize: 12, fontWeight: 700, color: "white"
          }}>{user.avatar}</div>
          {!collapsed && (
            <div style={{ flex: 1, overflow: "hidden" }}>
              <div style={{ fontSize: 13, fontWeight: 600, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{user.name}</div>
              <div><span className={`badge badge-${user.role === "admin" ? "purple" : user.role === "teacher" ? "green" : "yellow"}`} style={{ fontSize: 10 }}>{user.role}</span></div>
            </div>
          )}
        </div>
        <button className="sidebar-link" style={{ width: "100%", marginTop: 4, background: "none", border: "none", cursor: "pointer" }} onClick={onLogout}>
          <Icon name="logout" size={18} color="var(--red)" />
          {!collapsed && <span style={{ color: "var(--red)" }}>Sign Out</span>}
        </button>
      </div>
    </div>
  );

  return (
    <div style={{ display: "flex", minHeight: "100vh" }}>
      {/* Sidebar desktop */}
      <div style={{
        width: collapsed ? 68 : 240, flexShrink: 0, background: "var(--bg2)",
        borderRight: "1px solid var(--border)", transition: "width 0.3s ease",
        position: "sticky", top: 0, height: "100vh", overflow: "hidden"
      }} className="hide-mobile">
        <SidebarContent />
      </div>

      {/* Mobile overlay */}
      {mobileOpen && (
        <div style={{ position: "fixed", inset: 0, zIndex: 200 }} onClick={() => setMobileOpen(false)}>
          <div style={{ position: "absolute", inset: 0, background: "rgba(0,0,0,0.7)" }} />
          <div style={{ position: "absolute", left: 0, top: 0, bottom: 0, width: 240, background: "var(--bg2)", borderRight: "1px solid var(--border)", zIndex: 1 }} onClick={e => e.stopPropagation()}>
            <SidebarContent />
          </div>
        </div>
      )}

      {/* Main */}
      <div style={{ flex: 1, display: "flex", flexDirection: "column", minWidth: 0 }}>
        {/* Topbar */}
        <div style={{
          height: 64, background: "var(--bg2)", borderBottom: "1px solid var(--border)",
          display: "flex", alignItems: "center", paddingInline: 24, gap: 16, position: "sticky", top: 0, zIndex: 100
        }}>
          <button onClick={() => setCollapsed(c => !c)} className="btn btn-ghost btn-icon hide-mobile" style={{ flexShrink: 0 }}>
            <svg width={16} height={16} fill="none" stroke="currentColor" viewBox="0 0 24 24"><line x1="3" y1="6" x2="21" y2="6" strokeWidth="2"/><line x1="3" y1="12" x2="21" y2="12" strokeWidth="2"/><line x1="3" y1="18" x2="21" y2="18" strokeWidth="2"/></svg>
          </button>
          <button onClick={() => setMobileOpen(true)} className="btn btn-ghost btn-icon" style={{ display: "none" }}>☰</button>
          <div style={{ flex: 1 }} />
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <div style={{ fontSize: 13, color: "var(--text2)" }} className="hide-mobile">
              {new Date().toLocaleDateString("en-IN", { weekday: "long", year: "numeric", month: "short", day: "numeric" })}
            </div>
            <div style={{ width: 1, height: 24, background: "var(--border)" }} className="hide-mobile" />
            <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
              <div style={{ width: 32, height: 32, borderRadius: 8, background: "linear-gradient(135deg, #6366f1, #a855f7)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 11, fontWeight: 700, color: "white" }}>{user.avatar}</div>
              <span style={{ fontSize: 14, fontWeight: 600 }} className="hide-mobile">{user.name}</span>
            </div>
          </div>
        </div>

        {/* Page content */}
        <div style={{ flex: 1, padding: 24, overflowY: "auto" }} className="page-enter">
          {children}
        </div>
      </div>
    </div>
  );
};

// ============================================================
// STAT CARD
// ============================================================
const StatCard = ({ label, value, icon, color, sub, delay = 0 }) => (
  <div className="stat-card" style={{ animation: `fadeIn 0.5s ease ${delay}s both` }}>
    <div style={{ position: "absolute", top: -20, right: -20, width: 100, height: 100, borderRadius: "50%", background: color, opacity: 0.06 }} />
    <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", marginBottom: 16 }}>
      <div style={{ width: 44, height: 44, borderRadius: 12, background: `${color}20`, display: "flex", alignItems: "center", justifyContent: "center" }}>
        <Icon name={icon} size={20} color={color} />
      </div>
    </div>
    <div style={{ fontSize: 30, fontWeight: 800, fontFamily: "Syne", color: "var(--text)", marginBottom: 4, animation: `countUp 0.5s ease ${delay + 0.2}s both` }}>{value}</div>
    <div style={{ fontSize: 13, color: "var(--text3)", marginBottom: sub ? 8 : 0 }}>{label}</div>
    {sub && <div style={{ fontSize: 11, color, fontWeight: 600 }}>{sub}</div>}
  </div>
);

// ============================================================
// ADMIN DASHBOARD
// ============================================================
const Dashboard = ({ user, students, attendance, inventory, fees }) => {
  const totalStudents = students.length;
  const activeStudents = students.filter(s => s.status === "active").length;
  const totalFees = students.reduce((a, s) => a + s.fees, 0);
  const paidFees = students.reduce((a, s) => a + s.feesPaid, 0);
  const pendingFees = totalFees - paidFees;
  const totalItems = inventory.reduce((a, i) => a + i.quantity, 0);

  const getAttendancePct = (rollNo) => {
    const rec = attendance[rollNo];
    if (!rec) return 0;
    const days = Object.keys(rec).length;
    const present = Object.values(rec).filter(Boolean).length;
    return days > 0 ? Math.round((present / days) * 100) : 0;
  };

  const depts = [...new Set(students.map(s => s.dept))];

  return (
    <div>
      <div style={{ marginBottom: 28 }}>
        <h2 style={{ fontSize: 26, fontWeight: 800, marginBottom: 4 }}>
          {user.role === "admin" ? "Admin Dashboard" : user.role === "teacher" ? "Teacher Dashboard" : "Student Dashboard"}
        </h2>
        <p style={{ color: "var(--text3)", fontSize: 14 }}>Welcome back, {user.name} 👋</p>
      </div>

      {user.role === "admin" && (
        <>
          <div className="grid-4" style={{ marginBottom: 24 }}>
            <StatCard label="Total Students" value={totalStudents} icon="students" color="#6366f1" sub={`${activeStudents} active`} delay={0} />
            <StatCard label="Fees Collected" value={`₹${(paidFees/1000).toFixed(0)}K`} icon="fees" color="#10b981" sub={`₹${(pendingFees/1000).toFixed(0)}K pending`} delay={0.1} />
            <StatCard label="Inventory Items" value={totalItems} icon="inventory" color="#f59e0b" sub={`${inventory.length} categories`} delay={0.2} />
            <StatCard label="Departments" value={depts.length} icon="book" color="#a855f7" sub="Active depts" delay={0.3} />
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20, marginBottom: 24 }}>
            {/* Attendance overview */}
            <div className="card" style={{ animation: "fadeIn 0.5s ease 0.4s both" }}>
              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 20 }}>
                <h3 style={{ fontSize: 16, fontWeight: 700 }}>Attendance Overview</h3>
                <span className="badge badge-blue">This Week</span>
              </div>
              <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
                {students.map(s => {
                  const pct = getAttendancePct(s.rollNo);
                  return (
                    <div key={s.id}>
                      <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 6 }}>
                        <span style={{ fontSize: 13, fontWeight: 500 }}>{s.name}</span>
                        <span style={{ fontSize: 13, fontWeight: 700, color: pct >= 75 ? "var(--green)" : "var(--red)" }}>{pct}%</span>
                      </div>
                      <div className="progress-bar">
                        <div className="progress-fill" style={{ width: `${pct}%`, background: pct >= 75 ? "linear-gradient(90deg, #10b981, #34d399)" : "linear-gradient(90deg, #ef4444, #f87171)" }} />
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Fee collection */}
            <div className="card" style={{ animation: "fadeIn 0.5s ease 0.5s both" }}>
              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 20 }}>
                <h3 style={{ fontSize: 16, fontWeight: 700 }}>Fee Collection</h3>
                <span className="badge badge-green">2024-25</span>
              </div>
              <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
                {students.map(s => {
                  const pct = Math.round((s.feesPaid / s.fees) * 100);
                  return (
                    <div key={s.id}>
                      <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 6 }}>
                        <span style={{ fontSize: 13, fontWeight: 500 }}>{s.name}</span>
                        <span style={{ fontSize: 13, color: "var(--text3)" }}>₹{(s.feesPaid/1000).toFixed(0)}K / ₹{(s.fees/1000).toFixed(0)}K</span>
                      </div>
                      <div className="progress-bar">
                        <div className="progress-fill" style={{ width: `${pct}%`, background: "linear-gradient(90deg, #6366f1, #a855f7)" }} />
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Recent Inventory Alerts */}
          <div className="card" style={{ animation: "fadeIn 0.5s ease 0.6s both" }}>
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 20 }}>
              <h3 style={{ fontSize: 16, fontWeight: 700 }}>Inventory Status</h3>
              <span className="badge badge-yellow">Live</span>
            </div>
            <div style={{ overflowX: "auto" }}>
              <table>
                <thead><tr><th>Item</th><th>Category</th><th>Total</th><th>Available</th><th>Status</th></tr></thead>
                <tbody>
                  {inventory.map(item => {
                    const pct = Math.round((item.available / item.quantity) * 100);
                    return (
                      <tr key={item.id}>
                        <td style={{ fontWeight: 600 }}>{item.name}</td>
                        <td><span className="badge badge-purple">{item.category}</span></td>
                        <td>{item.quantity}</td>
                        <td>{item.available}</td>
                        <td><span className={`badge ${pct > 60 ? "badge-green" : pct > 30 ? "badge-yellow" : "badge-red"}`}>{pct > 60 ? "Available" : pct > 30 ? "Limited" : "Low"}</span></td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        </>
      )}

      {user.role === "student" && (
        <div>
          <div className="grid-3" style={{ marginBottom: 24 }}>
            <StatCard label="Attendance" value={`${getAttendancePct(user.rollNo || "CS2024001")}%`} icon="attendance" color="#10b981" delay={0} />
            <StatCard label="Fees Paid" value={`₹${((students.find(s=>s.rollNo===user.rollNo)?.feesPaid||0)/1000).toFixed(0)}K`} icon="fees" color="#6366f1" delay={0.1} />
            <StatCard label="Semester" value={students.find(s=>s.rollNo===user.rollNo)?.semester || 1} icon="book" color="#f59e0b" delay={0.2} />
          </div>
          <div className="card">
            <h3 style={{ fontSize: 16, fontWeight: 700, marginBottom: 16 }}>Recent Attendance</h3>
            <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
              {Object.entries(attendance[user.rollNo || "CS2024001"] || {}).map(([date, present]) => (
                <div key={date} style={{
                  padding: "6px 12px", borderRadius: 8, fontSize: 12, fontWeight: 600,
                  background: present ? "rgba(16,185,129,0.15)" : "rgba(239,68,68,0.15)",
                  color: present ? "#10b981" : "#ef4444", border: `1px solid ${present ? "rgba(16,185,129,0.3)" : "rgba(239,68,68,0.3)"}`
                }}>{new Date(date).toLocaleDateString("en-IN", { day: "2-digit", month: "short" })} {present ? "✓" : "✗"}</div>
              ))}
            </div>
          </div>
        </div>
      )}

      {user.role === "teacher" && (
        <div>
          <div className="grid-3" style={{ marginBottom: 24 }}>
            <StatCard label="Total Students" value={students.length} icon="students" color="#6366f1" delay={0} />
            <StatCard label="Avg Attendance" value={`${Math.round(students.reduce((a,s) => a + getAttendancePct(s.rollNo), 0) / students.length)}%`} icon="attendance" color="#10b981" delay={0.1} />
            <StatCard label="Low Attendance" value={students.filter(s => getAttendancePct(s.rollNo) < 75).length} icon="warning" color="#ef4444" delay={0.2} />
          </div>
        </div>
      )}
    </div>
  );
};

// ============================================================
// STUDENT CRUD
// ============================================================
const StudentsPage = ({ students, setStudents, userRole }) => {
  const [search, setSearch] = useState("");
  const [modal, setModal] = useState(null); // null | "add" | "edit" | "view" | "delete"
  const [selected, setSelected] = useState(null);
  const [form, setForm] = useState({});
  const [filter, setFilter] = useState("all");

  const depts = [...new Set(students.map(s => s.dept))];
  const filtered = students.filter(s =>
    (filter === "all" || s.dept === filter) &&
    (s.name.toLowerCase().includes(search.toLowerCase()) || s.rollNo.includes(search) || s.email.includes(search))
  );

  const openAdd = () => { setForm({ name: "", rollNo: "", email: "", dept: "Computer Science", semester: 1, phone: "", dob: "", address: "", fees: 75000, feesPaid: 0, status: "active" }); setModal("add"); };
  const openEdit = (s) => { setSelected(s); setForm({ ...s }); setModal("edit"); };
  const openView = (s) => { setSelected(s); setModal("view"); };
  const openDelete = (s) => { setSelected(s); setModal("delete"); };

  const handleSave = () => {
    if (modal === "add") {
      const newS = { ...form, id: Date.now(), avatar: form.name.split(" ").map(n => n[0]).join("").slice(0, 2).toUpperCase(), joinDate: new Date().toISOString().split("T")[0] };
      setStudents(prev => [...prev, newS]);
      notify("Student added successfully!");
    } else {
      setStudents(prev => prev.map(s => s.id === selected.id ? { ...s, ...form } : s));
      notify("Student updated successfully!");
    }
    setModal(null);
  };

  const handleDelete = () => { setStudents(prev => prev.filter(s => s.id !== selected.id)); notify("Student deleted.", "error"); setModal(null); };

  const feeColor = (s) => { const p = s.feesPaid / s.fees * 100; return p >= 100 ? "badge-green" : p >= 50 ? "badge-yellow" : "badge-red"; };

  return (
    <div>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 24, flexWrap: "wrap", gap: 12 }}>
        <div>
          <h2 style={{ fontSize: 24, fontWeight: 800 }}>Students</h2>
          <p style={{ color: "var(--text3)", fontSize: 13 }}>{filtered.length} students found</p>
        </div>
        <div style={{ display: "flex", gap: 10 }}>
          {(userRole === "admin" || userRole === "teacher") && (
            <button className="btn btn-primary" onClick={openAdd}><Icon name="plus" size={15} />Add Student</button>
          )}
        </div>
      </div>

      {/* Filters */}
      <div style={{ display: "flex", gap: 10, marginBottom: 20, flexWrap: "wrap" }}>
        <div style={{ position: "relative", flex: 1, minWidth: 200 }}>
          <Icon name="search" size={15} color="var(--text3)" />
          <input placeholder="Search students..." value={search} onChange={e => setSearch(e.target.value)}
            style={{ paddingLeft: 36 }} />
          <div style={{ position: "absolute", left: 12, top: "50%", transform: "translateY(-50%)", pointerEvents: "none" }}>
            <Icon name="search" size={15} color="var(--text3)" />
          </div>
        </div>
        <div style={{ display: "flex", gap: 6 }}>
          {["all", ...depts].map(d => (
            <button key={d} onClick={() => setFilter(d)} style={{
              padding: "8px 14px", borderRadius: 8, border: "1px solid var(--border)", cursor: "pointer",
              fontSize: 12, fontWeight: 600, transition: "all 0.2s", fontFamily: "DM Sans",
              background: filter === d ? "var(--primary)" : "var(--card)", color: filter === d ? "white" : "var(--text3)"
            }}>{d === "all" ? "All" : d}</button>
          ))}
        </div>
      </div>

      <div className="card" style={{ padding: 0, overflow: "hidden" }}>
        <div style={{ overflowX: "auto" }}>
          <table>
            <thead><tr><th>Student</th><th>Roll No</th><th>Department</th><th>Semester</th><th>Fees Status</th><th>Status</th><th>Actions</th></tr></thead>
            <tbody>
              {filtered.map((s, i) => (
                <tr key={s.id} style={{ animation: `fadeIn 0.3s ease ${i * 0.05}s both` }}>
                  <td>
                    <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                      <div style={{ width: 36, height: 36, borderRadius: 10, background: "linear-gradient(135deg, #6366f1, #a855f7)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 12, fontWeight: 700, color: "white", flexShrink: 0 }}>{s.avatar}</div>
                      <div><div style={{ fontWeight: 600, fontSize: 14 }}>{s.name}</div><div style={{ fontSize: 11, color: "var(--text3)" }}>{s.email}</div></div>
                    </div>
                  </td>
                  <td><code style={{ background: "var(--bg2)", padding: "3px 8px", borderRadius: 6, fontSize: 12 }}>{s.rollNo}</code></td>
                  <td><span className="badge badge-blue">{s.dept}</span></td>
                  <td style={{ color: "var(--text2)" }}>Sem {s.semester}</td>
                  <td>
                    <span className={`badge ${feeColor(s)}`}>
                      {Math.round(s.feesPaid / s.fees * 100)}% paid
                    </span>
                  </td>
                  <td><span className={`badge ${s.status === "active" ? "badge-green" : "badge-red"}`}>{s.status}</span></td>
                  <td>
                    <div style={{ display: "flex", gap: 6 }}>
                      <button className="btn btn-ghost btn-icon btn-sm" onClick={() => openView(s)} title="View"><Icon name="eye" size={13} /></button>
                      {(userRole === "admin" || userRole === "teacher") && (
                        <button className="btn btn-ghost btn-icon btn-sm" onClick={() => openEdit(s)} title="Edit"><Icon name="edit" size={13} /></button>
                      )}
                      {userRole === "admin" && (
                        <button className="btn btn-ghost btn-icon btn-sm" onClick={() => openDelete(s)} title="Delete" style={{ color: "var(--red)" }}><Icon name="trash" size={13} /></button>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Modal */}
      {modal && modal !== "delete" && modal !== "view" && (
        <div className="modal-overlay" onClick={() => setModal(null)}>
          <div className="modal" onClick={e => e.stopPropagation()}>
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 24 }}>
              <h3 style={{ fontSize: 18, fontWeight: 700 }}>{modal === "add" ? "Add New Student" : "Edit Student"}</h3>
              <button className="btn btn-ghost btn-icon" onClick={() => setModal(null)}><Icon name="close" size={16} /></button>
            </div>
            <div className="grid-2" style={{ gap: 14 }}>
              {[["Full Name", "name", "text"], ["Roll Number", "rollNo", "text"], ["Email", "email", "email"], ["Phone", "phone", "text"], ["Date of Birth", "dob", "date"], ["Address", "address", "text"]].map(([label, key, type]) => (
                <div key={key}>
                  <label style={{ fontSize: 12, color: "var(--text3)", fontWeight: 600, display: "block", marginBottom: 6 }}>{label.toUpperCase()}</label>
                  <input type={type} value={form[key] || ""} onChange={e => setForm(f => ({ ...f, [key]: e.target.value }))} placeholder={label} />
                </div>
              ))}
              <div>
                <label style={{ fontSize: 12, color: "var(--text3)", fontWeight: 600, display: "block", marginBottom: 6 }}>DEPARTMENT</label>
                <select value={form.dept} onChange={e => setForm(f => ({ ...f, dept: e.target.value }))}>
                  {["Computer Science", "Electronics", "Mechanical", "Civil", "Chemical"].map(d => <option key={d}>{d}</option>)}
                </select>
              </div>
              <div>
                <label style={{ fontSize: 12, color: "var(--text3)", fontWeight: 600, display: "block", marginBottom: 6 }}>SEMESTER</label>
                <select value={form.semester} onChange={e => setForm(f => ({ ...f, semester: parseInt(e.target.value) }))}>
                  {[1,2,3,4,5,6,7,8].map(s => <option key={s} value={s}>Semester {s}</option>)}
                </select>
              </div>
              <div>
                <label style={{ fontSize: 12, color: "var(--text3)", fontWeight: 600, display: "block", marginBottom: 6 }}>STATUS</label>
                <select value={form.status} onChange={e => setForm(f => ({ ...f, status: e.target.value }))}>
                  <option value="active">Active</option>
                  <option value="inactive">Inactive</option>
                </select>
              </div>
              <div>
                <label style={{ fontSize: 12, color: "var(--text3)", fontWeight: 600, display: "block", marginBottom: 6 }}>TOTAL FEES (₹)</label>
                <input type="number" value={form.fees} onChange={e => setForm(f => ({ ...f, fees: parseInt(e.target.value) }))} />
              </div>
              <div>
                <label style={{ fontSize: 12, color: "var(--text3)", fontWeight: 600, display: "block", marginBottom: 6 }}>FEES PAID (₹)</label>
                <input type="number" value={form.feesPaid} onChange={e => setForm(f => ({ ...f, feesPaid: parseInt(e.target.value) }))} />
              </div>
            </div>
            <div style={{ display: "flex", gap: 10, marginTop: 24, justifyContent: "flex-end" }}>
              <button className="btn btn-ghost" onClick={() => setModal(null)}>Cancel</button>
              <button className="btn btn-primary" onClick={handleSave}><Icon name="check" size={14} />{modal === "add" ? "Add Student" : "Save Changes"}</button>
            </div>
          </div>
        </div>
      )}

      {/* View Modal */}
      {modal === "view" && selected && (
        <div className="modal-overlay" onClick={() => setModal(null)}>
          <div className="modal" onClick={e => e.stopPropagation()}>
            <div style={{ display: "flex", alignItems: "center", gap: 16, marginBottom: 24 }}>
              <div style={{ width: 64, height: 64, borderRadius: 16, background: "linear-gradient(135deg, #6366f1, #a855f7)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 22, fontWeight: 700, color: "white" }}>{selected.avatar}</div>
              <div>
                <h3 style={{ fontSize: 20, fontWeight: 800 }}>{selected.name}</h3>
                <div style={{ display: "flex", gap: 8, marginTop: 4 }}>
                  <span className="badge badge-blue">{selected.dept}</span>
                  <span className={`badge ${selected.status === "active" ? "badge-green" : "badge-red"}`}>{selected.status}</span>
                </div>
              </div>
              <button className="btn btn-ghost btn-icon" style={{ marginLeft: "auto" }} onClick={() => setModal(null)}><Icon name="close" size={16} /></button>
            </div>
            <div className="grid-2" style={{ gap: 14 }}>
              {[["Roll No", selected.rollNo], ["Email", selected.email], ["Phone", selected.phone], ["DOB", selected.dob], ["Semester", `Sem ${selected.semester}`], ["Join Date", selected.joinDate], ["Address", selected.address], ["Fees Paid", `₹${selected.feesPaid.toLocaleString()} / ₹${selected.fees.toLocaleString()}`]].map(([k, v]) => (
                <div key={k} style={{ background: "var(--bg2)", borderRadius: 10, padding: 12 }}>
                  <div style={{ fontSize: 11, color: "var(--text3)", fontWeight: 600, marginBottom: 4 }}>{k}</div>
                  <div style={{ fontSize: 14, fontWeight: 500 }}>{v}</div>
                </div>
              ))}
            </div>
            <div style={{ marginTop: 16 }}>
              <div className="progress-bar" style={{ height: 8, marginTop: 8 }}>
                <div className="progress-fill" style={{ width: `${Math.round(selected.feesPaid/selected.fees*100)}%`, background: "linear-gradient(90deg, #6366f1, #a855f7)" }} />
              </div>
              <div style={{ display: "flex", justifyContent: "space-between", marginTop: 6, fontSize: 12, color: "var(--text3)" }}>
                <span>Fees: {Math.round(selected.feesPaid/selected.fees*100)}% paid</span>
                <span>Pending: ₹{(selected.fees - selected.feesPaid).toLocaleString()}</span>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Delete modal */}
      {modal === "delete" && (
        <div className="modal-overlay" onClick={() => setModal(null)}>
          <div className="modal" style={{ maxWidth: 400, textAlign: "center" }} onClick={e => e.stopPropagation()}>
            <div style={{ width: 64, height: 64, borderRadius: "50%", background: "rgba(239,68,68,0.15)", display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 16px" }}>
              <Icon name="trash" size={28} color="#ef4444" />
            </div>
            <h3 style={{ fontSize: 18, fontWeight: 700, marginBottom: 8 }}>Delete Student</h3>
            <p style={{ color: "var(--text3)", fontSize: 14, marginBottom: 24 }}>Are you sure you want to delete <strong>{selected?.name}</strong>? This action cannot be undone.</p>
            <div style={{ display: "flex", gap: 10, justifyContent: "center" }}>
              <button className="btn btn-ghost" onClick={() => setModal(null)}>Cancel</button>
              <button className="btn btn-danger" onClick={handleDelete}><Icon name="trash" size={14} />Delete</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

// ============================================================
// ATTENDANCE PAGE
// ============================================================
const AttendancePage = ({ students, attendance, setAttendance, userRole, currentUser }) => {
  const [selectedDate, setSelectedDate] = useState(Object.keys(INITIAL_ATTENDANCE["CS2024001"] || {})[0] || new Date().toISOString().split("T")[0]);
  const [editMode, setEditMode] = useState(false);
  const [tempAtt, setTempAtt] = useState({});

  const relevantStudents = userRole === "student"
    ? students.filter(s => s.rollNo === currentUser.rollNo)
    : students;

  const getAttendanceForDate = (rollNo, date) => attendance[rollNo]?.[date];
  const getOverall = (rollNo) => {
    const rec = attendance[rollNo];
    if (!rec) return 0;
    const total = Object.keys(rec).length;
    const present = Object.values(rec).filter(Boolean).length;
    return total > 0 ? Math.round((present / total) * 100) : 0;
  };

  const startEdit = () => {
    const init = {};
    relevantStudents.forEach(s => { init[s.rollNo] = getAttendanceForDate(s.rollNo, selectedDate) ?? false; });
    setTempAtt(init);
    setEditMode(true);
  };

  const saveAttendance = () => {
    const updated = { ...attendance };
    Object.entries(tempAtt).forEach(([rollNo, val]) => {
      if (!updated[rollNo]) updated[rollNo] = {};
      updated[rollNo][selectedDate] = val;
    });
    setAttendance(updated);
    setEditMode(false);
    notify("Attendance saved!");
  };

  const allDates = [...new Set(Object.values(attendance).flatMap(r => Object.keys(r)))].sort();

  return (
    <div>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 24, flexWrap: "wrap", gap: 12 }}>
        <div>
          <h2 style={{ fontSize: 24, fontWeight: 800 }}>Attendance Tracking</h2>
          <p style={{ color: "var(--text3)", fontSize: 13 }}>Monitor and update student attendance</p>
        </div>
        {(userRole === "admin" || userRole === "teacher") && (
          editMode ? (
            <div style={{ display: "flex", gap: 10 }}>
              <button className="btn btn-ghost" onClick={() => setEditMode(false)}>Cancel</button>
              <button className="btn btn-success" onClick={saveAttendance}><Icon name="check" size={14} />Save Attendance</button>
            </div>
          ) : (
            <button className="btn btn-primary" onClick={startEdit}><Icon name="edit" size={14} />Mark Attendance</button>
          )
        )}
      </div>

      {/* Date selector */}
      <div style={{ display: "flex", gap: 8, marginBottom: 24, flexWrap: "wrap", alignItems: "center" }}>
        <div style={{ fontSize: 13, color: "var(--text3)", fontWeight: 600, marginRight: 4 }}>Date:</div>
        {editMode ? (
          <input type="date" value={selectedDate} onChange={e => setSelectedDate(e.target.value)} style={{ width: "auto" }} />
        ) : (
          allDates.map(d => (
            <button key={d} onClick={() => setSelectedDate(d)} style={{
              padding: "6px 12px", borderRadius: 8, border: "1px solid var(--border)", cursor: "pointer",
              fontSize: 12, fontWeight: 600, transition: "all 0.2s", fontFamily: "DM Sans",
              background: selectedDate === d ? "var(--primary)" : "var(--card)", color: selectedDate === d ? "white" : "var(--text3)"
            }}>{new Date(d).toLocaleDateString("en-IN", { day: "2-digit", month: "short" })}</button>
          ))
        )}
      </div>

      <div className="card" style={{ padding: 0, overflow: "hidden", marginBottom: 24 }}>
        <div style={{ overflowX: "auto" }}>
          <table>
            <thead>
              <tr>
                <th>Student</th>
                <th>Roll No</th>
                <th>Dept</th>
                {editMode ? <th>Mark</th> : <th>{new Date(selectedDate).toLocaleDateString("en-IN", { day: "2-digit", month: "short" })}</th>}
                <th>Overall %</th>
                <th>Streak</th>
              </tr>
            </thead>
            <tbody>
              {relevantStudents.map((s, i) => {
                const present = editMode ? tempAtt[s.rollNo] : getAttendanceForDate(s.rollNo, selectedDate);
                const pct = getOverall(s.rollNo);
                const streak = Object.values(attendance[s.rollNo] || {}).reverse().findIndex(v => !v);
                return (
                  <tr key={s.id} style={{ animation: `fadeIn 0.3s ease ${i * 0.05}s both` }}>
                    <td>
                      <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                        <div style={{ width: 32, height: 32, borderRadius: 8, background: "linear-gradient(135deg, #6366f1, #a855f7)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 11, fontWeight: 700, color: "white" }}>{s.avatar}</div>
                        <span style={{ fontWeight: 600 }}>{s.name}</span>
                      </div>
                    </td>
                    <td><code style={{ background: "var(--bg2)", padding: "3px 8px", borderRadius: 6, fontSize: 12 }}>{s.rollNo}</code></td>
                    <td><span className="badge badge-blue" style={{ fontSize: 10 }}>{s.dept.split(" ")[0]}</span></td>
                    <td>
                      {editMode ? (
                        <div style={{ display: "flex", gap: 8 }}>
                          <button onClick={() => setTempAtt(t => ({ ...t, [s.rollNo]: true }))} style={{
                            padding: "6px 14px", borderRadius: 8, border: "none", cursor: "pointer", fontWeight: 600, fontSize: 12,
                            background: tempAtt[s.rollNo] ? "rgba(16,185,129,0.2)" : "var(--bg2)",
                            color: tempAtt[s.rollNo] ? "#10b981" : "var(--text3)",
                            border: `1px solid ${tempAtt[s.rollNo] ? "#10b981" : "var(--border)"}`,
                            transition: "all 0.2s"
                          }}>✓ Present</button>
                          <button onClick={() => setTempAtt(t => ({ ...t, [s.rollNo]: false }))} style={{
                            padding: "6px 14px", borderRadius: 8, border: "none", cursor: "pointer", fontWeight: 600, fontSize: 12,
                            background: tempAtt[s.rollNo] === false ? "rgba(239,68,68,0.2)" : "var(--bg2)",
                            color: tempAtt[s.rollNo] === false ? "#ef4444" : "var(--text3)",
                            border: `1px solid ${tempAtt[s.rollNo] === false ? "#ef4444" : "var(--border)"}`,
                            transition: "all 0.2s"
                          }}>✗ Absent</button>
                        </div>
                      ) : (
                        present === undefined ? <span style={{ color: "var(--text3)", fontSize: 12 }}>—</span> :
                        <span className={`badge ${present ? "badge-green" : "badge-red"}`}>{present ? "✓ Present" : "✗ Absent"}</span>
                      )}
                    </td>
                    <td>
                      <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                        <div className="progress-bar" style={{ width: 60, height: 6 }}>
                          <div className="progress-fill" style={{ width: `${pct}%`, background: pct >= 75 ? "#10b981" : "#ef4444" }} />
                        </div>
                        <span style={{ fontSize: 12, fontWeight: 700, color: pct >= 75 ? "#10b981" : "#ef4444" }}>{pct}%</span>
                      </div>
                    </td>
                    <td>
                      <span style={{ fontSize: 13, fontWeight: 600, color: "var(--accent)" }}>{streak < 0 ? Object.values(attendance[s.rollNo]||{}).length : streak}🔥</span>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* Summary cards */}
      {(userRole === "admin" || userRole === "teacher") && (
        <div className="grid-3">
          {[
            { label: "Present Today", value: relevantStudents.filter(s => getAttendanceForDate(s.rollNo, selectedDate) === true).length, color: "#10b981" },
            { label: "Absent Today", value: relevantStudents.filter(s => getAttendanceForDate(s.rollNo, selectedDate) === false).length, color: "#ef4444" },
            { label: "Low Attendance (<75%)", value: relevantStudents.filter(s => getOverall(s.rollNo) < 75).length, color: "#f59e0b" },
          ].map((c, i) => (
            <div key={i} className="stat-card" style={{ textAlign: "center" }}>
              <div style={{ fontSize: 36, fontWeight: 800, color: c.color, fontFamily: "Syne" }}>{c.value}</div>
              <div style={{ fontSize: 13, color: "var(--text3)", marginTop: 4 }}>{c.label}</div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

// ============================================================
// FEES PAGE
// ============================================================
const FeesPage = ({ students, setStudents, fees, setFees, userRole, currentUser }) => {
  const [modal, setModal] = useState(false);
  const [form, setForm] = useState({ studentId: "", amount: "", method: "Online", date: new Date().toISOString().split("T")[0] });
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("all");

  const relevantStudents = userRole === "student" ? students.filter(s => s.rollNo === currentUser.rollNo) : students;
  const filteredPayments = fees.filter(f =>
    (userRole === "student" ? f.studentId === currentUser.rollNo : true) &&
    f.studentName.toLowerCase().includes(search.toLowerCase())
  ).filter(f => filter === "all" || (filter === "paid" && f.status === "Paid") || (filter === "pending" && f.status === "Pending"));

  const handleAddPayment = () => {
    const student = students.find(s => s.rollNo === form.studentId);
    if (!student) { notify("Student not found", "error"); return; }
    const payment = { id: Date.now(), studentId: form.studentId, studentName: student.name, amount: parseInt(form.amount), date: form.date, method: form.method, status: "Paid", receipt: "RCP" + Date.now() };
    setFees(prev => [...prev, payment]);
    setStudents(prev => prev.map(s => s.rollNo === form.studentId ? { ...s, feesPaid: s.feesPaid + parseInt(form.amount) } : s));
    notify("Payment recorded successfully!");
    setModal(false);
    setForm({ studentId: "", amount: "", method: "Online", date: new Date().toISOString().split("T")[0] });
  };

  const totalCollected = fees.reduce((a, f) => a + f.amount, 0);
  const totalPending = students.reduce((a, s) => a + (s.fees - s.feesPaid), 0);

  return (
    <div>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 24, flexWrap: "wrap", gap: 12 }}>
        <div>
          <h2 style={{ fontSize: 24, fontWeight: 800 }}>Fees & Payments</h2>
          <p style={{ color: "var(--text3)", fontSize: 13 }}>Track and manage fee payments</p>
        </div>
        {userRole === "admin" && (
          <button className="btn btn-primary" onClick={() => setModal(true)}><Icon name="plus" size={14} />Record Payment</button>
        )}
      </div>

      {userRole === "admin" && (
        <div className="grid-4" style={{ marginBottom: 24 }}>
          <StatCard label="Total Collected" value={`₹${(totalCollected/1000).toFixed(0)}K`} icon="fees" color="#10b981" delay={0} />
          <StatCard label="Total Pending" value={`₹${(totalPending/1000).toFixed(0)}K`} icon="warning" color="#ef4444" delay={0.1} />
          <StatCard label="Fully Paid" value={students.filter(s => s.feesPaid >= s.fees).length} icon="check" color="#6366f1" delay={0.2} />
          <StatCard label="Defaulters" value={students.filter(s => s.feesPaid === 0).length} icon="warning" color="#f59e0b" delay={0.3} />
        </div>
      )}

      {/* Student fee status */}
      {userRole === "admin" && (
        <div className="card" style={{ marginBottom: 24 }}>
          <h3 style={{ fontSize: 16, fontWeight: 700, marginBottom: 20 }}>Student Fee Summary</h3>
          <div style={{ overflowX: "auto" }}>
            <table>
              <thead><tr><th>Student</th><th>Total Fees</th><th>Paid</th><th>Pending</th><th>Progress</th><th>Status</th></tr></thead>
              <tbody>
                {relevantStudents.map(s => {
                  const pct = Math.round(s.feesPaid / s.fees * 100);
                  return (
                    <tr key={s.id}>
                      <td>
                        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                          <div style={{ width: 32, height: 32, borderRadius: 8, background: "linear-gradient(135deg, #6366f1, #a855f7)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 11, fontWeight: 700, color: "white" }}>{s.avatar}</div>
                          <div><div style={{ fontWeight: 600, fontSize: 13 }}>{s.name}</div><div style={{ fontSize: 11, color: "var(--text3)" }}>{s.rollNo}</div></div>
                        </div>
                      </td>
                      <td style={{ fontWeight: 600 }}>₹{s.fees.toLocaleString()}</td>
                      <td style={{ color: "#10b981", fontWeight: 600 }}>₹{s.feesPaid.toLocaleString()}</td>
                      <td style={{ color: s.fees - s.feesPaid > 0 ? "#ef4444" : "var(--text3)", fontWeight: 600 }}>₹{(s.fees - s.feesPaid).toLocaleString()}</td>
                      <td style={{ minWidth: 120 }}>
                        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                          <div className="progress-bar" style={{ flex: 1, height: 6 }}>
                            <div className="progress-fill" style={{ width: `${pct}%`, background: pct >= 100 ? "#10b981" : pct >= 50 ? "#6366f1" : "#ef4444" }} />
                          </div>
                          <span style={{ fontSize: 11, fontWeight: 700, minWidth: 28 }}>{pct}%</span>
                        </div>
                      </td>
                      <td><span className={`badge ${pct >= 100 ? "badge-green" : pct >= 50 ? "badge-yellow" : "badge-red"}`}>{pct >= 100 ? "Cleared" : pct >= 50 ? "Partial" : "Due"}</span></td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Payment history */}
      <div className="card" style={{ padding: 0, overflow: "hidden" }}>
        <div style={{ padding: "20px 24px 0", display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: 10 }}>
          <h3 style={{ fontSize: 16, fontWeight: 700 }}>Payment History</h3>
          <div style={{ position: "relative" }}>
            <div style={{ position: "absolute", left: 10, top: "50%", transform: "translateY(-50%)", pointerEvents: "none" }}><Icon name="search" size={14} color="var(--text3)" /></div>
            <input placeholder="Search..." value={search} onChange={e => setSearch(e.target.value)} style={{ paddingLeft: 32, width: 200 }} />
          </div>
        </div>
        <div style={{ padding: "16px 24px", display: "flex", gap: 6 }}>
          {["all", "paid", "pending"].map(f => (
            <button key={f} onClick={() => setFilter(f)} style={{
              padding: "5px 12px", borderRadius: 6, border: "1px solid var(--border)", cursor: "pointer", fontSize: 12, fontWeight: 600, fontFamily: "DM Sans", transition: "all 0.2s",
              background: filter === f ? "var(--primary)" : "transparent", color: filter === f ? "white" : "var(--text3)"
            }}>{f.charAt(0).toUpperCase() + f.slice(1)}</button>
          ))}
        </div>
        <div style={{ overflowX: "auto" }}>
          <table>
            <thead><tr><th>Receipt</th><th>Student</th><th>Amount</th><th>Date</th><th>Method</th><th>Status</th></tr></thead>
            <tbody>
              {filteredPayments.map((p, i) => (
                <tr key={p.id} style={{ animation: `fadeIn 0.3s ease ${i * 0.05}s both` }}>
                  <td><code style={{ background: "var(--bg2)", padding: "3px 8px", borderRadius: 6, fontSize: 12 }}>{p.receipt}</code></td>
                  <td style={{ fontWeight: 600 }}>{p.studentName}</td>
                  <td style={{ fontWeight: 700, color: "#10b981" }}>₹{p.amount.toLocaleString()}</td>
                  <td style={{ color: "var(--text2)" }}>{new Date(p.date).toLocaleDateString("en-IN")}</td>
                  <td><span className="badge badge-blue">{p.method}</span></td>
                  <td><span className="badge badge-green">{p.status}</span></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {modal && (
        <div className="modal-overlay" onClick={() => setModal(false)}>
          <div className="modal" onClick={e => e.stopPropagation()}>
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 24 }}>
              <h3 style={{ fontSize: 18, fontWeight: 700 }}>Record Payment</h3>
              <button className="btn btn-ghost btn-icon" onClick={() => setModal(false)}><Icon name="close" size={16} /></button>
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
              <div>
                <label style={{ fontSize: 12, color: "var(--text3)", fontWeight: 600, display: "block", marginBottom: 6 }}>STUDENT ROLL NO</label>
                <select value={form.studentId} onChange={e => setForm(f => ({ ...f, studentId: e.target.value }))}>
                  <option value="">Select student...</option>
                  {students.map(s => <option key={s.rollNo} value={s.rollNo}>{s.name} ({s.rollNo})</option>)}
                </select>
              </div>
              <div>
                <label style={{ fontSize: 12, color: "var(--text3)", fontWeight: 600, display: "block", marginBottom: 6 }}>AMOUNT (₹)</label>
                <input type="number" value={form.amount} onChange={e => setForm(f => ({ ...f, amount: e.target.value }))} placeholder="Enter amount" />
              </div>
              <div>
                <label style={{ fontSize: 12, color: "var(--text3)", fontWeight: 600, display: "block", marginBottom: 6 }}>PAYMENT METHOD</label>
                <select value={form.method} onChange={e => setForm(f => ({ ...f, method: e.target.value }))}>
                  {["Online", "Cash", "Bank Transfer", "DD", "Cheque"].map(m => <option key={m}>{m}</option>)}
                </select>
              </div>
              <div>
                <label style={{ fontSize: 12, color: "var(--text3)", fontWeight: 600, display: "block", marginBottom: 6 }}>PAYMENT DATE</label>
                <input type="date" value={form.date} onChange={e => setForm(f => ({ ...f, date: e.target.value }))} />
              </div>
            </div>
            <div style={{ display: "flex", gap: 10, marginTop: 24, justifyContent: "flex-end" }}>
              <button className="btn btn-ghost" onClick={() => setModal(false)}>Cancel</button>
              <button className="btn btn-success" onClick={handleAddPayment}><Icon name="check" size={14} />Record Payment</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

// ============================================================
// INVENTORY PAGE (Admin only)
// ============================================================
const InventoryPage = ({ inventory, setInventory }) => {
  const [modal, setModal] = useState(null);
  const [selected, setSelected] = useState(null);
  const [form, setForm] = useState({});
  const [search, setSearch] = useState("");
  const [catFilter, setCatFilter] = useState("all");

  const categories = [...new Set(inventory.map(i => i.category))];
  const filtered = inventory.filter(i =>
    (catFilter === "all" || i.category === catFilter) &&
    i.name.toLowerCase().includes(search.toLowerCase())
  );

  const openAdd = () => { setForm({ name: "", category: "Electronics", quantity: 1, available: 1, condition: "Good", location: "", value: 0 }); setSelected(null); setModal("form"); };
  const openEdit = (item) => { setSelected(item); setForm({ ...item }); setModal("form"); };

  const handleSave = () => {
    if (selected) {
      setInventory(prev => prev.map(i => i.id === selected.id ? { ...i, ...form, lastUpdated: new Date().toISOString().split("T")[0] } : i));
      notify("Inventory updated!");
    } else {
      setInventory(prev => [...prev, { ...form, id: Date.now(), lastUpdated: new Date().toISOString().split("T")[0] }]);
      notify("Item added!");
    }
    setModal(null);
  };

  const handleDelete = (item) => { setInventory(prev => prev.filter(i => i.id !== item.id)); notify("Item removed.", "error"); };

  const totalValue = inventory.reduce((a, i) => a + (i.value * i.quantity), 0);
  const totalItems = inventory.reduce((a, i) => a + i.quantity, 0);

  return (
    <div>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 24, flexWrap: "wrap", gap: 12 }}>
        <div>
          <h2 style={{ fontSize: 24, fontWeight: 800 }}>Inventory Management</h2>
          <p style={{ color: "var(--text3)", fontSize: 13 }}>Track and manage campus assets</p>
        </div>
        <button className="btn btn-primary" onClick={openAdd}><Icon name="plus" size={14} />Add Item</button>
      </div>

      <div className="grid-4" style={{ marginBottom: 24 }}>
        <StatCard label="Total Items" value={totalItems.toLocaleString()} icon="inventory" color="#6366f1" delay={0} />
        <StatCard label="Asset Value" value={`₹${(totalValue/100000).toFixed(1)}L`} icon="fees" color="#10b981" delay={0.1} />
        <StatCard label="Categories" value={categories.length} icon="filter" color="#f59e0b" delay={0.2} />
        <StatCard label="Low Stock" value={inventory.filter(i => i.available / i.quantity < 0.3).length} icon="warning" color="#ef4444" delay={0.3} />
      </div>

      <div style={{ display: "flex", gap: 10, marginBottom: 20, flexWrap: "wrap" }}>
        <div style={{ position: "relative", flex: 1, minWidth: 200 }}>
          <div style={{ position: "absolute", left: 12, top: "50%", transform: "translateY(-50%)", pointerEvents: "none" }}><Icon name="search" size={14} color="var(--text3)" /></div>
          <input placeholder="Search inventory..." value={search} onChange={e => setSearch(e.target.value)} style={{ paddingLeft: 36 }} />
        </div>
        {["all", ...categories].map(c => (
          <button key={c} onClick={() => setCatFilter(c)} style={{
            padding: "8px 14px", borderRadius: 8, border: "1px solid var(--border)", cursor: "pointer", fontSize: 12, fontWeight: 600, transition: "all 0.2s", fontFamily: "DM Sans",
            background: catFilter === c ? "var(--primary)" : "var(--card)", color: catFilter === c ? "white" : "var(--text3)"
          }}>{c === "all" ? "All" : c}</button>
        ))}
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))", gap: 16 }}>
        {filtered.map((item, i) => {
          const pct = Math.round(item.available / item.quantity * 100);
          const condColors = { Excellent: "#10b981", Good: "#6366f1", Mixed: "#f59e0b", Poor: "#ef4444" };
          return (
            <div key={item.id} className="card" style={{ animation: `fadeIn 0.3s ease ${i * 0.05}s both`, transition: "all 0.3s" }}
              onMouseEnter={e => e.currentTarget.style.transform = "translateY(-4px)"}
              onMouseLeave={e => e.currentTarget.style.transform = "translateY(0)"}
            >
              <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", marginBottom: 16 }}>
                <div>
                  <div style={{ fontWeight: 700, fontSize: 16, marginBottom: 4 }}>{item.name}</div>
                  <span className="badge badge-purple" style={{ fontSize: 10 }}>{item.category}</span>
                </div>
                <div style={{ display: "flex", gap: 6 }}>
                  <button className="btn btn-ghost btn-icon btn-sm" onClick={() => openEdit(item)}><Icon name="edit" size={13} /></button>
                  <button className="btn btn-ghost btn-icon btn-sm" onClick={() => handleDelete(item)} style={{ color: "var(--red)" }}><Icon name="trash" size={13} /></button>
                </div>
              </div>
              <div className="grid-2" style={{ gap: 10, marginBottom: 16 }}>
                {[["Total", item.quantity], ["Available", item.available], ["Location", item.location], ["Value", `₹${item.value.toLocaleString()}`]].map(([k, v]) => (
                  <div key={k} style={{ background: "var(--bg2)", borderRadius: 8, padding: 10 }}>
                    <div style={{ fontSize: 10, color: "var(--text3)", fontWeight: 600 }}>{k}</div>
                    <div style={{ fontSize: 14, fontWeight: 700, marginTop: 2 }}>{v}</div>
                  </div>
                ))}
              </div>
              <div>
                <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 6, fontSize: 12 }}>
                  <span style={{ color: "var(--text3)" }}>Availability</span>
                  <span style={{ fontWeight: 700, color: pct > 60 ? "#10b981" : pct > 30 ? "#f59e0b" : "#ef4444" }}>{pct}%</span>
                </div>
                <div className="progress-bar">
                  <div className="progress-fill" style={{ width: `${pct}%`, background: pct > 60 ? "linear-gradient(90deg, #10b981, #34d399)" : pct > 30 ? "linear-gradient(90deg, #f59e0b, #fbbf24)" : "linear-gradient(90deg, #ef4444, #f87171)" }} />
                </div>
              </div>
              <div style={{ display: "flex", justifyContent: "space-between", marginTop: 12, fontSize: 11, color: "var(--text3)" }}>
                <span style={{ color: condColors[item.condition] || "var(--text3)" }}>● {item.condition}</span>
                <span>Updated {item.lastUpdated}</span>
              </div>
            </div>
          );
        })}
      </div>

      {modal === "form" && (
        <div className="modal-overlay" onClick={() => setModal(null)}>
          <div className="modal" onClick={e => e.stopPropagation()}>
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 24 }}>
              <h3 style={{ fontSize: 18, fontWeight: 700 }}>{selected ? "Edit Item" : "Add Item"}</h3>
              <button className="btn btn-ghost btn-icon" onClick={() => setModal(null)}><Icon name="close" size={16} /></button>
            </div>
            <div className="grid-2" style={{ gap: 14 }}>
              {[["Item Name", "name", "text"], ["Location", "location", "text"]].map(([label, key, type]) => (
                <div key={key}>
                  <label style={{ fontSize: 12, color: "var(--text3)", fontWeight: 600, display: "block", marginBottom: 6 }}>{label.toUpperCase()}</label>
                  <input type={type} value={form[key] || ""} onChange={e => setForm(f => ({ ...f, [key]: e.target.value }))} placeholder={label} />
                </div>
              ))}
              <div>
                <label style={{ fontSize: 12, color: "var(--text3)", fontWeight: 600, display: "block", marginBottom: 6 }}>CATEGORY</label>
                <select value={form.category} onChange={e => setForm(f => ({ ...f, category: e.target.value }))}>
                  {["Electronics", "AV Equipment", "Books", "Lab Equipment", "Furniture", "Sports", "Other"].map(c => <option key={c}>{c}</option>)}
                </select>
              </div>
              <div>
                <label style={{ fontSize: 12, color: "var(--text3)", fontWeight: 600, display: "block", marginBottom: 6 }}>CONDITION</label>
                <select value={form.condition} onChange={e => setForm(f => ({ ...f, condition: e.target.value }))}>
                  {["Excellent", "Good", "Mixed", "Poor"].map(c => <option key={c}>{c}</option>)}
                </select>
              </div>
              {[["Quantity", "quantity"], ["Available", "available"], ["Unit Value (₹)", "value"]].map(([label, key]) => (
                <div key={key}>
                  <label style={{ fontSize: 12, color: "var(--text3)", fontWeight: 600, display: "block", marginBottom: 6 }}>{label.toUpperCase()}</label>
                  <input type="number" value={form[key] || 0} onChange={e => setForm(f => ({ ...f, [key]: parseInt(e.target.value) }))} />
                </div>
              ))}
            </div>
            <div style={{ display: "flex", gap: 10, marginTop: 24, justifyContent: "flex-end" }}>
              <button className="btn btn-ghost" onClick={() => setModal(null)}>Cancel</button>
              <button className="btn btn-primary" onClick={handleSave}><Icon name="check" size={14} />{selected ? "Update" : "Add Item"}</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

// ============================================================
// TEACHERS PAGE
// ============================================================
const TeachersPage = ({ users }) => {
  const teachers = users.filter(u => u.role === "teacher");
  return (
    <div>
      <div style={{ marginBottom: 24 }}>
        <h2 style={{ fontSize: 24, fontWeight: 800 }}>Teachers</h2>
        <p style={{ color: "var(--text3)", fontSize: 13 }}>{teachers.length} faculty members</p>
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))", gap: 16 }}>
        {teachers.map((t, i) => (
          <div key={t.id} className="card" style={{ animation: `fadeIn 0.3s ease ${i * 0.1}s both`, textAlign: "center" }}>
            <div style={{ width: 64, height: 64, borderRadius: 20, background: "linear-gradient(135deg, #10b981, #34d399)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 22, fontWeight: 700, color: "white", margin: "0 auto 16px" }}>{t.avatar}</div>
            <div style={{ fontWeight: 700, fontSize: 16, marginBottom: 4 }}>{t.name}</div>
            <div style={{ fontSize: 13, color: "var(--text3)", marginBottom: 12 }}>{t.email}</div>
            <span className="badge badge-green">{t.subject || "Faculty"}</span>
          </div>
        ))}
        {teachers.length === 0 && (
          <div style={{ gridColumn: "1/-1", textAlign: "center", padding: 60, color: "var(--text3)" }}>
            <Icon name="teachers" size={48} color="var(--border2)" />
            <p style={{ marginTop: 16 }}>No teachers registered yet.</p>
          </div>
        )}
      </div>
    </div>
  );
};

// ============================================================
// REPORTS PAGE
// ============================================================
const ReportsPage = ({ students, attendance, fees }) => {
  const getOverall = (rollNo) => {
    const rec = attendance[rollNo];
    if (!rec) return 0;
    const total = Object.keys(rec).length;
    const present = Object.values(rec).filter(Boolean).length;
    return total > 0 ? Math.round((present / total) * 100) : 0;
  };

  const deptStats = [...new Set(students.map(s => s.dept))].map(dept => {
    const dStudents = students.filter(s => s.dept === dept);
    const avgAtt = Math.round(dStudents.reduce((a, s) => a + getOverall(s.rollNo), 0) / dStudents.length);
    const feesPaid = dStudents.reduce((a, s) => a + s.feesPaid, 0);
    const totalFees = dStudents.reduce((a, s) => a + s.fees, 0);
    return { dept, count: dStudents.length, avgAtt, feesPaid, totalFees, pct: Math.round(feesPaid / totalFees * 100) };
  });

  return (
    <div>
      <div style={{ marginBottom: 24 }}>
        <h2 style={{ fontSize: 24, fontWeight: 800 }}>Reports & Analytics</h2>
        <p style={{ color: "var(--text3)", fontSize: 13 }}>Comprehensive overview of college data</p>
      </div>

      <div className="grid-2" style={{ marginBottom: 24 }}>
        <div className="card">
          <h3 style={{ fontSize: 16, fontWeight: 700, marginBottom: 20 }}>Department-wise Attendance</h3>
          {deptStats.map((d, i) => (
            <div key={d.dept} style={{ marginBottom: 16, animation: `fadeIn 0.3s ease ${i * 0.1}s both` }}>
              <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 8 }}>
                <span style={{ fontSize: 14, fontWeight: 600 }}>{d.dept}</span>
                <span style={{ fontSize: 14, fontWeight: 700, color: d.avgAtt >= 75 ? "#10b981" : "#ef4444" }}>{d.avgAtt}%</span>
              </div>
              <div className="progress-bar" style={{ height: 8 }}>
                <div className="progress-fill" style={{ width: `${d.avgAtt}%`, background: d.avgAtt >= 75 ? "linear-gradient(90deg, #10b981, #34d399)" : "linear-gradient(90deg, #ef4444, #f87171)", transition: `width ${1 + i * 0.2}s ease` }} />
              </div>
              <div style={{ fontSize: 11, color: "var(--text3)", marginTop: 4 }}>{d.count} students</div>
            </div>
          ))}
        </div>

        <div className="card">
          <h3 style={{ fontSize: 16, fontWeight: 700, marginBottom: 20 }}>Department-wise Fee Collection</h3>
          {deptStats.map((d, i) => (
            <div key={d.dept} style={{ marginBottom: 16, animation: `fadeIn 0.3s ease ${i * 0.1}s both` }}>
              <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 8 }}>
                <span style={{ fontSize: 14, fontWeight: 600 }}>{d.dept}</span>
                <span style={{ fontSize: 14, fontWeight: 700, color: "#6366f1" }}>{d.pct}%</span>
              </div>
              <div className="progress-bar" style={{ height: 8 }}>
                <div className="progress-fill" style={{ width: `${d.pct}%`, background: "linear-gradient(90deg, #6366f1, #a855f7)", transition: `width ${1 + i * 0.2}s ease` }} />
              </div>
              <div style={{ fontSize: 11, color: "var(--text3)", marginTop: 4 }}>₹{(d.feesPaid/1000).toFixed(0)}K / ₹{(d.totalFees/1000).toFixed(0)}K</div>
            </div>
          ))}
        </div>
      </div>

      <div className="card">
        <h3 style={{ fontSize: 16, fontWeight: 700, marginBottom: 20 }}>Student Performance Summary</h3>
        <div style={{ overflowX: "auto" }}>
          <table>
            <thead><tr><th>Student</th><th>Dept</th><th>Sem</th><th>Attendance</th><th>Fees Status</th><th>Overall</th></tr></thead>
            <tbody>
              {students.map((s, i) => {
                const att = getOverall(s.rollNo);
                const fee = Math.round(s.feesPaid / s.fees * 100);
                const overall = Math.round((att + fee) / 2);
                return (
                  <tr key={s.id} style={{ animation: `fadeIn 0.3s ease ${i * 0.05}s both` }}>
                    <td>
                      <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                        <div style={{ width: 30, height: 30, borderRadius: 8, background: "linear-gradient(135deg, #6366f1, #a855f7)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 10, fontWeight: 700, color: "white" }}>{s.avatar}</div>
                        <span style={{ fontWeight: 600, fontSize: 13 }}>{s.name}</span>
                      </div>
                    </td>
                    <td><span className="badge badge-blue" style={{ fontSize: 10 }}>{s.dept.split(" ")[0]}</span></td>
                    <td style={{ color: "var(--text2)" }}>Sem {s.semester}</td>
                    <td><span className={`badge ${att >= 75 ? "badge-green" : "badge-red"}`}>{att}%</span></td>
                    <td><span className={`badge ${fee >= 100 ? "badge-green" : fee >= 50 ? "badge-yellow" : "badge-red"}`}>{fee}%</span></td>
                    <td>
                      <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                        <div className="progress-bar" style={{ width: 60, height: 6 }}>
                          <div className="progress-fill" style={{ width: `${overall}%`, background: overall >= 75 ? "#10b981" : overall >= 50 ? "#f59e0b" : "#ef4444" }} />
                        </div>
                        <span style={{ fontSize: 12, fontWeight: 700 }}>{overall}%</span>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

// ============================================================
// MAIN APP
// ============================================================
export default function App() {
  const [user, setUser] = useState(null);
  const [allUsers, setAllUsers] = useState(INITIAL_USERS);
  const [students, setStudents] = useState(INITIAL_STUDENTS);
  const [attendance, setAttendance] = useState(INITIAL_ATTENDANCE);
  const [inventory, setInventory] = useState(INITIAL_INVENTORY);
  const [fees, setFees] = useState(FEES_PAYMENTS);
  const [activePage, setActivePage] = useState("dashboard");

  const handleLogin = (loggedUser, users) => { setUser(loggedUser); setAllUsers(users); };
  const handleLogout = () => { setUser(null); setActivePage("dashboard"); notify("Signed out successfully."); };

  const renderPage = () => {
    switch (activePage) {
      case "dashboard": return <Dashboard user={user} students={students} attendance={attendance} inventory={inventory} fees={fees} />;
      case "students": return <StudentsPage students={students} setStudents={setStudents} userRole={user.role} />;
      case "attendance": return <AttendancePage students={students} attendance={attendance} setAttendance={setAttendance} userRole={user.role} currentUser={user} />;
      case "fees": return <FeesPage students={students} setStudents={setStudents} fees={fees} setFees={setFees} userRole={user.role} currentUser={user} />;
      case "inventory": return <InventoryPage inventory={inventory} setInventory={setInventory} />;
      case "teachers": return <TeachersPage users={allUsers} />;
      case "reports": return <ReportsPage students={students} attendance={attendance} fees={fees} />;
      default: return <Dashboard user={user} students={students} attendance={attendance} inventory={inventory} fees={fees} />;
    }
  };

  return (
    <>
      <style>{globalStyles}</style>
      <NotificationSystem />
      {!user ? (
        <LoginPage onLogin={handleLogin} />
      ) : (
        <Layout user={user} activePage={activePage} setActivePage={setActivePage} onLogout={handleLogout}>
          {renderPage()}
        </Layout>
      )}
    </>
  );
}
