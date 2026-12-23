
"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { onAuthStateChanged } from "firebase/auth";

import { auth } from "../../../lib/firebase";

const API_URL = "http://localhost:5000/api/profile-visits";

export default function ProfileVisitsPage() {
  const router = useRouter();

  const [user, setUser] = useState(null);
  const [visits, setVisits] = useState([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [message, setMessage] = useState("");

  const [form, setForm] = useState({
    name: "",
    profileUrl: "",
    visitDate: "",
    status: "Pending",
    notes: "",
  });

  const getHeaders = async (currentUser) => {
    const token = await currentUser.getIdToken();

    return {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    };
  };

  const loadVisits = async (currentUser) => {
    const response = await fetch(API_URL, {
      method: "GET",
      headers: await getHeaders(currentUser),
    });

    const result = await response.json();

    if (!response.ok) {
      throw new Error(result.message || "Could not load profile visits.");
    }

    setVisits(result.visits || []);
  };

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (currentUser) => {
      if (!currentUser) {
        router.replace("/sign-in");
        return;
      }

      setUser(currentUser);

      try {
        await loadVisits(currentUser);
      } catch (error) {
        console.error(error);
        setMessage(error.message);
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
      visitDate: "",
      status: "Pending",
      notes: "",
    });

    setEditingId(null);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!user) return;

    setSaving(true);
    setMessage("");

    try {
      const response = await fetch(
        editingId ? `${API_URL}/${editingId}` : API_URL,
        {
          method: editingId ? "PUT" : "POST",
          headers: await getHeaders(user),
          body: JSON.stringify(form),
        }
      );

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.message || "Unable to save profile visit.");
      }

      await loadVisits(user);

      setMessage(
        editingId
          ? "Profile visit updated successfully!"
          : "Profile visit saved successfully!"
      );

      resetForm();
    } catch (error) {
      console.error(error);
      setMessage(error.message || "Something went wrong. Please try again.");
    } finally {
      setSaving(false);
    }
  };

  const handleEdit = (visit) => {
    setForm({
      name: visit.name || "",
      profileUrl: visit.profileUrl || "",
      visitDate: visit.visitDate || "",
      status: visit.status || "Pending",
      notes: visit.notes || "",
    });

    setEditingId(visit.id);
    setMessage("");

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  const handleDelete = async (id) => {
    if (!user) return;

    const confirmed = window.confirm(
      "Are you sure you want to delete this record?"
    );

    if (!confirmed) return;

    try {
      const response = await fetch(`${API_URL}/${id}`, {
        method: "DELETE",
        headers: await getHeaders(user),
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.message || "Could not delete profile visit.");
      }

      setVisits((previous) =>
        previous.filter((visit) => visit.id !== id)
      );

      if (editingId === id) {
        resetForm();
      }

      setMessage("Profile visit deleted successfully!");
    } catch (error) {
      console.error(error);
      setMessage(error.message || "Could not delete profile visit.");
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        Loading profile visits...
      </div>
    );
  }

  return (
    <main className="min-h-screen bg-gray-50 p-6 md:p-10">
      <div className="max-w-5xl mx-auto">

        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">
            Profile Visits
          </h1>
          <p className="text-gray-600 mt-2">
            Track and manage LinkedIn profile visit records.
          </p>
        </div>

        <section className="bg-white rounded-xl shadow-sm border p-6 mb-8">
          <h2 className="text-xl font-semibold mb-5">
            {editingId ? "Edit Profile Visit" : "Add New Profile Visit"}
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
                className="w-full border rounded-lg p-3 focus:ring-2 focus:ring-indigo-500 outline-none"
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
                className="w-full border rounded-lg p-3 focus:ring-2 focus:ring-indigo-500 outline-none"
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">
                Visit Date
              </label>
              <input
                type="date"
                name="visitDate"
                value={form.visitDate}
                onChange={handleChange}
                required
                className="w-full border rounded-lg p-3 focus:ring-2 focus:ring-indigo-500 outline-none"
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">
                Visit Status
              </label>
              <select
                name="status"
                value={form.status}
                onChange={handleChange}
                className="w-full border rounded-lg p-3 bg-white"
              >
                <option value="Pending">Pending</option>
                <option value="Visited">Visited</option>
                <option value="Skipped">Skipped</option>
              </select>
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
                className="w-full border rounded-lg p-3 focus:ring-2 focus:ring-indigo-500 outline-none"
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
                  ? "Update Visit"
                  : "Save Visit"}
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
            Profile Visit Records ({visits.length})
          </h2>

          {visits.length === 0 ? (
            <div className="bg-white border rounded-xl p-8 text-center text-gray-500">
              No profile visits added yet.
            </div>
          ) : (
            <div className="grid gap-5 md:grid-cols-2">
              {visits.map((visit) => (
                <div
                  key={visit.id}
                  className="bg-white border rounded-xl p-5 shadow-sm"
                >
                  <div className="flex justify-between items-start gap-3">
                    <h3 className="text-lg font-semibold">
                      {visit.name}
                    </h3>

                    <span className="text-xs bg-indigo-50 text-indigo-700 px-3 py-1 rounded-full">
                      {visit.status}
                    </span>
                  </div>

                  <p className="text-sm text-gray-600 mt-4">
                    <strong>Profile:</strong>{" "}
                    <a
                      href={visit.profileUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-indigo-600 break-all hover:underline"
                    >
                      Open LinkedIn Profile
                    </a>
                  </p>

                  <p className="text-sm text-gray-600 mt-2">
                    <strong>Visit Date:</strong> {visit.visitDate}
                  </p>

                  <p className="text-sm text-gray-600 mt-2">
                    <strong>Notes:</strong> {visit.notes || "No notes"}
                  </p>

                  <div className="flex gap-4 mt-5">
                    <button
                      onClick={() => handleEdit(visit)}
                      className="text-indigo-600 font-medium hover:underline"
                    >
                      Edit
                    </button>

                    <button
                      onClick={() => handleDelete(visit.id)}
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
