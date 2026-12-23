
"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { onAuthStateChanged } from "firebase/auth";
import { auth } from "../../../lib/firebase";

const API_URL = "http://localhost:5000/api/daily-activity-controls";

export default function DailyActivityControlsPage() {
  const router = useRouter();

  const [user, setUser] = useState(null);
  const [activities, setActivities] = useState([]);
  const [editingId, setEditingId] = useState(null);
  const [loading, setLoading] = useState(true);

  const initialForm = {
    activityName: "LinkedIn Connection Requests",
    dailyLimit: "",
    completedToday: "",
    status: "Enabled",
    notes: "",
  };

  const [form, setForm] = useState(initialForm);

  const getHeaders = async (currentUser) => {
    const token = await currentUser.getIdToken();

    return {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    };
  };

  const loadActivities = async (currentUser) => {
    try {
      const response = await fetch(API_URL, {
        headers: await getHeaders(currentUser),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Could not load activities");
      }

      setActivities(data.activities || []);
    } catch (error) {
      console.error("Load activities error:", error);
      alert(error.message || "Could not load activity controls.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      if (currentUser) {
        setUser(currentUser);
        loadActivities(currentUser);
      } else {
        setUser(null);
        router.replace("/sign-in");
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

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!user) return;

    try {
      const activityData = {
        ...form,
        dailyLimit: Number(form.dailyLimit),
        completedToday: Number(form.completedToday),
      };

      const response = await fetch(
        editingId ? `${API_URL}/${editingId}` : API_URL,
        {
          method: editingId ? "PUT" : "POST",
          headers: await getHeaders(user),
          body: JSON.stringify(activityData),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Something went wrong");
      }

      alert(
        editingId
          ? "Activity updated successfully!"
          : "Activity saved successfully!"
      );

      setForm(initialForm);
      setEditingId(null);

      await loadActivities(user);
    } catch (error) {
      console.error("Save activity error:", error);
      alert(error.message || "Something went wrong. Please try again.");
    }
  };

  const handleEdit = (activity) => {
    setForm({
      activityName: activity.activityName || "",
      dailyLimit: String(activity.dailyLimit ?? ""),
      completedToday: String(activity.completedToday ?? ""),
      status: activity.status || "Enabled",
      notes: activity.notes || "",
    });

    setEditingId(activity.id);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleDelete = async (id) => {
    if (!user) return;

    if (!confirm("Are you sure you want to delete this activity?")) {
      return;
    }

    try {
      const response = await fetch(`${API_URL}/${id}`, {
        method: "DELETE",
        headers: await getHeaders(user),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Could not delete activity");
      }

      await loadActivities(user);
      alert("Activity deleted successfully!");
    } catch (error) {
      console.error("Delete activity error:", error);
      alert(error.message || "Could not delete activity.");
    }
  };

  const resetForm = () => {
    setForm(initialForm);
    setEditingId(null);
  };

  const totalLimit = activities.reduce(
    (sum, item) => sum + (Number(item.dailyLimit) || 0),
    0
  );

  const totalCompleted = activities.reduce(
    (sum, item) => sum + (Number(item.completedToday) || 0),
    0
  );

  return (
    <div className="min-h-screen bg-gray-50 p-6 text-gray-900">
      <div className="mx-auto max-w-6xl">
        <h1 className="text-3xl font-bold">Daily Activity Controls</h1>

        <p className="mb-8 mt-2 text-gray-600">
          Set and manage daily activity limits for your campaigns.
        </p>

        <div className="mb-8 grid gap-4 sm:grid-cols-2">
          <div className="rounded-xl border bg-white p-5 shadow-sm">
            <p className="text-sm text-gray-500">Total Daily Limits</p>
            <h2 className="mt-2 text-3xl font-bold">{totalLimit}</h2>
          </div>

          <div className="rounded-xl border bg-white p-5 shadow-sm">
            <p className="text-sm text-gray-500">Completed Activities</p>
            <h2 className="mt-2 text-3xl font-bold">{totalCompleted}</h2>
          </div>
        </div>

        <form
          onSubmit={handleSubmit}
          className="mb-10 space-y-4 rounded-xl border bg-white p-6 shadow-sm"
        >
          <h2 className="text-xl font-semibold">
            {editingId ? "Edit Activity" : "Add Daily Activity"}
          </h2>

          <select
            name="activityName"
            value={form.activityName}
            onChange={handleChange}
            className="w-full rounded-lg border p-3"
          >
            <option value="LinkedIn Connection Requests">
              LinkedIn Connection Requests
            </option>
            <option value="Profile Visits">Profile Visits</option>
            <option value="Follow-up Messages">Follow-up Messages</option>
            <option value="Email Campaigns">Email Campaigns</option>
            <option value="Other Activities">Other Activities</option>
          </select>

          <div className="grid gap-4 sm:grid-cols-2">
            <input
              type="number"
              min="0"
              name="dailyLimit"
              value={form.dailyLimit}
              onChange={handleChange}
              placeholder="Daily Limit"
              required
              className="rounded-lg border p-3"
            />

            <input
              type="number"
              min="0"
              name="completedToday"
              value={form.completedToday}
              onChange={handleChange}
              placeholder="Completed Today"
              required
              className="rounded-lg border p-3"
            />
          </div>

          <select
            name="status"
            value={form.status}
            onChange={handleChange}
            className="w-full rounded-lg border p-3"
          >
            <option value="Enabled">Enabled</option>
            <option value="Disabled">Disabled</option>
          </select>

          <textarea
            name="notes"
            value={form.notes}
            onChange={handleChange}
            placeholder="Additional Notes"
            rows={3}
            className="w-full rounded-lg border p-3"
          />

          <div className="flex flex-wrap gap-3">
            <button
              type="submit"
              className="rounded-lg bg-indigo-600 px-6 py-3 text-white hover:bg-indigo-700"
            >
              {editingId ? "Update Activity" : "Save Activity"}
            </button>

            {editingId && (
              <button
                type="button"
                onClick={resetForm}
                className="rounded-lg border px-6 py-3"
              >
                Cancel
              </button>
            )}
          </div>
        </form>

        <h2 className="mb-4 text-xl font-semibold">Saved Activities</h2>

        {loading ? (
          <p>Loading activities...</p>
        ) : activities.length === 0 ? (
          <p className="rounded-lg border bg-white p-6 text-gray-500">
            No activities added yet.
          </p>
        ) : (
          <div className="grid gap-4 md:grid-cols-2">
            {activities.map((activity) => (
              <div
                key={activity.id}
                className="rounded-xl border bg-white p-5 shadow-sm"
              >
                <div className="flex flex-wrap justify-between gap-2">
                  <h3 className="text-lg font-semibold">
                    {activity.activityName}
                  </h3>

                  <span className="rounded-full bg-indigo-50 px-3 py-1 text-sm text-indigo-700">
                    {activity.status}
                  </span>
                </div>

                <div className="mt-4 space-y-2 text-sm text-gray-600">
                  <p>
                    Daily Limit: <strong>{activity.dailyLimit}</strong>
                  </p>

                  <p>
                    Completed Today: <strong>{activity.completedToday}</strong>
                  </p>

                  <p>
                    Remaining:{" "}
                    <strong>
                      {Math.max(
                        0,
                        Number(activity.dailyLimit) -
                          Number(activity.completedToday)
                      )}
                    </strong>
                  </p>

                  <p>Notes: {activity.notes || "No notes"}</p>
                </div>

                <div className="mt-5 flex gap-3">
                  <button
                    onClick={() => handleEdit(activity)}
                    className="rounded-lg bg-blue-600 px-4 py-2 text-white"
                  >
                    Edit
                  </button>

                  <button
                    onClick={() => handleDelete(activity.id)}
                    className="rounded-lg bg-red-600 px-4 py-2 text-white"
                  >
                    Delete
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
