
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

export default function EmailTemplatesPage() {
  const router = useRouter();

  const [user, setUser] = useState(null);
  const [templates, setTemplates] = useState([]);
  const [templateName, setTemplateName] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [editingId, setEditingId] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (currentUser) => {
      if (!currentUser) {
        router.replace("/sign-in");
        return;
      }

      setUser(currentUser);
      await loadTemplates(currentUser.uid);
      setLoading(false);
    });

    return () => unsubscribe();
  }, [router]);

  async function loadTemplates(uid) {
    try {
      const templatesRef = collection(
        db,
        "users",
        uid,
        "emailTemplates"
      );

      const snapshot = await getDocs(templatesRef);

      setTemplates(
        snapshot.docs.map((item) => ({
          id: item.id,
          ...item.data(),
        }))
      );
    } catch (error) {
      console.error("Error loading templates:", error);
      alert("Could not load templates.");
    }
  }

  async function handleSave(e) {
    e.preventDefault();

    if (!user) return;

    if (!templateName.trim() || !subject.trim() || !message.trim()) {
      alert("Please fill in all fields.");
      return;
    }

    try {
      const templatesRef = collection(
        db,
        "users",
        user.uid,
        "emailTemplates"
      );

      if (editingId) {
        await updateDoc(
          doc(db, "users", user.uid, "emailTemplates", editingId),
          {
            templateName,
            subject,
            message,
            updatedAt: serverTimestamp(),
          }
        );

        alert("Template updated successfully!");
      } else {
        await addDoc(templatesRef, {
          templateName,
          subject,
          message,
          createdAt: serverTimestamp(),
        });

        alert("Template saved successfully!");
      }

      setTemplateName("");
      setSubject("");
      setMessage("");
      setEditingId(null);

      await loadTemplates(user.uid);
    } catch (error) {
      console.error("Error saving template:", error);
      alert("Could not save template.");
    }
  }

  function handleEdit(template) {
    setEditingId(template.id);
    setTemplateName(template.templateName || "");
    setSubject(template.subject || "");
    setMessage(template.message || "");
  }

  async function handleDelete(id) {
    const confirmed = window.confirm(
      "Are you sure you want to delete this template?"
    );

    if (!confirmed || !user) return;

    try {
      await deleteDoc(
        doc(db, "users", user.uid, "emailTemplates", id)
      );

      await loadTemplates(user.uid);
      alert("Template deleted successfully!");
    } catch (error) {
      console.error("Error deleting template:", error);
      alert("Could not delete template.");
    }
  }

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

            <div className="flex flex-wrap gap-3">
              <button
                type="submit"
                className="bg-indigo-600 text-white px-6 py-3 rounded-lg hover:bg-indigo-700"
              >
                {editingId ? "Update Template" : "Save Template"}
              </button>

              {editingId && (
                <button
                  type="button"
                  onClick={() => {
                    setEditingId(null);
                    setTemplateName("");
                    setSubject("");
                    setMessage("");
                  }}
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
