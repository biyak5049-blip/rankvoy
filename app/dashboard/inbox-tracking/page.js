
"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { onAuthStateChanged } from "firebase/auth";
import { auth } from "../../../lib/firebase";

const API_URL = "http://localhost:5000/api/inbox-tracking";

export default function InboxTrackingPage() {
  const router = useRouter();

  const [user, setUser] = useState(null);
  const [messages, setMessages] = useState([]);
  const [editingId, setEditingId] = useState(null);
  const [loading, setLoading] = useState(true);

  const [form, setForm] = useState({
    contactName: "",
    profileUrl: "",
    receivedMessage: "",
    replyDraft: "",
    replyStatus: "Unread",
  });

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
        `Server returned an invalid response (${response.status}). Check the backend API URL and route.`
      );
    }

    if (!response.ok) {
      throw new Error(data.message || "API request failed");
    }

    return data;
  };

  const loadMessages = async (currentUser) => {
    try {
      const data = await apiRequest(currentUser);

      setMessages(data.messages || []);
    } catch (error) {
      console.error("Error loading messages:", error);
      alert(error.message || "Could not load messages.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      if (currentUser) {
        setUser(currentUser);
        loadMessages(currentUser);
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
      if (editingId) {
        await apiRequest(user, `/${editingId}`, {
          method: "PUT",
          body: JSON.stringify(form),
        });

        alert("Message updated successfully!");
      } else {
        await apiRequest(user, "", {
          method: "POST",
          body: JSON.stringify(form),
        });

        alert("Message saved successfully!");
      }

      resetForm();
      await loadMessages(user);
    } catch (error) {
      console.error("Error saving message:", error);
      alert(error.message || "Something went wrong. Please try again.");
    }
  };

  const handleEdit = (message) => {
    setForm({
      contactName: message.contactName || "",
      profileUrl: message.profileUrl || "",
      receivedMessage: message.receivedMessage || "",
      replyDraft: message.replyDraft || "",
      replyStatus: message.replyStatus || "Unread",
    });

    setEditingId(message.id);

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  const handleDelete = async (id) => {
    if (!user) return;

    if (!confirm("Are you sure you want to delete this message?")) {
      return;
    }

    try {
      await apiRequest(user, `/${id}`, {
        method: "DELETE",
      });

      await loadMessages(user);
      alert("Message deleted successfully!");
    } catch (error) {
      console.error("Error deleting message:", error);
      alert(error.message || "Could not delete message.");
    }
  };

  const resetForm = () => {
    setForm({
      contactName: "",
      profileUrl: "",
      receivedMessage: "",
      replyDraft: "",
      replyStatus: "Unread",
    });

    setEditingId(null);
  };

  return (
    <div className="min-h-screen bg-gray-50 p-6 text-gray-900">
      <div className="mx-auto max-w-5xl">
        <h1 className="mb-2 text-3xl font-bold">
          Inbox & Reply Tracking
        </h1>

        <p className="mb-8 text-gray-600">
          Manually manage received messages and track reply status.
        </p>

        <form
          onSubmit={handleSubmit}
          className="mb-10 space-y-4 rounded-xl border bg-white p-6 shadow-sm"
        >
          <h2 className="text-xl font-semibold">
            {editingId ? "Edit Message" : "Add New Message"}
          </h2>

          <input
            name="contactName"
            value={form.contactName}
            onChange={handleChange}
            placeholder="Contact Name"
            required
            className="w-full rounded-lg border p-3"
          />

          <input
            name="profileUrl"
            value={form.profileUrl}
            onChange={handleChange}
            placeholder="Email or LinkedIn Profile URL"
            className="w-full rounded-lg border p-3"
          />

          <textarea
            name="receivedMessage"
            value={form.receivedMessage}
            onChange={handleChange}
            placeholder="Received Message"
            required
            rows={3}
            className="w-full rounded-lg border p-3"
          />

          <textarea
            name="replyDraft"
            value={form.replyDraft}
            onChange={handleChange}
            placeholder="Reply Draft"
            rows={3}
            className="w-full rounded-lg border p-3"
          />

          <select
            name="replyStatus"
            value={form.replyStatus}
            onChange={handleChange}
            className="w-full rounded-lg border p-3"
          >
            <option value="Unread">Unread</option>
            <option value="Pending">Pending</option>
            <option value="Replied">Replied</option>
          </select>

          <div className="flex flex-wrap gap-3">
            <button
              type="submit"
              className="rounded-lg bg-indigo-600 px-6 py-3 font-medium text-white hover:bg-indigo-700"
            >
              {editingId ? "Update Message" : "Save Message"}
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

        <h2 className="mb-4 text-xl font-semibold">
          Saved Messages
        </h2>

        {loading ? (
          <p>Loading messages...</p>
        ) : messages.length === 0 ? (
          <p className="rounded-lg border bg-white p-6 text-gray-500">
            No messages added yet.
          </p>
        ) : (
          <div className="space-y-4">
            {messages.map((message) => (
              <div
                key={message.id}
                className="rounded-xl border bg-white p-5 shadow-sm"
              >
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <h3 className="text-lg font-semibold">
                    {message.contactName}
                  </h3>

                  <span className="rounded-full bg-indigo-50 px-3 py-1 text-sm text-indigo-700">
                    {message.replyStatus}
                  </span>
                </div>

                <p className="mt-2 break-all text-sm text-gray-500">
                  {message.profileUrl}
                </p>

                <div className="mt-4">
                  <p className="font-medium">Received Message:</p>
                  <p className="mt-1 whitespace-pre-wrap text-gray-600">
                    {message.receivedMessage}
                  </p>
                </div>

                <div className="mt-4">
                  <p className="font-medium">Reply Draft:</p>
                  <p className="mt-1 whitespace-pre-wrap text-gray-600">
                    {message.replyDraft || "No reply draft added."}
                  </p>
                </div>

                <div className="mt-5 flex gap-3">
                  <button
                    type="button"
                    onClick={() => handleEdit(message)}
                    className="rounded-lg bg-blue-600 px-4 py-2 text-white"
                  >
                    Edit
                  </button>

                  <button
                    type="button"
                    onClick={() => handleDelete(message.id)}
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
