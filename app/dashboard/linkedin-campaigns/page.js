
"use client";

import { useEffect, useState } from "react";
import { onAuthStateChanged } from "firebase/auth";
import {
  collection,
  addDoc,
  getDocs,
  updateDoc,
  deleteDoc,
  doc,
  serverTimestamp,
} from "firebase/firestore";

import { auth, db } from "../../../lib/firebase";

export default function LinkedInCampaignsPage() {
  const [user, setUser] = useState(null);
  const [campaigns, setCampaigns] = useState([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [status, setStatus] = useState("");

  const [form, setForm] = useState({
    campaignName: "",
    targetAudience: "",
    description: "",
  });

  const campaignRef = user
    ? collection(db, "users", user.uid, "linkedinCampaigns")
    : null;

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
      if (!currentUser) setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  async function loadCampaigns(currentUser) {
    try {
      const ref = collection(
        db,
        "users",
        currentUser.uid,
        "linkedinCampaigns"
      );

      const snapshot = await getDocs(ref);

      setCampaigns(
        snapshot.docs.map((item) => ({
          id: item.id,
          ...item.data(),
        }))
      );
    } catch (error) {
      setStatus("Unable to load campaigns. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    if (user) loadCampaigns(user);
  }, [user]);

  function handleChange(e) {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  }

  function resetForm() {
    setForm({
      campaignName: "",
      targetAudience: "",
      description: "",
    });
    setEditingId(null);
  }

  async function handleSubmit(e) {
    e.preventDefault();

    if (!campaignRef) return;

    setSaving(true);
    setStatus("");

    try {
      if (editingId) {
        await updateDoc(
          doc(db, "users", user.uid, "linkedinCampaigns", editingId),
          {
            ...form,
            updatedAt: serverTimestamp(),
          }
        );

        setStatus("Campaign updated successfully!");
      } else {
        await addDoc(campaignRef, {
          ...form,
          status: "Draft",
          createdAt: serverTimestamp(),
        });

        setStatus("Campaign created successfully!");
      }

      resetForm();
      await loadCampaigns(user);
    } catch (error) {
      setStatus("Something went wrong. Please try again.");
    } finally {
      setSaving(false);
    }
  }

  function handleEdit(campaign) {
    setForm({
      campaignName: campaign.campaignName || "",
      targetAudience: campaign.targetAudience || "",
      description: campaign.description || "",
    });

    setEditingId(campaign.id);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  async function handleDelete(id) {
    if (!window.confirm("Are you sure you want to delete this campaign?")) {
      return;
    }

    try {
      await deleteDoc(
        doc(db, "users", user.uid, "linkedinCampaigns", id)
      );

      setStatus("Campaign deleted successfully!");
      await loadCampaigns(user);
    } catch (error) {
      setStatus("Unable to delete campaign.");
    }
  }

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        Loading campaigns...
      </div>
    );
  }

  if (!user) return null;

  return (
    <div className="min-h-screen bg-slate-50 p-5 sm:p-8">
      <div className="mx-auto max-w-5xl">
        <h1 className="text-3xl font-bold text-slate-900">
          LinkedIn Campaign Builder
        </h1>

        <p className="mt-2 text-slate-500">
          Create and manage your LinkedIn outreach campaigns.
        </p>

        <form
          onSubmit={handleSubmit}
          className="mt-8 space-y-5 rounded-xl border border-slate-200 bg-white p-6 shadow-sm"
        >
          <h2 className="text-xl font-bold text-slate-800">
            {editingId ? "Edit Campaign" : "Create New Campaign"}
          </h2>

          <div>
            <label className="mb-2 block text-sm font-semibold">
              Campaign Name
            </label>
            <input
              name="campaignName"
              value={form.campaignName}
              onChange={handleChange}
              placeholder="Enter campaign name"
              required
              className="w-full rounded-lg border border-slate-300 p-3 outline-none focus:border-indigo-500"
            />
          </div>

          <div>
            <label className="mb-2 block text-sm font-semibold">
              Target Audience
            </label>
            <input
              name="targetAudience"
              value={form.targetAudience}
              onChange={handleChange}
              placeholder="e.g. Marketing Managers"
              required
              className="w-full rounded-lg border border-slate-300 p-3 outline-none focus:border-indigo-500"
            />
          </div>

          <div>
            <label className="mb-2 block text-sm font-semibold">
              Campaign Description
            </label>
            <textarea
              name="description"
              value={form.description}
              onChange={handleChange}
              placeholder="Describe your campaign..."
              rows={5}
              required
              className="w-full rounded-lg border border-slate-300 p-3 outline-none focus:border-indigo-500"
            />
          </div>

          <div className="flex flex-wrap gap-3">
            <button
              type="submit"
              disabled={saving}
              className="rounded-lg bg-indigo-600 px-6 py-3 font-semibold text-white hover:bg-indigo-700 disabled:opacity-50"
            >
              {saving
                ? "Saving..."
                : editingId
                ? "Update Campaign"
                : "Save Campaign"}
            </button>

            {editingId && (
              <button
                type="button"
                onClick={resetForm}
                className="rounded-lg border border-slate-300 px-6 py-3 font-semibold"
              >
                Cancel
              </button>
            )}
          </div>

          {status && (
            <p className="rounded-lg bg-indigo-50 p-3 text-sm text-indigo-700">
              {status}
            </p>
          )}
        </form>

        <section className="mt-10">
          <h2 className="mb-5 text-xl font-bold text-slate-900">
            Saved LinkedIn Campaigns ({campaigns.length})
          </h2>

          {campaigns.length === 0 ? (
            <div className="rounded-xl border border-slate-200 bg-white p-8 text-center text-slate-500">
              No campaigns created yet.
            </div>
          ) : (
            <div className="grid gap-5 md:grid-cols-2">
              {campaigns.map((campaign) => (
                <div
                  key={campaign.id}
                  className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm"
                >
                  <div className="flex items-start justify-between gap-3">
                    <h3 className="text-lg font-bold text-slate-800">
                      {campaign.campaignName}
                    </h3>
                    <span className="rounded-full bg-indigo-50 px-3 py-1 text-xs text-indigo-600">
                      {campaign.status || "Draft"}
                    </span>
                  </div>

                  <p className="mt-3 text-sm text-slate-500">
                    <strong>Audience:</strong> {campaign.targetAudience}
                  </p>

                  <p className="mt-3 whitespace-pre-wrap text-sm text-slate-600">
                    {campaign.description}
                  </p>

                  <div className="mt-5 flex gap-3">
                    <button
                      onClick={() => handleEdit(campaign)}
                      className="rounded-lg bg-indigo-50 px-4 py-2 text-sm font-semibold text-indigo-600 hover:bg-indigo-100"
                    >
                      Edit
                    </button>

                    <button
                      onClick={() => handleDelete(campaign.id)}
                      className="rounded-lg bg-red-50 px-4 py-2 text-sm font-semibold text-red-600 hover:bg-red-100"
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
    </div>
  );
}
