
"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { onAuthStateChanged } from "firebase/auth";
import { auth } from "@/lib/firebase";

const API_URL = "http://localhost:5000/api/templates";

export default function EmailTemplatesPage() {
  const router = useRouter();

  const [user, setUser] = useState(null);
  const [templates, setTemplates] = useState([]);
  const [templateName, setTemplateName] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [editingId, setEditingId] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  // Firebase authentication token
  const getAuthHeaders = async (currentUser) => {
    const token = await currentUser.getIdToken();

    return {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    };
  };

  // Load templates from Express backend
  const loadTemplates = async (currentUser) => {
    try {
      const headers = await getAuthHeaders(currentUser);

      const response = await fetch(API_URL, {
        method: "GET",
        headers,
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Unable to load templates");
      }

      setTemplates(data.templates || []);
    } catch (error) {
      console.error("Load templates error:", error);
      setError(error.message || "Could not load templates.");
    } finally {
      setLoading(false);
    }
  };

  // Authentication check
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (currentUser) => {
      if (!currentUser) {
        setLoading(false);
        router.replace("/sign-in");
        return;
      }

      setUser(currentUser);
      await loadTemplates(currentUser);
    });

    return () => unsubscribe();
  }, [router]);

  // Reset form
  const resetForm = () => {
    setTemplateName("");
    setSubject("");
    setMessage("");
    setEditingId(null);
    setError("");
  };

  // Create or update template
  const handleSave = async (e) => {
    e.preventDefault();

    if (!user) return;

    if (
      !templateName.trim() ||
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

      const templateData = {
        templateName: templateName.trim(),
        subject: subject.trim(),
        message: message.trim(),
      };

      const isEditing = Boolean(editingId);

      const response = await fetch(
        isEditing ? `${API_URL}/${editingId}` : API_URL,
        {
          method: isEditing ? "PUT" : "POST",
          headers,
          body: JSON.stringify(templateData),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Unable to save template");
      }

      if (isEditing) {
        setTemplates((previous) =>
          previous.map((template) =>
            template.id === editingId
              ? { ...template, ...data.template }
              : template
          )
        );

        alert("Template updated successfully!");
      } else {
        setTemplates((previous) => [
          data.template,
          ...previous,
        ]);

        alert("Template saved successfully!");
      }

      resetForm();
    } catch (error) {
      console.error("Save template error:", error);
      setError(error.message || "Could not save template.");
    } finally {
      setSaving(false);
    }
  };

  // Edit template
  const handleEdit = (template) => {
    setEditingId(template.id);
    setTemplateName(template.templateName || "");
    setSubject(template.subject || "");
    setMessage(template.message || "");
    setError("");

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  // Delete template
  const handleDelete = async (id) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this template?"
    );

    if (!confirmed || !user) return;

    try {
      setError("");

      const headers = await getAuthHeaders(user);

      const response = await fetch(`${API_URL}/${id}`, {
        method: "DELETE",
        headers,
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Unable to delete template");
      }

      setTemplates((previous) =>
        previous.filter((template) => template.id !== id)
      );

      if (editingId === id) {
        resetForm();
      }

      alert("Template deleted successfully!");
    } catch (error) {
      console.error("Delete template error:", error);
      setError(error.message || "Could not delete template.");
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        Loading templates...
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 p-6 md:p-10">
      <div className="max-w-5xl mx-auto">

        <div className="mb-8">
          <button
            onClick={() => router.push("/dashboard")}
            className="text-indigo-600 mb-4 hover:underline"
          >
            ← Back to Dashboard
          </button>

          <h1 className="text-3xl font-bold text-gray-900">
            Email Templates
          </h1>

          <p className="text-gray-600 mt-2">
            Create and manage reusable email templates.
          </p>
        </div>

        <div className="bg-white rounded-xl shadow-sm border p-6 mb-8">
          <h2 className="text-xl font-semibold mb-5">
            {editingId ? "Edit Template" : "Create New Template"}
          </h2>

          <form onSubmit={handleSave} className="space-y-4">

            <div>
              <label className="block font-medium mb-2">
                Template Name
              </label>

              <input
                type="text"
                value={templateName}
                onChange={(e) => setTemplateName(e.target.value)}
                placeholder="Welcome Email"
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
                rows={6}
                className="w-full border rounded-lg p-3"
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
                className="bg-indigo-600 text-white px-6 py-3 rounded-lg hover:bg-indigo-700 disabled:opacity-50"
              >
                {saving
                  ? "Saving..."
                  : editingId
                    ? "Update Template"
                    : "Save Template"}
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

        <div>
          <h2 className="text-xl font-semibold mb-4">
            Saved Templates ({templates.length})
          </h2>

          {templates.length === 0 ? (
            <div className="bg-white border rounded-xl p-8 text-center text-gray-500">
              No templates found. Create your first email template.
            </div>
          ) : (
            <div className="grid gap-5 md:grid-cols-2">

              {templates.map((template) => (
                <div
                  key={template.id}
                  className="bg-white border rounded-xl p-5 shadow-sm"
                >
                  <h3 className="text-lg font-semibold">
                    {template.templateName}
                  </h3>

                  <p className="text-gray-700 mt-3">
                    <strong>Subject:</strong> {template.subject}
                  </p>

                  <p className="text-gray-600 mt-3 whitespace-pre-wrap">
                    {template.message}
                  </p>

                  <div className="flex gap-3 mt-5">

                    <button
                      onClick={() => handleEdit(template)}
                      className="bg-blue-100 text-blue-700 px-4 py-2 rounded-lg"
                    >
                      Edit
                    </button>

                    <button
                      onClick={() => handleDelete(template.id)}
                      className="bg-red-100 text-red-700 px-4 py-2 rounded-lg"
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
