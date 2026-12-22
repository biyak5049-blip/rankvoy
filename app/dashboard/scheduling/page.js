
"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

import {
  addDoc,
  collection,
  getDocs,
  updateDoc,
  deleteDoc,
  doc,
  serverTimestamp,
} from "firebase/firestore";

import { onAuthStateChanged } from "firebase/auth";
import { auth, db } from "@/lib/firebase";

export default function EmailSchedulingPage() {
  const router = useRouter();

  const [user, setUser] = useState(null);
  const [campaigns, setCampaigns] = useState([]);

  const [campaignName, setCampaignName] = useState("");
  const [recipientEmail, setRecipientEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [scheduledAt, setScheduledAt] = useState("");

  const [editingId, setEditingId] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (currentUser) => {
      if (!currentUser) {
        router.replace("/sign-in");
        setLoading(false);
        return;
      }

      setUser(currentUser);

      await loadCampaigns(currentUser.uid);
      setLoading(false);
    });

    return () => unsubscribe();
  }, [router]);

  async function loadCampaigns(uid) {
    try {
      const campaignsRef = collection(
        db,
        "users",
        uid,
        "scheduledCampaigns"
      );

      const snapshot = await getDocs(campaignsRef);

      const data = snapshot.docs.map((item) => ({
        id: item.id,
        ...item.data(),
      }));

      data.sort(
        (a, b) =>
          new Date(a.scheduledAt).getTime() -
          new Date(b.scheduledAt).getTime()
      );

      setCampaigns(data);
    } catch (error) {
      console.error("Loading error:", error);
      alert("Could not load campaigns.");
    }
  }

  function resetForm() {
    setCampaignName("");
    setRecipientEmail("");
    setSubject("");
    setMessage("");
    setScheduledAt("");
    setEditingId(null);
  }

  async function handleSave(e) {
    e.preventDefault();

    if (!user || saving) return;

    if (
      !campaignName.trim() ||
      !recipientEmail.trim() ||
      !subject.trim() ||
      !message.trim() ||
      !scheduledAt
    ) {
      alert("Please fill in all fields.");
      return;
    }

    const selectedDate = new Date(scheduledAt);

    if (Number.isNaN(selectedDate.getTime())) {
      alert("Please select a valid date and time.");
      return;
    }

    if (selectedDate <= new Date()) {
      alert("Please select a future date and time.");
      return;
    }

    setSaving(true);

    try {
      const campaignsRef = collection(
        db,
        "users",
        user.uid,
        "scheduledCampaigns"
      );

      const campaignData = {
        campaignName: campaignName.trim(),
        recipientEmail: recipientEmail.trim(),
        subject: subject.trim(),
        message: message.trim(),
        scheduledAt: selectedDate.toISOString(),
        status: "Scheduled",
      };

      if (editingId) {
        await updateDoc(
          doc(
            db,
            "users",
            user.uid,
            "scheduledCampaigns",
            editingId
          ),
          {
            ...campaignData,
            updatedAt: serverTimestamp(),
          }
        );

        alert("Campaign updated successfully!");
      } else {
        await addDoc(campaignsRef, {
          ...campaignData,
          createdAt: serverTimestamp(),
        });

        alert("Campaign scheduled successfully!");
      }

      resetForm();
      await loadCampaigns(user.uid);

    } catch (error) {
      console.error("Save error:", error);
      alert("Could not save campaign.");
    } finally {
      setSaving(false);
    }
  }

  function handleEdit(campaign) {
    setEditingId(campaign.id);

    setCampaignName(campaign.campaignName || "");
    setRecipientEmail(campaign.recipientEmail || "");
    setSubject(campaign.subject || "");
    setMessage(campaign.message || "");

    const date = new Date(campaign.scheduledAt);

    const localDate = new Date(
      date.getTime() -
      date.getTimezoneOffset() * 60000
    );

    setScheduledAt(
      localDate.toISOString().slice(0, 16)
    );

    document.getElementById("schedule-form")?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  }

  async function handleDelete(id) {
    const confirmed = window.confirm(
      "Are you sure you want to delete this campaign?"
    );

    if (!confirmed || !user) return;

    try {
      await deleteDoc(
        doc(
          db,
          "users",
          user.uid,
          "scheduledCampaigns",
          id
        )
      );

      if (editingId === id) {
        resetForm();
      }

      await loadCampaigns(user.uid);

      alert("Campaign deleted successfully!");

    } catch (error) {
      console.error("Delete error:", error);
      alert("Could not delete campaign.");
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        Loading scheduled campaigns...
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 p-6 md:p-10">
      <div className="max-w-5xl mx-auto">

        <div className="mb-8">
          <button
            type="button"
            onClick={() => router.push("/dashboard")}
            className="text-indigo-600 mb-4 hover:underline"
          >
            ← Back to Dashboard
          </button>

          <h1 className="text-3xl font-bold text-gray-900">
            Email Scheduling
          </h1>

          <p className="text-gray-600 mt-2">
            Schedule and manage your email campaigns.
          </p>
        </div>

        {/* Campaign Form */}

        <div
          id="schedule-form"
          className="bg-white rounded-xl shadow-sm border p-6 mb-8 scroll-mt-6"
        >
          <h2 className="text-xl font-semibold mb-5">
            {editingId
              ? "Edit Scheduled Campaign"
              : "Schedule New Campaign"}
          </h2>

          <form onSubmit={handleSave} className="space-y-4">

            <div>
              <label className="block font-medium mb-2">
                Campaign Name
              </label>

              <input
                type="text"
                value={campaignName}
                onChange={(e) => setCampaignName(e.target.value)}
                placeholder="Welcome Campaign"
                className="w-full border rounded-lg p-3"
                required
              />
            </div>

            <div>
              <label className="block font-medium mb-2">
                Recipient Email
              </label>

              <input
                type="email"
                value={recipientEmail}
                onChange={(e) => setRecipientEmail(e.target.value)}
                placeholder="example@email.com"
                className="w-full border rounded-lg p-3"
                required
              />
            </div>

            <div>
              <label className="block font-medium mb-2">
                Email Subject
              </label>

              <input
                type="text"
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                placeholder="Welcome to Rankvoy!"
                className="w-full border rounded-lg p-3"
                required
              />
            </div>

            <div>
              <label className="block font-medium mb-2">
                Email Message
              </label>

              <textarea
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Write your email content here..."
                rows={5}
                className="w-full border rounded-lg p-3"
                required
              />
            </div>

            <div>
              <label className="block font-medium mb-2">
                Schedule Date and Time
              </label>

              <input
                type="datetime-local"
                value={scheduledAt}
                onChange={(e) => setScheduledAt(e.target.value)}
                className="w-full border rounded-lg p-3"
                required
              />
            </div>

            <div className="flex flex-wrap gap-3">

              <button
                type="submit"
                disabled={saving}
                className="bg-indigo-600 text-white px-6 py-3 rounded-lg hover:bg-indigo-700 disabled:opacity-50"
              >
                {saving
                  ? "Saving..."
                  : editingId
                    ? "Update Schedule"
                    : "Schedule Campaign"}
              </button>

              {editingId && (
                <button
                  type="button"
                  onClick={resetForm}
                  className="bg-gray-200 px-6 py-3 rounded-lg"
                >
                  Cancel
                </button>
              )}

            </div>

          </form>
        </div>

        {/* Scheduled Campaign List */}

        <div>
          <h2 className="text-xl font-semibold mb-4">
            Scheduled Campaigns ({campaigns.length})
          </h2>

          {campaigns.length === 0 ? (
            <div className="bg-white border rounded-xl p-8 text-center text-gray-500">
              No scheduled campaigns found.
              Schedule your first campaign above.
            </div>
          ) : (

            <div className="grid gap-5 md:grid-cols-2">

              {campaigns.map((campaign) => (
                <div
                  key={campaign.id}
                  className="bg-white border rounded-xl p-5 shadow-sm"
                >
                  <h3 className="text-lg font-semibold text-gray-900">
                    {campaign.campaignName}
                  </h3>

                  <p className="text-gray-700 mt-3">
                    <strong>Recipient:</strong>{" "}
                    {campaign.recipientEmail}
                  </p>

                  <p className="text-gray-700 mt-2">
                    <strong>Subject:</strong>{" "}
                    {campaign.subject}
                  </p>

                  <p className="text-gray-600 mt-3 whitespace-pre-wrap">
                    {campaign.message}
                  </p>

                  <p className="text-sm text-gray-600 mt-4">
                    <strong>Scheduled:</strong>{" "}
                    {new Date(
                      campaign.scheduledAt
                    ).toLocaleString()}
                  </p>

                  <p className="mt-3">
                    <span className="bg-indigo-100 text-indigo-700 px-3 py-1 rounded-full text-sm">
                      {campaign.status}
                    </span>
                  </p>

                  <div className="flex gap-3 mt-5">

                    <button
                      type="button"
                      onClick={() => handleEdit(campaign)}
                      className="bg-blue-100 text-blue-700 px-4 py-2 rounded-lg hover:bg-blue-200"
                    >
                      Edit
                    </button>

                    <button
                      type="button"
                      onClick={() => handleDelete(campaign.id)}
                      className="bg-red-100 text-red-700 px-4 py-2 rounded-lg hover:bg-red-200"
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
    </div>
  );
}
