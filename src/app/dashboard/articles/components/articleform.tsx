"use client";

import { useState } from "react";
import dynamic from "next/dynamic";
// @ts-ignore
import "@uiw/react-md-editor/markdown-editor.css";
// @ts-ignore
import "@uiw/react-markdown-preview/markdown.css";

const MDEditor = dynamic(() => import("@uiw/react-md-editor"), { ssr: false });

const categories = [
    "Drone Application",
    "Technology & Innovation",
    "Partnership & Collaboration",
    "Events & Projects",
    "Company News",
    "Product & Services",
    "Impact & Sustainability",
];

export default function ArticleForm({ onSuccess }: { onSuccess: () => void }) {
    const [loading, setLoading] = useState(false);
    const [form, setForm] = useState({
        title: "",
        content: "",
        author: "",
        categories: [] as string[],
        image: [] as File[],
    });

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    const handleCategoryChange = (cat: string) => {
        setForm((prev) => {
            const exists = prev.categories.includes(cat);
            return {
                ...prev,
                categories: exists
                    ? prev.categories.filter((c) => c !== cat)
                    : [...prev.categories, cat],
            };
        });
    };

    const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files) {
            const files = Array.from(e.target.files).slice(0, 2); // max 2 image
            setForm({ ...form, image: files });
        }
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);

        const formData = new FormData();
        formData.append("article_title", form.title);
        formData.append("content", form.content);
        formData.append("author", form.author);
        formData.append("categories", form.categories.join(","));

        form.image.forEach((file) => {
            formData.append("image[]", file);
        });

        try {
            const res = await fetch("http://localhost:8000/api/articles", {
                method: "POST",
                body: formData,
                credentials: "include",
            });

            const data = await res.json();

            if (!res.ok) throw new Error(data.message);

            alert("Article created successfully!");

            setForm({
                title: "",
                content: "",
                author: "",
                categories: [],
                image: [],
            });

            onSuccess();
        } catch (err: any) {
            alert(err.message || "Failed to save article");
        } finally {
            setLoading(false);
        }
    };

    return (
        <form
            onSubmit={handleSubmit}
            className="bg-white shadow-md rounded-lg p-6 space-y-4"
        >
            <h2 className="text-lg font-semibold text-gray-800">Add Article</h2>

            <div>
                <label className="block text-sm font-medium text-gray-700">Title</label>
                <input
                    type="text"
                    name="title"
                    value={form.title}
                    onChange={handleChange}
                    className="mt-1 w-full border rounded-md px-3 py-2 text-sm focus:outline-[#3e5641]"
                    required
                />
            </div>

            {/* 📝 Ganti bagian content jadi Markdown Editor */}
            <div>
                <label className="block text-sm font-medium text-gray-700">Content</label>
                <div data-color-mode="light" className="mt-1">
                    <MDEditor
                        value={form.content}
                        onChange={(v) => setForm({ ...form, content: v || "" })}
                        height={300}
                        preview="edit"
                        style={{
                            backgroundColor: "#ffffff",
                            borderRadius: "6px",
                            border: "1px solid #d1d5db",
                            fontSize: "0.875rem", // text-sm
                        }}
                    />
                </div>
            </div>

            <div>
                <label className="block text-sm font-medium text-gray-700">Author</label>
                <input
                    type="text"
                    name="author"
                    value={form.author}
                    onChange={handleChange}
                    className="mt-1 w-full border rounded-md px-3 py-2 text-sm focus:outline-[#3e5641]"
                    required
                />
            </div>

            <div>
                <label className="block text-sm font-medium text-gray-700">Categories</label>
                <div className="flex flex-wrap gap-2 mt-2">
                    {categories.map((cat) => (
                        <button
                            type="button"
                            key={cat}
                            onClick={() => handleCategoryChange(cat)}
                            className={`px-3 py-1 text-sm border rounded-md ${form.categories.includes(cat)
                                ? "bg-[#3e5641] text-white border-[#3e5641]"
                                : "bg-white text-gray-700 border-gray-300"
                                }`}
                        >
                            {cat}
                        </button>
                    ))}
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
                {loading ? "Saving..." : "Save Article"}
            </button>
        </form>
    );
}