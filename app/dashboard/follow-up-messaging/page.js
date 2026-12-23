
"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { onAuthStateChanged } from "firebase/auth";

import { auth } from "../../../lib/firebase";

const API_URL = "http://localhost:5000/api/follow-up-messaging";

export default function FollowUpMessagingPage() {
  const router = useRouter();

  const [user, setUser] = useState(null);
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [message, setMessage] = useState("");

  const [form, setForm] = useState({
    name: "",
    profileUrl: "",
    followUpMessage: "",
    followUpDate: "",
    status: "Draft",
  });

  // API request with Firebase authentication token
  const apiRequest = async (currentUser, endpoint = "", options = {}) => {
    const token = await currentUser.getIdToken();

    const response = await fetch(`${API_URL}${endpoint}`, {
      ...options,
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
        ...options.headers,
      },
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || "Something went wrong.");
    }

    return data;
  };

  // Load follow-up messages
  const loadMessages = async (currentUser) => {
    const data = await apiRequest(currentUser);

    setMessages(data.messages || []);
  };

  // Authentication and initial data loading
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (currentUser) => {
      if (!currentUser) {
        setUser(null);
        router.replace("/sign-in");
        setLoading(false);
        return;
      }

      setUser(currentUser);

      try {
        await loadMessages(currentUser);
      } catch (error) {
        console.error("Load messages error:", error);
        setMessage(error.message || "Could not load follow-up messages.");
      } finally {
        setLoading(false);
      }
    });

    return () => unsubscribe();
  }, [router]);

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const resetForm = () => {
    setForm({
      name: "",
      profileUrl: "",
      followUpMessage: "",
      followUpDate: "",
      status: "Draft",
    });

    setEditingId(null);
  };

  // Create or update follow-up
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!user) return;

    setSaving(true);
    setMessage("");

    try {
      if (editingId) {
        await apiRequest(user, `/${editingId}`, {
          method: "PUT",
          body: JSON.stringify(form),
        });

        setMessage("Follow-up message updated successfully!");
      } else {
        await apiRequest(user, "", {
          method: "POST",
          body: JSON.stringify(form),
        });

        setMessage("Follow-up message saved successfully!");
      }

      await loadMessages(user);
      resetForm();
    } catch (error) {
      console.error("Save follow-up error:", error);
      setMessage(error.message || "Something went wrong. Please try again.");
    } finally {
      setSaving(false);
    }
  };

  // Edit follow-up
  const handleEdit = (item) => {
    setForm({
      name: item.name || "",
      profileUrl: item.profileUrl || "",
      followUpMessage: item.followUpMessage || "",
      followUpDate: item.followUpDate || "",
      status: item.status || "Draft",
    });

    setEditingId(item.id);
    setMessage("");

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  // Delete follow-up
  const handleDelete = async (id) => {
    if (!user) return;

    const confirmed = window.confirm(
      "Are you sure you want to delete this follow-up?"
    );

    if (!confirmed) return;

    try {
      await apiRequest(user, `/${id}`, {
        method: "DELETE",
      });

      setMessages((previous) =>
        previous.filter((item) => item.id !== id)
      );

      if (editingId === id) {
        resetForm();
      }

      setMessage("Follow-up message deleted successfully!");
    } catch (error) {
      console.error("Delete follow-up error:", error);
      setMessage(error.message || "Could not delete follow-up message.");
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        Loading follow-up messages...
      </div>
    );
  }

  return (
    <main className="min-h-screen bg-gray-50 p-6 md:p-10">
      <div className="max-w-5xl mx-auto">

        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">
            Follow-up Messaging
          </h1>

          <p className="text-gray-600 mt-2">
            Create and manage follow-up message records.
          </p>
        </div>

        <section className="bg-white rounded-xl shadow-sm border p-6 mb-8">
          <h2 className="text-xl font-semibold mb-5">
            {editingId ? "Edit Follow-up" : "Create New Follow-up"}
          </h2>

          <form onSubmit={handleSubmit} className="space-y-4">

            <div>
              <label className="block text-sm font-medium mb-2">
                Contact Name
              </label>

              <input
                name="name"
                value={form.name}
                onChange={handleChange}
                required
                placeholder="Enter contact name"
                className="w-full border rounded-lg p-3 outline-none focus:ring-2 focus:ring-indigo-500"
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">
                LinkedIn Profile URL
              </label>

              <input
                type="url"
                name="profileUrl"
                value={form.profileUrl}
                onChange={handleChange}
                required
                placeholder="https://www.linkedin.com/in/username"
                className="w-full border rounded-lg p-3 outline-none focus:ring-2 focus:ring-indigo-500"
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">
                Follow-up Message
              </label>

              <textarea
                name="followUpMessage"
                value={form.followUpMessage}
                onChange={handleChange}
                required
                rows="4"
                placeholder="Write your follow-up message..."
                className="w-full border rounded-lg p-3 outline-none focus:ring-2 focus:ring-indigo-500"
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">
                Follow-up Date
              </label>

              <input
                type="date"
                name="followUpDate"
                value={form.followUpDate}
                onChange={handleChange}
                required
                className="w-full border rounded-lg p-3 outline-none focus:ring-2 focus:ring-indigo-500"
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">
                Message Status
              </label>

              <select
                name="status"
                value={form.status}
                onChange={handleChange}
                className="w-full border rounded-lg p-3 bg-white"
              >
                <option value="Draft">Draft</option>
                <option value="Pending">Pending</option>
                <option value="Sent">Sent</option>
              </select>
            </div>

            <div className="flex flex-wrap gap-3">
              <button
                type="submit"
                disabled={saving}
                className="bg-indigo-600 text-white px-6 py-3 rounded-lg hover:bg-indigo-700 disabled:opacity-60"
              >
                {saving
                  ? "Saving..."
                  : editingId
                  ? "Update Follow-up"
                  : "Save Follow-up"}
              </button>

              {editingId && (
                <button
                  type="button"
                  onClick={resetForm}
                  className="border px-6 py-3 rounded-lg hover:bg-gray-100"
                >
                  Cancel
                </button>
              )}
            </div>

          </form>

          {message && (
            <p className="mt-4 text-sm text-indigo-700">
              {message}
            </p>
          )}
        </section>

        <section>
          <h2 className="text-xl font-semibold mb-5">
            Saved Follow-ups ({messages.length})
          </h2>

          {messages.length === 0 ? (
            <div className="bg-white border rounded-xl p-8 text-center text-gray-500">
              No follow-up messages added yet.
            </div>
          ) : (
            <div className="grid gap-5 md:grid-cols-2">
              {messages.map((item) => (
                <div
                  key={item.id}
                  className="bg-white border rounded-xl p-5 shadow-sm"
                >
                  <div className="flex justify-between items-start gap-3">
                    <h3 className="text-lg font-semibold text-gray-900">
                      {item.name}
                    </h3>

                    <span className="text-xs bg-indigo-50 text-indigo-700 px-3 py-1 rounded-full">
                      {item.status}
                    </span>
                  </div>

                  <p className="text-sm text-gray-600 mt-3">
                    <strong>Profile:</strong>{" "}
                    <a
                      href={item.profileUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-indigo-600 break-all hover:underline"
                    >
                      Open LinkedIn Profile
                    </a>
                  </p>

                  <p className="text-sm text-gray-600 mt-2">
                    <strong>Follow-up Date:</strong> {item.followUpDate}
                  </p>

                  <div className="mt-3">
                    <p className="text-sm font-medium">Message:</p>

                    <p className="text-sm text-gray-600 whitespace-pre-wrap mt-1">
                      {item.followUpMessage}
                    </p>
                  </div>

                  <div className="flex gap-4 mt-5">
                    <button
                      onClick={() => handleEdit(item)}
                      className="text-indigo-600 font-medium hover:underline"
                    >
                      Edit
                    </button>

                    <button
                      onClick={() => handleDelete(item.id)}
                      className="text-red-600 font-medium hover:underline"
                    >
                      Delete
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>

      </div>
    </main>
  );
}
