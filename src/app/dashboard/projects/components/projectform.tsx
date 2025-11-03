"use client";

import { useState } from "react";

export default function ProjectForm({ onSuccess }: { onSuccess: () => void }) {
    const [loading, setLoading] = useState(false);
    const [form, setForm] = useState({
        title: "",
        description: "",
        location: "",
        goal: "",
        productService: "",
        industry: "",
        image: [] as File[],
    });

    const handleChange = (
        e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
    ) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files) {
            const files = Array.from(e.target.files).slice(0, 2);
            setForm({ ...form, image: files });
        }
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);

        const formData = new FormData();
        formData.append("project_title", form.title);
        formData.append("description", form.description);
        formData.append("location", form.location);
        formData.append("project_goal", form.goal);
        formData.append("product_service", form.productService);
        formData.append("industry", form.industry);

        if (form.image && form.image.length > 0) {
            form.image.forEach((file) => {
                formData.append("images[]", file);
            });
        }

        try {
            const res = await fetch("http://localhost:8000/api/create-projects", {
                method: "POST",
                body: formData,
                credentials: "include",
            });

            const data = await res.json();
            if (!res.ok) throw new Error(data.message);

            alert("Project saved successfully!");

            setForm({
                title: "",
                description: "",
                location: "",
                goal: "",
                productService: "",
                industry: "",
                image: [],
            });

            onSuccess();
        } catch (err: any) {
            alert(err.message || "Upload failed");
        } finally {
            setLoading(false);
        }
    };

    return (
        <form
            onSubmit={handleSubmit}
            className="bg-white shadow-md rounded-lg p-6 space-y-4"
        >
            <h2 className="text-lg font-semibold text-gray-800">Add New Project</h2>

            {/* Title */}
            <div>
                <label className="block text-sm font-medium text-gray-700">
                    Project Title
                </label>
                <input
                    type="text"
                    name="title"
                    value={form.title}
                    onChange={handleChange}
                    className="mt-1 w-full border rounded-md px-3 py-2 text-sm focus:outline-[#3e5641]"
                    required
                />
            </div>

            {/* Description */}
            <div>
                <label className="block text-sm font-medium text-gray-700">
                    Description
                </label>
                <textarea
                    name="description"
                    value={form.description}
                    onChange={handleChange}
                    rows={3}
                    className="mt-1 w-full border rounded-md px-3 py-2 text-sm focus:outline-[#3e5641]"
                    required
                />
            </div>

            <div className="grid grid-cols-2 gap-4">
                {/* Location */}
                <div>
                    <label className="block text-sm font-medium text-gray-700">
                        Location
                    </label>
                    <input
                        type="text"
                        name="location"
                        value={form.location}
                        onChange={handleChange}
                        className="mt-1 w-full border rounded-md px-3 py-2 text-sm focus:outline-[#3e5641]"
                        required
                    />
                </div>

                {/* Project Goal */}
                <div>
                    <label className="block text-sm font-medium text-gray-700">
                        Project Goal
                    </label>
                    <input
                        type="text"
                        name="goal"
                        value={form.goal}
                        onChange={handleChange}
                        className="mt-1 w-full border rounded-md px-3 py-2 text-sm focus:outline-[#3e5641]"
                        required
                    />
                </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
                {/* Product/Service */}
                <div>
                    <label className="block text-sm font-medium text-gray-700">
                        Product / Service
                    </label>
                    <select
                        name="productService"
                        value={form.productService}
                        onChange={handleChange}
                        className="mt-1 w-full border rounded-md px-3 py-2 text-sm focus:outline-[#3e5641]"
                        required
                    >
                        <option value="">-- Select --</option>
                        <option value="Drone Service">Drone Service</option>
                        <option value="Advance Manufacturing">Advance Manufacturing</option>
                        <option value="R&D Service">R&D Service</option>
                        <option value="Training">Training</option>
                    </select>
                </div>

                {/* Industry */}
                <div>
                    <label className="block text-sm font-medium text-gray-700">
                        Industry
                    </label>
                    <select
                        name="industry"
                        value={form.industry}
                        onChange={handleChange}
                        className="mt-1 w-full border rounded-md px-3 py-2 text-sm focus:outline-[#3e5641]"
                        required
                    >
                        <option value="">-- Select --</option>
                        <option value="Forestry">Forestry</option>
                        <option value="Agriculture & Plantations">
                            Agriculture & Plantations
                        </option>
                        <option value="Mining & Minerals">Mining & Minerals</option>
                        <option value="Construction & Real Estate">
                            Construction & Real Estate
                        </option>
                        <option value="Village Development">Village Development</option>
                    </select>
                </div>
            </div>

            <div>
                <label className="block text-sm font-medium text-gray-700">Upload image (max 2)</label>
                <input
                    type="file"
                    accept="image/*"
                    multiple
                    onChange={handleImageChange}
                    className="mt-1"
                />
                {form.image.length > 0 && (
                    <p className="text-sm text-gray-500 mt-1">
                        {form.image.length} file(s) selected
                    </p>
                )}
            </div>

            <button
                type="submit"
                disabled={loading}
                className="bg-[#3e5641] text-white px-4 py-2 rounded-md hover:bg-[#0f2e5c] transition text-sm"
            >
                {loading ? "Saving..." : "Save Project"}
            </button>
        </form>
    )
};