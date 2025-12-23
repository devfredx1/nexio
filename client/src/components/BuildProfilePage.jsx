import { useState, useRef } from "react";
import {
    Pencil,
    Upload,
    Zap,
    X,
    Trash2,
    UploadCloud,
    Lightbulb,
} from "lucide-react";
import toast from "react-hot-toast";
import { assets } from "../assets/assets";
// import axios from "axios";
import { useEffect } from "react";
import { apiRequest } from "../utils/api";

import { useNavigate } from "react-router-dom";

export default function BuildProfilePage() {
    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        fullName: "",
        title: "",
        location: "",
        experience: "",
        email: "",
        remotePreference: "Remote",
        availability: "Actively looking",
        intent: "",
    });

    useEffect(() => {
        const loadProfile = async () => {
            try {
                const data = await apiRequest("/api/users/me");

                setFormData({
                    fullName: data.fullName || "",
                    title: data.title || "",
                    location: data.location || "",
                    experience: data.experience || "",
                    email: data.email || "",
                    remotePreference: data.remotePreference || "Remote",
                    availability: data.availability || "Actively looking",
                    intent: data.intent || "",
                });

                setSkills(data.skills || []);
                setResponses(data.experience || []);
            } catch (err) {
                console.log("No existing profile");
            }
        };

        loadProfile();
    }, []);


    const [preferences, setPreferences] = useState([
        "Growth Stage",
        "B2C",
        "Remote First",
        "₦2M–₦4M",
    ]);

    const [profileImage, setProfileImage] = useState(null);
    const [skills, setSkills] = useState([]);
    const [skillForm, setSkillForm] = useState({
        skill: "",
        projectName: "",
        proofDescription: "",
        impact: "",
        projectLink: "",
        file: null,
    });

    const [responses, setResponses] = useState([]);
    const [responseForm, setResponseForm] = useState({
        problem: "",
        response: "",
        impact: "",
    });

    const imageInputRef = useRef(null);
    const skillFileInputRef = useRef(null);

    const handleChange = (e) =>
        setFormData({ ...formData, [e.target.name]: e.target.value });

    const handleProfileImageClick = () => {
        imageInputRef.current.click();
    };

    const handleProfileImageChange = (e) => {
        const file = e.target.files[0];
        if (!file) return;
        setProfileImage(file);
    };

    const handleSkillChange = (e) => {
        const { name, value, files } = e.target;
        if (name === "file") {
            setSkillForm({ ...skillForm, file: files[0] });
        } else {
            setSkillForm({ ...skillForm, [name]: value });
        }
    };

    const handleAddSkill = async () => {
        if (!skillForm.skill) return toast.error("Enter skill name");

        try {
            toast.loading("Adding skill...", { id: "skill" });

            const newSkill = await apiRequest("/api/users/me/skills", {
                method: "POST",
                body: JSON.stringify({
                    name: skillForm.skill,
                    projectName: skillForm.projectName,
                    proofDescription: skillForm.proofDescription,
                    impact: skillForm.impact,
                    projectLink: skillForm.projectLink,
                }),
            });

            setSkills([...skills, newSkill]);

            toast.success("Skill added!", { id: "skill" });
            setSkillForm({
                skill: "",
                projectName: "",
                proofDescription: "",
                impact: "",
                projectLink: "",
                file: null,
            });
        } catch (err) {
            toast.error(err.message || "Failed to add skill", { id: "skill" });
        }
    };

    const handleDeleteSkill = async (id) => {
        try {
            await apiRequest(`/api/users/me/skills/${id}`, {
                method: "DELETE",
            });

            setSkills(skills.filter((s) => s._id !== id));
            toast.success("Skill deleted!");
        } catch (err) {
            toast.error(err.message || "Failed to delete skill");
        }
    };

    const handleResponseChange = (e) => {
        const { name, value } = e.target;
        setResponseForm({ ...responseForm, [name]: value });
    };

    const handleAddResponse = async () => {
        if (!responseForm.response) return toast.error("Enter response");

        try {
            toast.loading("Adding response...", { id: "response" });

            const newExp = await apiRequest("/api/users/me/experience", {
                method: "POST",
                body: JSON.stringify(responseForm),
            });

            setResponses([...responses, newExp]);
            setResponseForm({ problem: "", response: "", impact: "" });

            toast.success("Response added!", { id: "response" });
        } catch (err) {
            toast.error(err.message || "Failed to add response", { id: "response" });
        }
    };

    const handleDeleteResponse = async (id) => {
        try {
            await apiRequest(`/api/users/me/experience/${id}`, {
                method: "DELETE",
            });

            setResponses(responses.filter((r) => r._id !== id));
            toast.success("Response deleted!");
        } catch (err) {
            toast.error(err.message || "Failed to delete response");
        }
    };

    const handleSubmit = async () => {
        try {
            toast.loading("Saving profile...", { id: "save" });

            await apiRequest("/api/users/me", {
                method: "PUT",
                body: JSON.stringify(formData),
            });

            toast.success("Profile saved successfully!", { id: "save" });
            navigate("/profile");
        } catch (err) {
            toast.error(err.message || "Failed to save profile", { id: "save" });
        }
    };

    const removePreference = (item) =>
        setPreferences(preferences.filter((p) => p !== item));

    return (
        <div className="min-h-screen bg-[#F8FAFC] p-6">
            {/* HEADER */}
            <div className="flex items-center justify-between mb-6">
                <div>
                    <h1 className="text-lg font-semibold">Build Your Profile</h1>
                    <p className="text-sm text-gray-500">
                        Tell the right stories to attract the right opportunities
                    </p>
                </div>

                <div className="flex gap-3">
                    <button
                        onClick={() => toast("Cancelled")}
                        className="px-4 py-2 rounded-lg border border-[#E2E8F0]"
                    >
                        Cancel
                    </button>
                    <button
                        onClick={handleSubmit}
                        className="px-4 py-2 rounded-lg bg-[#449FED] text-white"
                    >
                        Build Profile
                    </button>
                </div>
            </div>

            {/* TWO COLUMN LAYOUT */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 max-w-7xl mx-auto">
                {/* LEFT COLUMN */}
                <div className="lg:col-span-2 space-y-6">
                    <Card title="Basic Information" icon={<Pencil size={16} />}>
                        <div className="flex gap-6 mb-6">
                            <div
                                className="w-25 h-25 rounded-full bg-gray-200 border border-[#E2E8F0] flex items-center justify-center cursor-pointer"
                                onClick={handleProfileImageClick}
                            >
                                <img
                                    src={
                                        profileImage
                                            ? URL.createObjectURL(profileImage)
                                            : assets.profile_icon
                                    }
                                    alt="icon"
                                    className="text-gray-400"
                                />

                            </div>
                            <input
                                type="file"
                                accept="image/*"
                                className="hidden"
                                ref={imageInputRef}
                                onChange={handleProfileImageChange}
                            />
                            <div>
                                <button className="border border-[#449FED] text-[#449FED] px-4 py-2 rounded-lg text-sm">
                                    Upload New Photo
                                </button>
                                <p className="text-xs text-gray-500 mt-2">
                                    JPG, PNG or GIF. Max 2MB.
                                </p>
                            </div>
                        </div>
                        {profileImage && (
                            <div className="flex gap-3 mb-4">
                                <button
                                    onClick={handleUploadProfileImage}
                                    className="border border-[#449FED] text-[#449FED] px-4 py-2 rounded-lg text-sm"
                                >
                                    Upload New Photo
                                </button>
                                <button
                                    onClick={handleDeleteProfileImage}
                                    className="border border-red-400 text-red-400 px-4 py-2 rounded-lg text-sm"
                                >
                                    Delete Photo
                                </button>
                            </div>
                        )}

                        <Grid>
                            <Input label="Full Name" name="fullName" onChange={handleChange} />
                            <Input
                                label="Professional Title"
                                name="title"
                                onChange={handleChange}
                                full
                            />
                            <Input label="Location" name="location" onChange={handleChange} />
                            <Input label="Experience" name="experience" onChange={handleChange} />
                            <Input label="Email" name="email" onChange={handleChange} />
                            <Select
                                label="Remote Preference"
                                name="remotePreference"
                                options={["On-site", "Hybrid", "Remote"]}
                                onChange={handleChange}
                            />
                            <Select
                                label="Availability Status"
                                name="availability"
                                options={["Actively looking", "Open to work", "Not looking"]}
                                onChange={handleChange}
                                full
                            />
                        </Grid>
                    </Card>

                    {/* Skill Section */}
                    <Card>
                        <div className="flex justify-between mb-4">
                            <h3 className="font-medium">Skill Proof Entry</h3>
                            <Trash2
                                className="text-red-400 cursor-pointer"
                                onClick={() => setSkills([])}
                                size={16}
                            />
                        </div>

                        <Grid>
                            <Input
                                label="Skill"
                                name="skill"
                                value={skillForm.skill}
                                onChange={handleSkillChange}
                            />
                            <Input
                                label="Project Name"
                                name="projectName"
                                value={skillForm.projectName}
                                onChange={handleSkillChange}
                            />
                        </Grid>

                        <Textarea
                            label="Proof Description"
                            name="proofDescription"
                            value={skillForm.proofDescription}
                            onChange={handleSkillChange}
                        />

                        <Grid>
                            <Input
                                label="Impact"
                                name="impact"
                                value={skillForm.impact}
                                onChange={handleSkillChange}
                            />
                            <Input
                                label="Project Link"
                                name="projectLink"
                                value={skillForm.projectLink}
                                onChange={handleSkillChange}
                            />
                        </Grid>

                        <div
                            className="border border-dashed border-[#E2E8F0] rounded-lg p-6 text-center text-sm text-gray-500 mt-4 cursor-pointer"
                            onClick={() => skillFileInputRef.current.click()}
                        >
                            <UploadCloud className="mx-auto mb-2" />
                            drag/drop files here or click to upload
                        </div>
                        <input
                            type="file"
                            className="hidden"
                            ref={skillFileInputRef}
                            name="file"
                            onChange={handleSkillChange}
                        />

                        <button
                            onClick={handleAddSkill}
                            className="mt-6 w-full border border-[#449FED] text-[#449FED] py-2 rounded-lg"
                        >
                            Add Skill
                        </button>
                    </Card>

                    {/* Problem Solving Responses */}
                    <div className="border border-[#FDBA74] rounded-xl p-6 bg-white">
                        <div className="mb-4">
                            <div className="flex items-center gap-2 mb-2">
                                <img
                                    src={assets.light_bulb}
                                    alt=""
                                    className="text-[#FFA012] h-6 w-6"
                                />
                                <h3 className="text-sm font-semibold text-[#FFA012]">
                                    Problem Solving Responses
                                </h3>
                            </div>

                            {responses.map((res, idx) => (
                                <div
                                    key={idx}
                                    className="flex justify-between items-center p-2 rounded mb-2 bg-[#FFF7E6]"
                                >
                                    <h3 className="font-medium text-gray-800">{res.response}</h3>
                                    <Trash2
                                        className="text-red-400 cursor-pointer"
                                        size={16}
                                        onClick={() => handleDeleteResponse(idx)}
                                    />
                                </div>
                            ))}
                        </div>

                        <div className="border border-[#E2E8F0] rounded-lg p-4">
                            <Input
                                label="Problem / Question"
                                name="problem"
                                value={responseForm.problem}
                                onChange={handleResponseChange}
                            />
                            <Textarea
                                label="Response"
                                name="response"
                                value={responseForm.response}
                                onChange={handleResponseChange}
                            />
                            <Input
                                label="Impact"
                                name="impact"
                                value={responseForm.impact}
                                onChange={handleResponseChange}
                            />
                        </div>

                        <button
                            onClick={handleAddResponse}
                            className="mt-4 w-full border border-[#FDBA74] text-[#F97316] py-2 rounded-lg"
                        >
                            Add Response
                        </button>
                    </div>
                </div>

                {/* RIGHT COLUMN */}
                <div className="space-y-6">
                    <RightCard title="Profile Tips">
                        <TipBox
                            title="Be Specific with Numbers"
                            text="+34% conversion beats improved conversion"
                        />
                        <TipBox title="Show Your Process" text="Explain how you think" />
                        <TipBox title="Verify When Possible" text="Proof gets 3x visibility" />
                    </RightCard>

                    <RightCard title="Great Proof Examples">
                        <TipBox title="Product Designer" text="Retention +45%" />
                        <TipBox title="Frontend Engineer" text="30+ devs using library" />
                        <TipBox title="UX Researcher" text="$5M feature impact" />
                    </RightCard>

                    <div className="bg-white border border-[#E2E8F0] rounded-xl p-6 text-center">
                        <h3 className="font-semibold mb-4">Ready To Update</h3>
                        <button
                            onClick={handleSubmit}
                            className="w-full mb-3 py-2 rounded-lg bg-[#449FED] text-white"
                        >
                            Build Profile
                        </button>
                        <button
                            onClick={() => toast("Cancelled")}
                            className="w-full py-2 rounded-lg border border-[#E2E8F0]"
                        >
                            Cancel
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}

const Card = ({ title, icon, children }) => (
    <div className="bg-white border border-[#E2E8F0] rounded-xl p-6">
        {title && (
            <div className="flex items-center gap-2 mb-4">
                {icon}
                <h2 className="font-semibold">{title}</h2>
            </div>
        )}
        {children}
    </div>
);

const Grid = ({ children }) => (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">{children}</div>
);

const Input = ({ label, full, ...props }) => (
    <div className={full ? "md:col-span-2" : ""}>
        <label className="text-xs text-gray-500">{label}</label>
        <input
            {...props}
            className="mt-1 w-full border border-[#E2E8F0] rounded-lg px-3 py-2 text-sm"
        />
    </div>
);

const Textarea = ({ label, ...props }) => (
    <div className="mt-4">
        <label className="text-xs text-gray-500">{label}</label>
        <textarea
            rows={4}
            {...props}
            className="mt-1 w-full border border-[#E2E8F0] rounded-lg px-3 py-2 text-sm"
        />
    </div>
);

const Select = ({ label, options, full, ...props }) => (
    <div className={full ? "md:col-span-2" : ""}>
        <label className="text-xs text-gray-500">{label}</label>
        <select
            {...props}
            className="mt-1 w-full border border-[#E2E8F0] rounded-lg px-3 py-2 text-sm"
        >
            {options.map((o) => (
                <option key={o}>{o}</option>
            ))}
        </select>
    </div>
);

const RightCard = ({ title, children }) => (
    <div className="bg-white border border-[#E2E8F0] rounded-xl p-6">
        <h3 className="font-semibold mb-4">{title}</h3>
        <div className="space-y-3">{children}</div>
    </div>
);

const TipBox = ({ title, text }) => (
    <div className="border border-[#E2E8F0] rounded-lg p-3">
        <p className="text-sm font-medium">{title}</p>
        <p className="text-xs text-gray-500">{text}</p>
    </div>
);
