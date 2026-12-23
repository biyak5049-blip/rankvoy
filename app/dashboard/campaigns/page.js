
"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { onAuthStateChanged } from "firebase/auth";
import { auth } from "@/lib/firebase";

const API_URL = "http://localhost:5000/api/campaigns";

export default function CampaignsPage() {
  const router = useRouter();

  const [user, setUser] = useState(null);
  const [campaignName, setCampaignName] = useState("");
  const [recipientEmail, setRecipientEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [campaigns, setCampaigns] = useState([]);
  const [editingId, setEditingId] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  // Get Firebase authentication token
  const getAuthHeaders = async (currentUser) => {
    const token = await currentUser.getIdToken();

    return {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    };
  };

  // Load campaigns from backend
  const loadCampaigns = async (currentUser) => {
    try {
      const headers = await getAuthHeaders(currentUser);

      const response = await fetch(API_URL, {
        method: "GET",
        headers,
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Unable to load campaigns");
      }

      setCampaigns(data.campaigns || []);
    } catch (err) {
      console.error("Load campaigns error:", err);
      setError(err.message || "Unable to load campaigns.");
    } finally {
      setLoading(false);
    }
  };

  // Check authentication
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (currentUser) => {
      if (!currentUser) {
        router.replace("/sign-in");
        setLoading(false);
        return;
      }

      setUser(currentUser);
      await loadCampaigns(currentUser);
    });

    return () => unsubscribe();
  }, [router]);

  // Reset form
  const resetForm = () => {
    setCampaignName("");
    setRecipientEmail("");
    setSubject("");
    setMessage("");
    setEditingId(null);
    setError("");
  };

  // Create or update campaign
  const handleSaveCampaign = async (e) => {
    e.preventDefault();

    if (!user) return;

    if (
      !campaignName.trim() ||
      !recipientEmail.trim() ||
      !subject.trim() ||
      !message.trim()
    ) {
      setError("Please fill in all fields.");
      return;
    }

    setSaving(true);
    setError("");

    try {
      const headers = await getAuthHeaders(user);

      const campaignData = {
        campaignName: campaignName.trim(),
        recipientEmail: recipientEmail.trim(),
        subject: subject.trim(),
        message: message.trim(),
      };

      const isEditing = Boolean(editingId);

      const response = await fetch(
        isEditing ? `${API_URL}/${editingId}` : API_URL,
        {
          method: isEditing ? "PUT" : "POST",
          headers,
          body: JSON.stringify(campaignData),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Unable to save campaign");
      }

      if (isEditing) {
        setCampaigns((previous) =>
          previous.map((campaign) =>
            campaign.id === editingId
              ? { ...campaign, ...data.campaign }
              : campaign
          )
        );
      } else {
        setCampaigns((previous) => [
          data.campaign,
          ...previous,
        ]);
      }

      resetForm();
    } catch (err) {
      console.error("Campaign save error:", err);
      setError(err.message || "Unable to save campaign.");
    } finally {
      setSaving(false);
    }
  };

  // Edit campaign
  const handleEdit = (campaign) => {
    setEditingId(campaign.id);
    setCampaignName(campaign.campaignName || "");
    setRecipientEmail(campaign.recipientEmail || "");
    setSubject(campaign.subject || "");
    setMessage(campaign.message || "");
    setError("");

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  // Delete campaign
  const handleDelete = async (campaignId) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this campaign?"
    );

    if (!confirmed || !user) return;

    try {
      setError("");

      const headers = await getAuthHeaders(user);

      const response = await fetch(`${API_URL}/${campaignId}`, {
        method: "DELETE",
        headers,
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Unable to delete campaign");
      }

      setCampaigns((previous) =>
        previous.filter((campaign) => campaign.id !== campaignId)
      );

      if (editingId === campaignId) {
        resetForm();
      }
    } catch (err) {
      console.error("Delete error:", err);
      setError(err.message || "Unable to delete campaign.");
    }
  };

  if (loading) {
    return <div className="p-8">Loading campaigns...</div>;
  }

  return (
    <main className="min-h-screen bg-gray-50 p-6 md:p-10">
      <div className="mx-auto max-w-5xl">

        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">
            Email Campaign Builder
          </h1>

          <p className="mt-2 text-gray-600">
            Create and manage your email campaigns.
          </p>
        </div>

        <div className="rounded-xl border bg-white p-6 shadow-sm">
          <h2 className="mb-5 text-xl font-semibold text-gray-900">
            {editingId ? "Edit Campaign" : "Create New Campaign"}
          </h2>

          <form onSubmit={handleSaveCampaign} className="space-y-5">

            <div>
              <label className="mb-2 block font-medium">
                Campaign Name
              </label>

              <input
                type="text"
                value={campaignName}
                onChange={(e) => setCampaignName(e.target.value)}
                placeholder="Enter campaign name"
                className="w-full rounded-lg border p-3"
                required
              />
            </div>

            <div>
              <label className="mb-2 block font-medium">
                Recipient Email
              </label>

              <input
                type="email"
                value={recipientEmail}
                onChange={(e) => setRecipientEmail(e.target.value)}
                placeholder="Enter recipient email"
                className="w-full rounded-lg border p-3"
                required
              />
            </div>

            <div>
              <label className="mb-2 block font-medium">
                Email Subject
              </label>

              <input
                type="text"
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                placeholder="Enter email subject"
                className="w-full rounded-lg border p-3"
                required
              />
            </div>

            <div>
              <label className="mb-2 block font-medium">
                Email Message
              </label>

              <textarea
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Write your email message..."
                rows={6}
                className="w-full rounded-lg border p-3"
                required
              />
            </div>

            {error && (
              <p className="text-sm text-red-600">
                {error}
              </p>
            )}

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
                  className="rounded-lg border px-6 py-3 font-semibold text-gray-700"
                >
                  Cancel
                </button>
              )}

            </div>
          </form>
        </div>

        <div className="mt-8 rounded-xl border bg-white p-6 shadow-sm">

          <h2 className="mb-5 text-xl font-semibold text-gray-900">
            Saved Campaigns
          </h2>

          {campaigns.length === 0 ? (
            <p className="text-gray-500">
              No campaigns created yet.
            </p>
          ) : (
            <div className="space-y-4">

              {campaigns.map((campaign) => (
                <div
                  key={campaign.id}
                  className="rounded-lg border p-4"
                >

                  <div className="flex flex-wrap items-center justify-between gap-3">

                    <h3 className="font-semibold text-gray-900">
                      {campaign.campaignName}
                    </h3>

                    <span className="rounded-full bg-yellow-100 px-3 py-1 text-sm text-yellow-800">
                      {campaign.status || "Draft"}
                    </span>

                  </div>

                  <p className="mt-2 text-sm text-gray-600">
                    To: {campaign.recipientEmail || "Not specified"}
                  </p>

                  <p className="mt-2 text-sm text-gray-600">
                    Subject: {campaign.subject}
                  </p>

                  <p className="mt-2 whitespace-pre-wrap text-gray-700">
                    {campaign.message}
                  </p>

                  <div className="mt-4 flex gap-3">

                    <button
                      type="button"
                      onClick={() => handleEdit(campaign)}
                      className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold text-white hover:bg-blue-700"
                    >
                      Edit
                    </button>

                    <button
                      type="button"
                      onClick={() => handleDelete(campaign.id)}
                      className="rounded-lg bg-red-600 px-4 py-2 text-sm font-semibold text-white hover:bg-red-700"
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
    </main>
  );
}
