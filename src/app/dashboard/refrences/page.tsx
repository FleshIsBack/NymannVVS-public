'use client';
import React, { useEffect, useState } from 'react';
import { list, deleteOne, createOne, updateOne } from '../../api/login';
import { Navbar1 } from '@/app/componets/navbar1/navbar1';
import { Sidebar } from '@/app/componets/sidebar/sidebar';

type Tag = {
  id: number;
  name: string;
};

type Refrence = {
  id: number;
  title: string;
  description: string;
  customer: string;
  location: string;
  refrenceDate: string;
  tags?: Tag[];
  images?: string[];
  createdAt?: string;
  updatedAt?: string;
};

export default function RefrencesPage() {
  const [refrences, setRefrences] = useState<Refrence[]>([]);
  const [tags, setTags] = useState<Tag[]>([]);
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isUploading, setIsUploading] = useState(false);
  const [editing, setEditing] = useState<Refrence | null>(null);
  const [form, setForm] = useState({
    title: '',
    description: '',
    customer: '',
    location: '',
    refrenceDate: '',
    tags: [] as number[],
    images: [] as string[],
  });

  useEffect(() => {
    Promise.all([loadRefrences(), loadTags()]);
  }, []);

  const loadRefrences = async () => {
    try {
      const data = await list<Refrence>('/Refrence');
      setRefrences(data);
    } catch (err) {
      console.error(err);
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

  const handleDelete = async (id: number) => {
    if (!confirm('Are you sure you want to delete this Refrence?')) return;
    await deleteOne('/Refrence', id);
    setRefrences(refrences.filter((r) => r.id !== id));
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleTagToggle = (tagId: number) => {
    setForm((prev) => {
      const newTags = prev.tags.includes(tagId)
        ? prev.tags.filter((id) => id !== tagId)
        : [...prev.tags, tagId];


      return {
        ...prev,
        tags: newTags,
      };
    });
  };

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files || files.length === 0) return;

    setIsUploading(true);

    try {
      const uploadedUrls: string[] = [];

      // Upload files one at a time
      for (const file of Array.from(files)) {
        const formData = new FormData();
        formData.append('file', file);

        const res = await fetch('https://ram-insight.com/api/Images/upload', {
          method: 'POST',
          headers: {
            Authorization:
              'Bearer ' + localStorage.getItem('token'), // Adjust auth as needed
          },
          body: formData,
        });

        if (!res.ok) throw new Error(`Failed to upload ${file.name}`);

        const data = await res.json();
        const imageUrl = `https://ram-insight.com/storage/${data.file}`;
        uploadedUrls.push(imageUrl);
      }

      // Add uploaded images to form
      setForm((prev) => ({
        ...prev,
        images: [...prev.images, ...uploadedUrls],
      }));

      e.target.value = ''; // reset input
    } catch (err) {
      console.error(err);
      alert('Failed to upload one or more images');
    } finally {
      setIsUploading(false);
    }
  };

  const handleRemoveImage = (indexToRemove: number) => {
    setForm((prev) => ({
      ...prev,
      images: prev.images.filter((_, i) => i !== indexToRemove),
    }));
  };

  const handleEdit = (refrence: Refrence) => {
    setEditing(refrence);

    let selectedTagIds: number[] = [];
    if (refrence.tags) {
      selectedTagIds = refrence.tags.map(t => {
        if (typeof t === 'number') return t;
        return (t as Tag).id;
      });
    }


    setForm({
      title: refrence.title,
      description: refrence.description,
      customer: refrence.customer,
      location: refrence.location,
      refrenceDate: refrence.refrenceDate ? new Date(refrence.refrenceDate).toISOString().split('T')[0] : '',
      tags: selectedTagIds,
      images: refrence.images || [],
    });
    setIsModalOpen(true);
  };

  const resetForm = () => {
    setIsModalOpen(false);
    setEditing(null);
    setForm({
      title: '',
      description: '',
      customer: '',
      location: '',
      refrenceDate: '',
      tags: [],
      images: [],
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();


    try {
      const now = new Date().toISOString();

      const validTagIds = form.tags.filter(id => typeof id === 'number' && id > 0);


      const payload = {
        title: form.title,
        description: form.description,
        customer: form.customer,
        location: form.location,
        refrenceDate: form.refrenceDate ? new Date(form.refrenceDate).toISOString() : now,
        updatedAt: now,
        images: form.images,
        tags: validTagIds,
        ...(editing ? {} : { createdAt: now }),
      };


      if (editing) {
        // Update existing reference
        const updatedRefrence = (await updateOne('/Refrence', editing.id, payload)) as Refrence;
        setRefrences(refrences.map((r) => (r.id === editing.id ? updatedRefrence : r)));
      } else {
        // Create new reference
        const newRefrence = (await createOne('/Refrence', payload)) as Refrence;
        setRefrences([...refrences, newRefrence]);
      }

      resetForm();
      await loadRefrences();
    } catch (err) {
      console.error('Error submitting reference:', err);
      alert(`Failed to ${editing ? 'update' : 'create'} reference`);
    }
  };

  return (
    <div className="flex min-h-screen">
      <Sidebar />
      <div className="flex-1 flex flex-col">
        <Navbar1 />
        <main className="p-6 flex-1">
          <div className="flex justify-between items-center mb-4">
            <h1 className="text-3xl font-bold">Refrences</h1>
            <button
              onClick={() => setIsModalOpen(true)}
              className="bg-primary text-white px-4 py-2 rounded hover:bg-primary/80"
            >
              + Create
            </button>
          </div>

          {loading ? (
            <p>Loading...</p>
          ) : refrences.length === 0 ? (
            <p>No Refrences found.</p>
          ) : (
            <table className="w-full border-collapse border border-gray-300">
              <thead>
                <tr className="bg-gray-200">
                  <th className="border p-2 text-left">Title</th>
                  <th className="border p-2 text-left">Customer</th>
                  <th className="border p-2 text-left">Location</th>
                  <th className="border p-2 text-left">Tags</th>
                  <th className="border p-2 text-left">Images</th>
                  <th className="border p-2 text-left">Date</th>
                  <th className="border p-2">Actions</th>
                </tr>
              </thead>
              <tbody>
                {refrences.map((r) => (
                  <tr key={r.id}>
                    <td className="border p-2">{r.title}</td>
                    <td className="border p-2">{r.customer}</td>
                    <td className="border p-2">{r.location}</td>
                    <td className="border p-2">
                      {r.tags && Array.isArray(r.tags) ? (
                        r.tags.map((t) => {
                          // Handle both tag objects and tag IDs
                          if (typeof t === 'number') {
                            const tag = tags.find(tag => tag.id === t);
                            return tag?.name || `Tag ${t}`;
                          }
                          return (t as Tag).name;
                        }).join(', ')
                      ) : '—'}
                    </td>
                    <td className="border p-2">
                      {r.images?.length ? (
                        <div className="flex space-x-1 overflow-x-auto">
                          {r.images.map((url, i) => (
                            <img
                              key={i}
                              src={url}
                              alt="Ref"
                              className="w-10 h-10 object-cover rounded"
                            />
                          ))}
                        </div>
                      ) : (
                        '—'
                      )}
                    </td>
                    <td className="border p-2">
                      {r.refrenceDate ? new Date(r.refrenceDate).toLocaleDateString() : ''}
                    </td>
                    <td className="border p-2 space-x-2">
                      <button
                        className="text-blue-600 hover:underline"
                        onClick={() => handleEdit(r)}
                      >
                        Edit
                      </button>
                      <button
                        onClick={() => handleDelete(r.id)}
                        className="text-red-600 hover:underline"
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}

          {/* Modal */}
          {isModalOpen && (
            <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50 z-50">
              <div className="bg-white rounded-lg p-6 w-full max-w-lg shadow-lg max-h-[90vh] overflow-y-auto">
                <h2 className="text-xl font-bold mb-4">
                  {editing ? 'Edit Refrence' : 'Create Refrence'}
                </h2>
                <form onSubmit={handleSubmit} className="space-y-4">
                  <input
                    type="text"
                    name="title"
                    placeholder="Title"
                    value={form.title}
                    onChange={handleChange}
                    required
                    className="w-full border p-2 rounded"
                  />
                  <textarea
                    name="description"
                    placeholder="Description"
                    value={form.description}
                    onChange={handleChange}
                    className="w-full border p-2 rounded"
                  />
                  <input
                    type="text"
                    name="customer"
                    placeholder="Customer"
                    value={form.customer}
                    onChange={handleChange}
                    required
                    className="w-full border p-2 rounded"
                  />
                  <input
                    type="text"
                    name="location"
                    placeholder="Location"
                    value={form.location}
                    onChange={handleChange}
                    required
                    className="w-full border p-2 rounded"
                  />
                  <input
                    type="date"
                    name="refrenceDate"
                    value={form.refrenceDate}
                    onChange={handleChange}
                    required
                    className="w-full border p-2 rounded"
                  />

                  {/* Tag selection */}
                  <div>
                    <label className="font-medium mb-2 block">
                      Tags {tags.length === 0 && <span className="text-red-500">(No tags available - please create tags first)</span>}
                    </label>
                    {tags.length > 0 ? (
                      <div className="flex flex-wrap gap-2">
                        {tags.map((tag) => (
                          <label
                            key={tag.id}
                            className={`px-3 py-1 border rounded cursor-pointer transition-colors ${form.tags.includes(tag.id)
                              ? 'bg-primary text-white'
                              : 'bg-gray-100 hover:bg-gray-200'
                              }`}
                          >
                            <input
                              type="checkbox"
                              checked={form.tags.includes(tag.id)}
                              onChange={() => handleTagToggle(tag.id)}
                              className="hidden"
                            />
                            {tag.name}
                          </label>
                        ))}
                      </div>
                    ) : (
                      <p className="text-sm text-gray-500">No tags available. Please create tags first.</p>
                    )}
                    <p className="text-xs text-gray-500 mt-2">Selected tags: {form.tags.join(', ') || 'None'}</p>
                  </div>

                  {/* Image upload */}
                  <div>
                    <label className="font-medium mb-2 block">Images</label>
                    <input
                      type="file"
                      multiple
                      accept="image/*"
                      onChange={handleImageUpload}
                      className="w-full border p-2 rounded"
                    />

                    {isUploading && <p className="text-sm text-gray-500 mt-1">Uploading...</p>}

                    <div className="flex flex-wrap gap-2 mt-3">
                      {form.images.map((url, i) => (
                        <div key={i} className="relative group">
                          <img
                            src={url}
                            alt={`Preview ${i}`}
                            className="w-20 h-20 object-cover rounded border"
                          />
                          <button
                            type="button"
                            onClick={() => handleRemoveImage(i)}
                            className="absolute top-0 right-0 bg-black bg-opacity-60 text-white rounded-full w-5 h-5 flex items-center justify-center text-xs opacity-0 group-hover:opacity-100 transition"
                          >
                            ×
                          </button>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="flex justify-end space-x-2 mt-4">
                    <button
                      type="button"
                      onClick={resetForm}
                      className="px-4 py-2 bg-gray-300 rounded hover:bg-gray-400"
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      className="px-4 py-2 bg-primary text-white rounded hover:bg-primary/80"
                    >
                      {editing ? 'Update' : 'Save'}
                    </button>
                  </div>
                </form>
              </div>
            </div>
          )}
        </main>
      </div>
    </div>
  );
}