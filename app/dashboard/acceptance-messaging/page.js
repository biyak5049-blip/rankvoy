
"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { onAuthStateChanged } from "firebase/auth";

import { auth } from "../../../lib/firebase";

const API_URL = "http://localhost:5000/api/acceptance-messaging";

export default function AcceptanceMessagingPage() {
  const router = useRouter();

  const [user, setUser] = useState(null);
  const [records, setRecords] = useState([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [message, setMessage] = useState("");

  const [form, setForm] = useState({
    name: "",
    profileUrl: "",
    connectionStatus: "Pending",
    messageDraft: "",
    notes: "",
  });

  // Get Firebase ID token and send authenticated API request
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

  // Load records from Express backend
  const loadRecords = async (currentUser) => {
    const data = await apiRequest(currentUser);

    setRecords(data.records || []);
  };

  // Firebase authentication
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
        await loadRecords(currentUser);
      } catch (error) {
        console.error("Load records error:", error);
        setMessage(error.message || "Could not load records.");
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
      connectionStatus: "Pending",
      messageDraft: "",
      notes: "",
    });

    setEditingId(null);
  };

  // Create or update record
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

        setMessage("Record updated successfully!");
      } else {
        await apiRequest(user, "", {
          method: "POST",
          body: JSON.stringify(form),
        });

        setMessage("Record saved successfully!");
      }

      await loadRecords(user);
      resetForm();
    } catch (error) {
      console.error("Save record error:", error);
      setMessage(error.message || "Something went wrong. Please try again.");
    } finally {
      setSaving(false);
    }
  };

  // Edit record
  const handleEdit = (record) => {
    setForm({
      name: record.name || "",
      profileUrl: record.profileUrl || "",
      connectionStatus: record.connectionStatus || "Pending",
      messageDraft: record.messageDraft || "",
      notes: record.notes || "",
    });

    setEditingId(record.id);
    setMessage("");

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  // Delete record
  const handleDelete = async (id) => {
    if (!user) return;

    if (!window.confirm("Are you sure you want to delete this record?")) {
      return;
    }

    try {
      await apiRequest(user, `/${id}`, {
        method: "DELETE",
      });

      setRecords((previous) =>
        previous.filter((record) => record.id !== id)
      );

      if (editingId === id) {
        resetForm();
      }

      setMessage("Record deleted successfully!");
    } catch (error) {
      console.error("Delete record error:", error);
      setMessage(error.message || "Could not delete record.");
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        Loading records...
      </div>
    );
  }

  return (
    <main className="min-h-screen bg-gray-50 p-6 md:p-10">
      <div className="max-w-5xl mx-auto">

        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">
            Acceptance-Aware Messaging
          </h1>

          <p className="text-gray-600 mt-2">
            Track connection requests and prepare messages based on their status.
          </p>
        </div>

        <section className="bg-white rounded-xl shadow-sm border p-6 mb-8">
          <h2 className="text-xl font-semibold mb-5">
            {editingId ? "Edit Record" : "Add New Record"}
          </h2>

          <form onSubmit={handleSubmit} className="space-y-4">

            <div>
              <label className="block text-sm font-medium mb-2">
                Person Name
              </label>

              <input
                name="name"
                value={form.name}
                onChange={handleChange}
                required
                placeholder="Enter person name"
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
                Connection Request Status
              </label>

              <select
                name="connectionStatus"
                value={form.connectionStatus}
                onChange={handleChange}
                className="w-full border rounded-lg p-3 bg-white"
              >
                <option value="Pending">Pending</option>
                <option value="Accepted">Accepted</option>
                <option value="Rejected">Rejected</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">
                Message Draft
              </label>

              <textarea
                name="messageDraft"
                value={form.messageDraft}
                onChange={handleChange}
                rows="4"
                placeholder="Write your message draft..."
                className="w-full border rounded-lg p-3 outline-none focus:ring-2 focus:ring-indigo-500"
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">
                Notes
              </label>

              <textarea
                name="notes"
                value={form.notes}
                onChange={handleChange}
                rows="3"
                placeholder="Add notes..."
                className="w-full border rounded-lg p-3 outline-none focus:ring-2 focus:ring-indigo-500"
              />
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
                  ? "Update Record"
                  : "Save Record"}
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
            Saved Records ({records.length})
          </h2>

          {records.length === 0 ? (
            <div className="bg-white border rounded-xl p-8 text-center text-gray-500">
              No records added yet.
            </div>
          ) : (
            <div className="grid gap-5 md:grid-cols-2">
              {records.map((record) => (
                <div
                  key={record.id}
                  className="bg-white border rounded-xl p-5 shadow-sm"
                >
                  <div className="flex justify-between items-start gap-3">
                    <h3 className="text-lg font-semibold text-gray-900">
                      {record.name}
                    </h3>

                    <span className="text-xs bg-indigo-50 text-indigo-700 px-3 py-1 rounded-full">
                      {record.connectionStatus}
                    </span>
                  </div>

                  <p className="text-sm text-gray-600 mt-3">
                    <strong>Profile:</strong>{" "}
                    <a
                      href={record.profileUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-indigo-600 break-all hover:underline"
                    >
                      Open LinkedIn Profile
                    </a>
                  </p>

                  <div className="mt-3">
                    <p className="text-sm font-medium">
                      Message Draft:
                    </p>

                    <p className="text-sm text-gray-600 whitespace-pre-wrap mt-1">
                      {record.messageDraft || "No message draft"}
                    </p>
                  </div>

                  <p className="text-sm text-gray-600 mt-3">
                    <strong>Notes:</strong> {record.notes || "No notes"}
                  </p>

                  <div className="flex gap-4 mt-5">
                    <button
                      onClick={() => handleEdit(record)}
                      className="text-indigo-600 font-medium hover:underline"
                    >
                      Edit
                    </button>

                    <button
                      onClick={() => handleDelete(record.id)}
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
