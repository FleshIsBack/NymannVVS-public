'use client';

import React, { useEffect, useState } from 'react';
import { list, createOne, updateOne, deleteOne } from '../../api/login';
import Image from 'next/image';
import { Navbar1 } from '@/app/componets/navbar1/navbar1';
import { Sidebar } from '@/app/componets/sidebar/sidebar';

type Tag = {
    id: number;
    name: string;
};

type Feature = {
    id?: number;
    heading: string;
    text: string;
    contentId?: number;
};

type Content = {
    id?: number;
    imageUrl: string;
    title: string;
    text: string;
    features: Feature[];
    servicePagesId?: number;
};

type ServicePages = {
    id: number;
    iconURL: string;
    title: string;
    subtitle: string;
    tagas: string[];
    tags?: Tag[];
    content: Content;
};

export default function ServicePagesDashboard() {
    const [pages, setPages] = useState<ServicePages[]>([]);
    const [tags, setTags] = useState<Tag[]>([]);
    const [loading, setLoading] = useState(true);
    const [open, setOpen] = useState(false);
    const [editing, setEditing] = useState<ServicePages | null>(null);

    // Form states
    const [title, setTitle] = useState('');
    const [subtitle, setSubtitle] = useState('');
    const [iconURL, setIconURL] = useState('');
    const [contentTitle, setContentTitle] = useState('');
    const [contentText, setContentText] = useState('');
    const [imageUrl, setImageUrl] = useState('');
    const [features, setFeatures] = useState<Feature[]>([]);
    const [selectedTags, setSelectedTags] = useState<number[]>([]);

    useEffect(() => {
        Promise.all([loadPages(), loadTags()]);
    }, []);

    const loadPages = async () => {
        setLoading(true);
        try {
            const data = await list<ServicePages>('/ServicePages');
            setPages(data);
        } catch (err) {
            console.error('Error loading service pages:', err);
        } finally {
            setLoading(false);
        }
    };

    const loadTags = async () => {
        try {
            const data = await list<Tag>('/Tags');
            setTags(data);
        } catch (err) {
            console.error('Failed to load tags:', err);
        }
    };

    const handleTagToggle = (tagId: number) => {
        setSelectedTags((prev) =>
            prev.includes(tagId)
                ? prev.filter((id) => id !== tagId)
                : [...prev, tagId]
        );
    };

    const handleSave = async () => {
        try {
            let servicePageId = editing?.id;

            // Ensure selectedTags only contains valid numeric IDs
            const validTagIds = selectedTags.filter(id => typeof id === 'number' && id > 0);

            // Step 1: Create or update ServicePage
            const servicePagePayload = {
                iconURL,
                title,
                subtitle,
                tagIds: validTagIds, // Only numeric IDs
            };


            if (editing && editing.id) {
                // Update existing service page
                await updateOne<ServicePages>('/ServicePages', editing.id, servicePagePayload);
                servicePageId = editing.id;
            } else {
                // Create new service page
                const created = await createOne<ServicePages>('/ServicePages', servicePagePayload);
                servicePageId = created.id;
            }

            // Ensure we have a valid servicePageId before proceeding
            if (!servicePageId) {
                throw new Error('Failed to get service page ID');
            }

            // Step 2: Create or update Content
            let contentId = editing?.content?.id;
            const contentPayload = {
                imageUrl,
                title: contentTitle,
                text: contentText,
                servicePagesId: servicePageId,
            };

            if (contentId) {
                await updateOne<Content>('/Content', contentId, contentPayload);
            } else {
                const createdContent = await createOne<Content>('/Content', contentPayload);
                contentId = createdContent.id;
            }

            // Step 3: Handle Features (create/update)
            if (contentId) {
                for (const feature of features) {
                    const featurePayload = {
                        heading: feature.heading,
                        text: feature.text,
                        contentId,
                    };
                    if (feature.id) {
                        await updateOne<Feature>('/Features', feature.id, featurePayload);
                    } else {
                        await createOne<Feature>('/Features', featurePayload);
                    }
                }
            }

            resetForm();
            await loadPages();
        } catch (err) {
            console.error('Error saving service page:', err);
            alert('Failed to save service page. Please try again.');
        }
    };

    const handleDelete = async (id: number) => {
        if (!confirm('Are you sure you want to delete this ServicePage?')) return;
        try {
            await deleteOne('/ServicePages', id);
            setPages(pages.filter((p) => p.id !== id));
        } catch (err) {
            console.error('Error deleting service page:', err);
        }
    };

    const resetForm = () => {
        setOpen(false);
        setEditing(null);
        setTitle('');
        setSubtitle('');
        setIconURL('');
        setContentTitle('');
        setContentText('');
        setImageUrl('');
        setFeatures([]);
        setSelectedTags([]);
    };

    const addFeature = () => {
        setFeatures([...features, { heading: '', text: '' }]);
    };

    const removeFeature = (index: number) => {
        const updated = [...features];
        updated.splice(index, 1);
        setFeatures(updated);
    };

    const updateFeature = (index: number, field: keyof Feature, value: string) => {
        const updated = [...features];
        updated[index] = {
            ...updated[index],
            [field]: value,
        };
        setFeatures(updated);
    };

    const handleEdit = (p: ServicePages) => {
        setEditing(p);
        setTitle(p.title);
        setSubtitle(p.subtitle);
        setIconURL(p.iconURL);
        setContentTitle(p.content?.title ?? '');
        setContentText(p.content?.text ?? '');
        setImageUrl(p.content?.imageUrl ?? '');
        setFeatures(p.content?.features ?? []);

        // Extract tag IDs from the service page's tags array
        const selectedTagIds = p.tags?.map(t => t.id) || [];
        setSelectedTags(selectedTagIds);

        setOpen(true);
    };

    return (
        <div className="flex min-h-screen">
            <Sidebar />
            <div className="flex-1 flex flex-col">
                <Navbar1 />
                <main className="p-6 flex-1">
                    <div className="flex justify-between items-center mb-4">
                        <h1 className="text-3xl font-bold">Service Pages</h1>
                        <button
                            onClick={() => setOpen(true)}
                            className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-500"
                        >
                            + Create
                        </button>
                    </div>

                    {loading ? (
                        <p>Loading...</p>
                    ) : pages.length === 0 ? (
                        <p>No Service Pages found.</p>
                    ) : (
                        <table className="w-full border-collapse border border-gray-300">
                            <thead>
                                <tr className="bg-gray-200">
                                    <th className="border p-2 text-left">Title</th>
                                    <th className="border p-2 text-left">Subtitle</th>
                                    <th className="border p-2 text-left">Icon</th>
                                    <th className="border p-2 text-left">Tags</th>
                                    <th className="border p-2 text-left">Content Title</th>
                                    <th className="border p-2">Actions</th>
                                </tr>
                            </thead>
                            <tbody>
                                {pages.map((p) => (
                                    <tr key={p.id}>
                                        <td className="border p-2">{p.title}</td>
                                        <td className="border p-2">{p.subtitle}</td>
                                        <td className="border p-2 break-all">{p.iconURL}</td>
                                        <td className="border p-2">
                                            {p.tags?.map((t) => t.name).join(', ') || '—'}
                                        </td>
                                        <td className="border p-2">{p.content?.title}</td>
                                        <td className="border p-2 space-x-2">
                                            <button
                                                className="text-blue-600 hover:underline"
                                                onClick={() => handleEdit(p)}
                                            >
                                                Edit
                                            </button>
                                            <button
                                                className="text-red-600 hover:underline"
                                                onClick={() => handleDelete(p.id)}
                                            >
                                                Delete
                                            </button>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    )}
                </main>
            </div>

            {/* Modal */}
            {open && (
                <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50 z-50">
                    <div className="bg-white rounded-lg p-6 w-full max-w-2xl max-h-[90vh] overflow-y-auto">
                        <h2 className="text-xl font-bold mb-4">
                            {editing ? 'Edit Service Page' : 'Create Service Page'}
                        </h2>
                        <div className="space-y-4">
                            {/* Main Info */}
                            <div>
                                <label className="block text-sm font-medium mb-1">Title</label>
                                <input
                                    type="text"
                                    value={title}
                                    onChange={(e) => setTitle(e.target.value)}
                                    className="w-full border rounded px-3 py-2"
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium mb-1">Subtitle</label>
                                <input
                                    type="text"
                                    value={subtitle}
                                    onChange={(e) => setSubtitle(e.target.value)}
                                    className="w-full border rounded px-3 py-2"
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium mb-1">Icon URL</label>
                                <input
                                    type="text"
                                    value={iconURL}
                                    onChange={(e) => setIconURL(e.target.value)}
                                    className="w-full border rounded px-3 py-2"
                                />
                            </div>

                            {/* Tag selection */}
                            <div>
                                <label className="block text-sm font-medium mb-2">Tags</label>
                                <div className="flex flex-wrap gap-2">
                                    {tags.map((tag) => (
                                        <label
                                            key={tag.id}
                                            className={`px-3 py-1 border rounded cursor-pointer transition-colors ${selectedTags.includes(tag.id)
                                                ? 'bg-blue-600 text-white'
                                                : 'bg-gray-100 hover:bg-gray-200'
                                                }`}
                                        >
                                            <input
                                                type="checkbox"
                                                checked={selectedTags.includes(tag.id)}
                                                onChange={() => handleTagToggle(tag.id)}
                                                className="hidden"
                                            />
                                            {tag.name}
                                        </label>
                                    ))}
                                </div>
                            </div>

                            {/* Content */}
                            <hr />
                            <h3 className="font-semibold">Content</h3>
                            <div>
                                <label className="block text-sm font-medium mb-1">Content Title</label>
                                <input
                                    type="text"
                                    value={contentTitle}
                                    onChange={(e) => setContentTitle(e.target.value)}
                                    className="w-full border rounded px-3 py-2"
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium mb-1">Content Text</label>
                                <textarea
                                    value={contentText}
                                    onChange={(e) => setContentText(e.target.value)}
                                    className="w-full border rounded px-3 py-2"
                                    rows={4}
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium mb-1">Image URL</label>
                                <input
                                    type="text"
                                    value={imageUrl}
                                    onChange={(e) => setImageUrl(e.target.value)}
                                    className="w-full border rounded px-3 py-2"
                                />
                                {imageUrl && (
                                    <div className="relative w-full aspect-[4/2] sm:aspect-[16/5] mt-3 rounded-2xl overflow-hidden">
                                        <Image
                                            src={imageUrl}
                                            alt={title || 'Preview'}
                                            fill
                                            className="object-cover"
                                            priority
                                        />
                                    </div>
                                )}
                            </div>

                            {/* Features */}
                            <div>
                                <div className="flex justify-between items-center mb-2">
                                    <label className="block text-sm font-medium">Features</label>
                                    <button
                                        type="button"
                                        onClick={addFeature}
                                        className="px-2 py-1 bg-green-600 text-white rounded text-sm hover:bg-green-500"
                                    >
                                        + Add Feature
                                    </button>
                                </div>
                                {features.map((f, idx) => (
                                    <div key={idx} className="border rounded p-2 mb-2 space-y-2">
                                        <input
                                            type="text"
                                            placeholder="Heading"
                                            value={f.heading}
                                            onChange={(e) => updateFeature(idx, 'heading', e.target.value)}
                                            className="w-full border rounded px-2 py-1"
                                        />
                                        <textarea
                                            placeholder="Text"
                                            value={f.text}
                                            onChange={(e) => updateFeature(idx, 'text', e.target.value)}
                                            className="w-full border rounded px-2 py-1"
                                            rows={2}
                                        />
                                        <button
                                            type="button"
                                            onClick={() => removeFeature(idx)}
                                            className="text-red-600 text-sm hover:underline"
                                        >
                                            Remove
                                        </button>
                                    </div>
                                ))}
                            </div>
                        </div>
                        <div className="flex justify-end space-x-2 mt-6">
                            <button onClick={resetForm} className="px-4 py-2 rounded border hover:bg-gray-100">
                                Cancel
                            </button>
                            <button
                                onClick={handleSave}
                                className="px-4 py-2 rounded bg-blue-600 text-white hover:bg-blue-500"
                            >
                                {editing ? 'Update' : 'Create'}
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}