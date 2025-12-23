import React, { useEffect, useState } from 'react';
import {
    TrendingUp, Target, Clock, Eye,
    ExternalLink, Share2, Plus,
    CheckCircle2, Flame, ChevronRight,
    Settings
} from 'lucide-react';
import { Link, useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import { assets, proofProjects } from "../assets/assets";
import { apiRequest } from "../utils/api";


const BlueText = ({ children }) => <span className="text-[#449FED]">{children}</span>;

export default function Dash() {

    const navigate = useNavigate();
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchUser = async () => {
            try {
                const data = await apiRequest("/api/users/me");
                setUser(data);
            } catch (err) {
                toast.error(err.message || "Failed to load dashboard");
            } finally {
                setLoading(false);
            }
        };

        fetchUser();
    }, []); 

    const handleLogout = async () => {
        try {
            const res = await fetch("/api/auth/logout", {
                method: "POST",
                credentials: "include",
            });

            if (res.ok) {
                toast.success("Logged out successfully");
                navigate("/signin");
            } else {
                toast.error("Logout failed");
            }
        } catch {
            toast.error("Unable to logout. Server unavailable");
        }
    };

    if (loading) {
        return (
            <div className="min-h-screen flex items-center justify-center">
                Loading dashboard...
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gray-50 p-8 font-sans text-slate-900">

            <nav className="w-full flex justify-center">
                <div className="w-[95%] max-w-[1488px] bg-[#F8FAFC] border border-gray-200 rounded-xl shadow-md px-6 py-4 flex items-center justify-between">
                    <Link to="/">
                        <img src={assets.logo} alt="Logo" className="h-10 w-auto" />
                    </Link>

                    <ul className="hidden md:flex items-center gap-6">
                        <Link to="/dashboard">
                            <li className="flex items-center gap-1 text-[#475569]">
                                <img src={assets.dashboard_icon} className="w-[18px] h-[18px]" />
                                Dashboard
                            </li>
                        </Link>
                        <li className="flex items-center gap-1 text-[#475569]">
                            <Target size={18} /> Active Matches
                        </li>
                        <Link to="/profile">
                            <li className="flex items-center gap-1 text-[#475569]">
                                <img src={assets.build} className="w-[18px] h-[18px]" />
                                Build Proof
                            </li>
                        </Link>
                    </ul>

                    <div className="flex items-center gap-4 text-[#475569]">
                        <img
                            src={user?.avatar || assets.profile_image}
                            alt="avatar"
                            className="w-8 h-8 rounded-full border border-blue-200"
                        />
                        <div onClick={handleLogout} className="flex items-center gap-1 cursor-pointer">
                            <Settings size={18} /> Logout
                        </div>
                    </div>
                </div>
            </nav>

            <div className="max-w-6xl mt-6 mx-auto">
                <header className="mb-8 flex justify-between items-start">
                    <div>
                        <h1 className="text-3xl font-semibold mb-2">
                            Welcome back, {user.fullName}
                        </h1>
                        <p className="text-slate-500 text-sm">
                            You are ahead of {user.percentile || 90}% of designers in the world
                        </p>
                    </div>

                    <div className="flex items-center gap-2 bg-[#449FED]/10 text-[#449FED] px-3 py-1 rounded-full text-xs font-medium">
                        <span className="w-2 h-2 bg-[#449FED] rounded-full"></span>
                        Active
                    </div>
                </header>

                <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
                    <StatCard label="Selection Score" value={`${user.selectionScore}/100`} />
                    <StatCard label="Active Matches" value={user.activeMatches} badge="New" />
                    <StatCard label="Application Out" value={user.applicationsOut} />
                    <StatCard label="Profile Views" value={user.profileViews} />
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    <div className="lg:col-span-2 space-y-6">

                        <Section title="Active Application" action="view all">
                            <JobRow company="Techflow Inc" role="Senior Product Designer" match="94%" time="Applied a month ago" status="Final round" color="purple" />
                            <JobRow company="Notion" role="Design Lead" match="88%" time="Applied a week ago" status="Interview" color="blue" />
                            <JobRow company="Figma" role="UI Engineer" match="90%" time="Applied two weeks ago" status="Under Review" color="green" />
                        </Section>

                        <div className="border-2 border-orange-200 rounded-2xl p-6 bg-white">
                            <div className="flex justify-between items-center mb-6">
                                <div className="flex gap-3 items-center">
                                    <div className="p-2 bg-orange-50 rounded-lg text-orange-500"><Flame size={20} /></div>
                                    <div>
                                        <h3 className="font-semibold ">Challenges form Employers</h3>
                                        <p className="text-xs text-slate-500">Prove your skills by responding to real challenges</p>
                                    </div>
                                </div>
                                <div className="text-[#FFA012] text-sm font-medium flex items-center gap-1 cursor-pointer">
                                    3 new <ChevronRight size={16} />
                                </div>
                            </div>
                            <div className="space-y-3">
                                <ChallengeCard brand="Airbnb" color="purple" desc="How would you redesign our host onboarding to reduce drop off?" reward="Fast Track to Interview" hot />
                                <ChallengeCard brand="Linear" color="green" desc="Propose a better way to visualize project dependencies?" reward="Portfolio review section" hot />
                                <ChallengeCard brand="Discord" color="orange" desc="Design a feature that will help communities discover relevant servers" reward="Fast Track to Interview" />
                            </div>
                            <button className="w-full mt-4 py-3 border border-[#FFA012] text-[#FFA012] rounded-xl font-semibold text-sm hover:bg-orange-50 transition-colors">
                                Browse all challenges
                            </button>
                        </div>

                        <div className="bg-white rounded-xl border border-gray-100 p-6 space-y-4">

                            <div className="flex items-start gap-3">
                                <div className="h-9 w-9 rounded-lg bg-blue-50 flex items-center justify-center">

                                    <img src={assets.share_icon} alt="share-icon" />
                                </div>

                                <div>
                                    <h2 className="font-semibold text-gray-900">
                                        Share Your Proof
                                    </h2>
                                    <p className="text-sm text-gray-500">
                                        Show your work to potential employers
                                    </p>
                                </div>
                            </div>

                            <div className="space-y-4">
                                {proofProjects.map((project, idx) => (
                                    <div
                                        key={idx}
                                        className="rounded-xl border border-gray-100 p-4"
                                    >

                                        <div className="flex justify-between items-start gap-4">
                                            <div className="flex gap-3">
                                                <span
                                                    className={`mt-1 h-3 w-3 rounded-full ${idx === 0
                                                        ? "bg-indigo-600"
                                                        : idx === 1
                                                            ? "bg-teal-400"
                                                            : "bg-pink-500"
                                                        }`}
                                                />

                                                <div>
                                                    <p className="font-semibold text-gray-900">
                                                        {project.title}
                                                    </p>
                                                    <p className="text-sm text-gray-600">
                                                        {project.description}
                                                    </p>
                                                </div>
                                            </div>

                                            <svg
                                                width="16"
                                                height="16"
                                                fill="none"
                                                stroke="currentColor"
                                                strokeWidth="2"
                                                className="text-gray-400 cursor-pointer"
                                                viewBox="0 0 24 24"
                                            >
                                                <circle cx="18" cy="5" r="2" />
                                                <circle cx="6" cy="12" r="2" />
                                                <circle cx="18" cy="19" r="2" />
                                                <path d="M8 12l8-7" />
                                                <path d="M8 12l8 7" />
                                            </svg>
                                        </div>

                                        <div className="flex justify-between items-center text-sm mt-3">
                                            <span className="text-gray-500">
                                                {project.category}
                                            </span>
                                            <span className="text-[#3F8F6B]">
                                                {project.stats}
                                            </span>
                                        </div>

                                        <div className="my-3 h-px bg-gray-100" />

                                        <div className="flex items-center gap-6 text-sm text-gray-600">
                                            <div className="flex items-center gap-1">
                                                <Eye size={18} />  {project.views} Views
                                            </div>
                                            <div className="flex items-center gap-1">
                                                <img src={assets.circle_tick} alt="" /> {project.matches} Matches
                                            </div>
                                            <div className="flex items-center gap-1 text-[#449FED]">
                                                <Target size={14} />  {project.interest}
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>

                            <div className="bg-[#ECF5FD] rounded-xl p-6 mt-6">
                                <h2 className="font-semibold text-gray-900 mb-1">
                                    Share Your Portfolio
                                </h2>
                                <p className="text-sm text-gray-600 mb-4">
                                    Share all your proofs at once with a single portfolio link
                                </p>

                                <div className="flex flex-wrap gap-3">

                                    <button className="flex items-center gap-2 rounded-lg border border-[#449FED] px-4 py-2 text-sm font-medium text-[#449FED] hover:bg-blue-100 transition">
                                        <img src={assets.linkedin} alt="icon" />

                                        Share on LinkedIn
                                    </button>

                                    <button className="flex items-center gap-2 rounded-lg bg-[#449FED] px-4 py-2 text-sm font-medium text-white hover:bg-[#449FED]/90 transition">
                                        <svg
                                            width="16"
                                            height="16"
                                            fill="none"
                                            stroke="currentColor"
                                            strokeWidth="2"
                                            viewBox="0 0 24 24"
                                        >
                                            <path d="M10 13a5 5 0 0 0 7.07 0l1.42-1.42a5 5 0 0 0-7.07-7.07L10 6" />
                                            <path d="M14 11a5 5 0 0 0-7.07 0L5.5 12.5a5 5 0 0 0 7.07 7.07L14 18" />
                                        </svg>
                                        Copy Portfolio Link
                                    </button>
                                </div>
                            </div>

                        </div>

                        <Section title="Top Matches for You" action="view all">
                            <MatchRow company="Techflow Inc" role="Senior Product Designer" match="94%" color="purple" />
                            <MatchRow company="Notion" role="Design Lead" match="88%" color="blue" />
                            <MatchRow company="Figma" role="UI Engineer" match="90%" color="green" />
                        </Section>
                    </div>

                    <div className="space-y-6">
                        <div className="bg-white rounded-2xl border border-slate-100 p-6 shadow-sm">
                            <h3 className="font-semibold  mb-4">Your Proof Profile</h3>
                            <div className="space-y-4">
                                <SidebarProofItem title="Ecommerce Website Redesign" stats="+34% conversion • 47 views" status="Verified" />
                                <SidebarProofItem title="Design System" stats="200+ components • 32 views" status="In Review" />
                                <SidebarProofItem title="Debugging Succession" stats="Resolved production memory • 120 views" status="Verified" />
                            </div>
                            <button className="w-full mt-6 py-2 border-2 border-[#449FED]/20 text-[#449FED] rounded-xl font-semibold  flex items-center justify-center gap-2">
                                Add Proof
                            </button>
                        </div>

                        <div className="bg-white rounded-2xl border border-slate-100 p-6 shadow-sm">
                            <h3 className="font-semibold  mb-4">Recommended Steps</h3>
                            <div className="space-y-3">
                                <StepItem title="Preparation for Interview" sub="Due soon" />
                                <StepItem title="Review 8 New Matches" sub="High match score" />
                                <StepItem title="Preparation for Interview" sub="Due soon" />
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

function StatCard({ icon, label, value, trend, badge }) {
    return (
        <div className="bg-white p-5 rounded-2xl border border-slate-100 shadow-sm">
            <div className="flex justify-between items-start mb-4">
                <div className="p-2 bg-slate-50 rounded-lg text-slate-400">{icon}</div>
                {trend && <span className="text-xs font-semibold  text-[#449FED] bg-[#449FED]/10 px-2 py-0.5 rounded-md">{trend}</span>}
                {badge && <span className="text-[10px] font-semibold  text-[#449FED] border border-[#449FED] px-2 py-0.5 rounded-md uppercase">{badge}</span>}
            </div>
            <div className="text-3xl font-semibold text-[#449FED]">{value}</div>
            <div className="text-xs text-[#475569] mt-1">{label}</div>
        </div>
    );
}

function Section({ title, subtitle, action, children, icon }) {
    return (
        <div className="bg-white rounded-2xl border border-slate-100 p-6 shadow-sm">
            <div className="flex justify-between items-center mb-6">
                <div className="flex gap-3 items-center">
                    {icon && <div className="p-2 bg-blue-50 rounded-lg">{icon}</div>}
                    <div>
                        <h2 className="text-lg font-semibold ">{title}</h2>
                        {subtitle && <p className="text-xs text-slate-500">{subtitle}</p>}
                    </div>
                </div>
                {action && <button className="text-[#449FED] text-sm flex items-center gap-1">{action} <ChevronRight size={16} /></button>}
            </div>
            <div className="space-y-4">{children}</div>
        </div>
    );
}

function JobRow({ company, role, match, time, status, color }) {
    const colors = { purple: 'bg-purple-500', blue: 'bg-[#449FED]', green: 'bg-emerald-500' };
    return (
        <div className="flex items-center justify-between p-4 border border-[#E2E8F0] rounded-xl hover:bg-slate-50 transition-colors">
            <div className="flex items-center gap-4">
                <div className={`w-3 h-3 rounded-full ${colors[color]}`}></div>
                <div>
                    <h4 className="font-semibold text-sm">{role}</h4>
                    <p className="text-xs text-slate-400 flex items-center gap-1 mt-1">
                        <span className="w-4 h-4 bg-slate-100 rounded flex items-center justify-center text-[10px]">
                            <img src={assets.building_icon} alt="" /></span> {company}
                    </p>
                </div>
            </div>
            <div className="text-right">
                <div className="text-[#449FED] font-semibold  text-sm mb-1">{match} match</div>
                <div className="flex items-center gap-2">
                    <span className="text-[10px] text-slate-400">{time}</span>
                    <span className="px-2 py-0.5 bg-slate-100 text-slate-600 rounded text-[10px] font-medium">{status}</span>
                </div>
            </div>
        </div>
    );
}

function ChallengeCard({ brand, desc, reward, hot, color }) {
    const colors = { purple: 'bg-purple-600', green: 'bg-emerald-600', orange: 'bg-amber-800' };
    return (
        <div className="border border-[#FFA012] rounded-xl p-4">
            <div className="flex justify-between items-start mb-2">
                <div className="flex items-center gap-2">
                    <div className={`w-4 h-4 rounded ${colors[color]}`}></div>
                    <span className="font-semibold  text-sm">{brand}</span>
                    {hot && <span className="text-[10px] bg-[#FFF6E7] text-[#FFA012] px-2 py-0.5 rounded-full border italic font-semibold ">Hot</span>}
                </div>
                <span className="text-[10px] text-slate-400">10 responses</span>
            </div>
            <p className="text-sm text-slate-700 mb-3">{desc}</p>
            <div className="flex justify-between items-center">
                <div className="flex items-center gap-1.5 text-xs text-[#3F8F6B] font-medium">
                    <CheckCircle2 size={14} /> Reward: {reward}
                </div>
                <button className="text-[#449FED] text-xs font-medium">View details</button>
            </div>
        </div>
    );
}

function ProofCard({ title, conversion, abandonment, components, timeline, views, matches, interest, color }) {
    return (
        <div className="border border-slate-100 rounded-xl p-5">
            <div className="flex justify-between mb-4">
                <div className="flex gap-3">
                    <div className={`w-4 h-4 rounded bg-${color}-500 mt-1`}></div>
                    <div>
                        <h4 className="font-semibold  text-sm">{title}</h4>
                        <p className="text-xs text-slate-400 mt-1">Product Design</p>
                    </div>
                </div>
                <div className="text-right">
                    <Share2 size={16} className="text-slate-300 ml-auto mb-2 cursor-pointer" />
                    <div className="text-xs text-emerald-500 font-semibold ">
                        {conversion && `${conversion} conversion, ${abandonment} cart abandonment`}
                        {components && `${components} components, ${timeline}`}
                    </div>
                </div>
            </div>
            <hr className="mb-4 border-slate-50" />
            <div className="flex items-center gap-6 text-xs text-slate-500">
                <span className="flex items-center gap-1"><Eye size={14} /> {views} Views</span>
                <span className="flex items-center gap-1"><CheckCircle2 size={14} /> {matches} Matches</span>
                <span className="flex items-center gap-1 text-[#449FED] font-medium italic"><Target size={14} /> {interest}</span>
            </div>
        </div>
    );
}

function MatchRow({ company, role, match, color }) {
    const colors = { purple: 'bg-purple-500', blue: 'bg-[#449FED]', green: 'bg-emerald-500' };
    return (
        <div className="flex items-center justify-between p-4 border border-slate-50 rounded-xl">
            <div className="flex items-center gap-4">
                <div className={`w-4 h-4 rounded ${colors[color]}`}></div>
                <div>
                    <h4 className="font-semibold  text-sm">{role}</h4>
                    <p className="text-xs text-slate-400">
                        <img src={assets.building_icon} className='w-4 h-4' alt="" />
                        {company}</p>
                </div>
            </div>
            <div className="text-right">
                <div className="text-[#449FED] font-semibold  text-sm">{match} match</div>
                <button className="text-[10px] text-slate-400 mt-1 underline">View details</button>
            </div>
        </div>
    );
}

function SidebarProofItem({ title, stats, status }) {
    return (
        <div className="p-3 border border-[#E2E8F0] rounded-xl bg-white">
            <div className="flex gap-2 items-start mb-1">
                <div className="mt-1 border border-slate-300 rounded p-0.5"><ChevronRight size={8} className="rotate-90" /></div>
                <h5 className="text-xs font-semibold  leading-tight">{title}</h5>
            </div>
            <p className="text-[10px] text-slate-600 ml-5 mb-2">{stats}</p>
            <span className={`ml-5 text-[9px] px-2 py-0.5 rounded-md font-semibold  ${status === 'Verified' ? 'bg-blue-50 text-[#449FED]' : 'bg-orange-50 text-orange-500'}`}>
                {status}
            </span>
        </div>
    );
}

function StepItem({ title, sub }) {
    return (
        <div className="p-4 border border-[#E2E8F0] rounded-xl">
            <h5 className="text-xs font-semibold  mb-1">{title}</h5>
            <p className="text-[10px] text-slate-600">{sub}</p>
        </div>
    );
}