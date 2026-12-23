
"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { onAuthStateChanged } from "firebase/auth";
import { auth } from "../../../lib/firebase";

const API_URL = "http://localhost:5000/api/campaign-analytics";

export default function CampaignAnalyticsPage() {
  const router = useRouter();

  const [user, setUser] = useState(null);
  const [campaigns, setCampaigns] = useState([]);
  const [editingId, setEditingId] = useState(null);
  const [loading, setLoading] = useState(true);

  const initialForm = {
    campaignName: "",
    campaignType: "Email",
    totalContacts: "",
    activeCampaigns: "",
    completedCampaigns: "",
    openRate: "",
    replyRate: "",
    status: "Active",
  };

  const [form, setForm] = useState(initialForm);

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

    const responseText = await response.text();

    let data;

    try {
      data = JSON.parse(responseText);
    } catch {
      throw new Error(
        `Invalid server response (${response.status}). Check backend API URL and route.`
      );
    }

    if (!response.ok) {
      throw new Error(data.message || "API request failed");
    }

    return data;
  };

  const loadCampaigns = async (currentUser) => {
    try {
      const data = await apiRequest(currentUser);
      setCampaigns(data.campaigns || []);
    } catch (error) {
      console.error("Load campaigns error:", error);
      alert(error.message || "Could not load campaign analytics.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      if (currentUser) {
        setUser(currentUser);
        loadCampaigns(currentUser);
      } else {
        setUser(null);
        setLoading(false);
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
      const campaignData = {
        ...form,
        totalContacts: Number(form.totalContacts),
        activeCampaigns: Number(form.activeCampaigns),
        completedCampaigns: Number(form.completedCampaigns),
        openRate: Number(form.openRate),
        replyRate: Number(form.replyRate),
      };

      if (editingId) {
        await apiRequest(user, `/${editingId}`, {
          method: "PUT",
          body: JSON.stringify(campaignData),
        });

        alert("Campaign updated successfully!");
      } else {
        await apiRequest(user, "", {
          method: "POST",
          body: JSON.stringify(campaignData),
        });

        alert("Campaign saved successfully!");
      }

      setForm(initialForm);
      setEditingId(null);
      await loadCampaigns(user);
    } catch (error) {
      console.error("Save campaign error:", error);
      alert(error.message || "Something went wrong. Please try again.");
    }
  };

  const handleEdit = (campaign) => {
    setForm({
      campaignName: campaign.campaignName || "",
      campaignType: campaign.campaignType || "Email",
      totalContacts: String(campaign.totalContacts ?? ""),
      activeCampaigns: String(campaign.activeCampaigns ?? ""),
      completedCampaigns: String(campaign.completedCampaigns ?? ""),
      openRate: String(campaign.openRate ?? ""),
      replyRate: String(campaign.replyRate ?? ""),
      status: campaign.status || "Active",
    });

    setEditingId(campaign.id);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleDelete = async (id) => {
    if (!user) return;

    if (!confirm("Are you sure you want to delete this campaign?")) {
      return;
    }

    try {
      await apiRequest(user, `/${id}`, {
        method: "DELETE",
      });

      await loadCampaigns(user);
      alert("Campaign deleted successfully!");
    } catch (error) {
      console.error("Delete campaign error:", error);
      alert(error.message || "Could not delete campaign.");
    }
  };

  const totalCampaigns = campaigns.length;

  const totalContacts = campaigns.reduce(
    (sum, item) => sum + (Number(item.totalContacts) || 0),
    0
  );

  const activeCampaigns = campaigns.filter(
    (item) => item.status === "Active"
  ).length;

  const completedCampaigns = campaigns.filter(
    (item) => item.status === "Completed"
  ).length;

  return (
    <div className="min-h-screen bg-gray-50 p-6 text-gray-900">
      <div className="mx-auto max-w-6xl">
        <h1 className="text-3xl font-bold">Campaign Analytics</h1>

        <p className="mb-8 mt-2 text-gray-600">
          Track campaign performance and manage your campaign records.
        </p>

        <div className="mb-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[
            { title: "Total Campaigns", value: totalCampaigns },
            { title: "Active Campaigns", value: activeCampaigns },
            { title: "Completed Campaigns", value: completedCampaigns },
            { title: "Total Contacts", value: totalContacts },
          ].map((item) => (
            <div
              key={item.title}
              className="rounded-xl border bg-white p-5 shadow-sm"
            >
              <p className="text-sm text-gray-500">{item.title}</p>
              <h2 className="mt-2 text-3xl font-bold">{item.value}</h2>
            </div>
          ))}
        </div>

        <form
          onSubmit={handleSubmit}
          className="mb-10 space-y-4 rounded-xl border bg-white p-6 shadow-sm"
        >
          <h2 className="text-xl font-semibold">
            {editingId ? "Edit Campaign" : "Add Campaign Analytics"}
          </h2>

          <input
            name="campaignName"
            value={form.campaignName}
            onChange={handleChange}
            placeholder="Campaign Name"
            required
            className="w-full rounded-lg border p-3"
          />

          <select
            name="campaignType"
            value={form.campaignType}
            onChange={handleChange}
            className="w-full rounded-lg border p-3"
          >
            <option value="Email">Email Campaign</option>
            <option value="LinkedIn">LinkedIn Campaign</option>
          </select>

          <div className="grid gap-4 sm:grid-cols-2">
            <input
              type="number"
              min="0"
              name="totalContacts"
              value={form.totalContacts}
              onChange={handleChange}
              placeholder="Total Contacts"
              required
              className="rounded-lg border p-3"
            />

            <input
              type="number"
              min="0"
              name="activeCampaigns"
              value={form.activeCampaigns}
              onChange={handleChange}
              placeholder="Active Campaign Count"
              required
              className="rounded-lg border p-3"
            />

            <input
              type="number"
              min="0"
              name="completedCampaigns"
              value={form.completedCampaigns}
              onChange={handleChange}
              placeholder="Completed Campaign Count"
              required
              className="rounded-lg border p-3"
            />

            <input
              type="number"
              min="0"
              max="100"
              name="openRate"
              value={form.openRate}
              onChange={handleChange}
              placeholder="Open Rate (%)"
              required
              className="rounded-lg border p-3"
            />

            <input
              type="number"
              min="0"
              max="100"
              name="replyRate"
              value={form.replyRate}
              onChange={handleChange}
              placeholder="Reply Rate (%)"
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
            <option value="Active">Active</option>
            <option value="Completed">Completed</option>
            <option value="Paused">Paused</option>
          </select>

          <div className="flex flex-wrap gap-3">
            <button
              type="submit"
              className="rounded-lg bg-indigo-600 px-6 py-3 text-white hover:bg-indigo-700"
            >
              {editingId ? "Update Campaign" : "Save Campaign"}
            </button>

            {editingId && (
              <button
                type="button"
                onClick={() => {
                  setForm(initialForm);
                  setEditingId(null);
                }}
                className="rounded-lg border px-6 py-3"
              >
                Cancel
              </button>
            )}
          </div>
        </form>

        <h2 className="mb-4 text-xl font-semibold">Campaign Records</h2>

        {loading ? (
          <p>Loading campaigns...</p>
        ) : campaigns.length === 0 ? (
          <p className="rounded-lg border bg-white p-6 text-gray-500">
            No campaign records added yet.
          </p>
        ) : (
          <div className="grid gap-4 md:grid-cols-2">
            {campaigns.map((campaign) => (
              <div
                key={campaign.id}
                className="rounded-xl border bg-white p-5 shadow-sm"
              >
                <div className="flex flex-wrap justify-between gap-2">
                  <h3 className="text-lg font-semibold">
                    {campaign.campaignName}
                  </h3>

                  <span className="rounded-full bg-indigo-50 px-3 py-1 text-sm text-indigo-700">
                    {campaign.status}
                  </span>
                </div>

                <p className="mt-2 text-sm text-gray-500">
                  Type: {campaign.campaignType}
                </p>

                <div className="mt-4 grid grid-cols-2 gap-3 text-sm">
                  <p>Total Contacts: <strong>{campaign.totalContacts}</strong></p>
                  <p>Active: <strong>{campaign.activeCampaigns}</strong></p>
                  <p>Completed: <strong>{campaign.completedCampaigns}</strong></p>
                  <p>Open Rate: <strong>{campaign.openRate}%</strong></p>
                  <p>Reply Rate: <strong>{campaign.replyRate}%</strong></p>
                </div>

                <div className="mt-5 flex gap-3">
                  <button
                    type="button"
                    onClick={() => handleEdit(campaign)}
                    className="rounded-lg bg-blue-600 px-4 py-2 text-white"
                  >
                    Edit
                  </button>

                  <button
                    type="button"
                    onClick={() => handleDelete(campaign.id)}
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
