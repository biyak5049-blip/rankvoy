
"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { onAuthStateChanged } from "firebase/auth";
import {
  collection,
  addDoc,
  getDocs,
  doc,
  updateDoc,
  deleteDoc,
  serverTimestamp,
} from "firebase/firestore";

import { auth, db } from "../../../lib/firebase";

export default function ConnectionWorkflowsPage() {
  const router = useRouter();

  const [user, setUser] = useState(null);
  const [workflows, setWorkflows] = useState([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [message, setMessage] = useState("");

  const [form, setForm] = useState({
    name: "",
    targetAudience: "",
    connectionGoal: "",
    notes: "",
    status: "Draft",
  });

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (currentUser) => {
      if (!currentUser) {
        router.replace("/sign-in");
        return;
      }

      setUser(currentUser);

      try {
        const snapshot = await getDocs(
          collection(db, "users", currentUser.uid, "connectionWorkflows")
        );

        setWorkflows(
          snapshot.docs.map((item) => ({
            id: item.id,
            ...item.data(),
          }))
        );
      } catch (error) {
        console.error(error);
        setMessage("Could not load workflows. Please try again.");
      } finally {
        setLoading(false);
      }
    });

    return () => unsubscribe();
  }, [router]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const resetForm = () => {
    setForm({
      name: "",
      targetAudience: "",
      connectionGoal: "",
      notes: "",
      status: "Draft",
    });
    setEditingId(null);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!user) return;

    setSaving(true);
    setMessage("");

    try {
      const workflowData = {
        ...form,
        updatedAt: serverTimestamp(),
      };

      if (editingId) {
        await updateDoc(
          doc(
            db,
            "users",
            user.uid,
            "connectionWorkflows",
            editingId
          ),
          workflowData
        );

        setMessage("Workflow updated successfully!");
      } else {
        await addDoc(
          collection(db, "users", user.uid, "connectionWorkflows"),
          {
            ...workflowData,
            createdAt: serverTimestamp(),
          }
        );

        setMessage("Workflow saved successfully!");
      }

      const snapshot = await getDocs(
        collection(db, "users", user.uid, "connectionWorkflows")
      );

      setWorkflows(
        snapshot.docs.map((item) => ({
          id: item.id,
          ...item.data(),
        }))
      );

      resetForm();
    } catch (error) {
      console.error(error);
      setMessage("Something went wrong. Please try again.");
    } finally {
      setSaving(false);
    }
  };

  const handleEdit = (workflow) => {
    setForm({
      name: workflow.name || "",
      targetAudience: workflow.targetAudience || "",
      connectionGoal: workflow.connectionGoal || "",
      notes: workflow.notes || "",
      status: workflow.status || "Draft",
    });

    setEditingId(workflow.id);
    setMessage("");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleDelete = async (id) => {
    if (!user) return;

    const confirmed = window.confirm(
      "Are you sure you want to delete this workflow?"
    );

    if (!confirmed) return;

    try {
      await deleteDoc(
        doc(db, "users", user.uid, "connectionWorkflows", id)
      );

      setWorkflows((previous) =>
        previous.filter((workflow) => workflow.id !== id)
      );

      if (editingId === id) resetForm();

      setMessage("Workflow deleted successfully!");
    } catch (error) {
      console.error(error);
      setMessage("Could not delete workflow.");
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        Loading workflows...
      </div>
    );
  }

  return (
    <main className="min-h-screen bg-gray-50 p-6 md:p-10">
      <div className="max-w-5xl mx-auto">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">
            Connection Workflows
          </h1>
          <p className="text-gray-600 mt-2">
            Create and manage your LinkedIn connection workflow plans.
          </p>
        </div>

        <section className="bg-white rounded-xl shadow-sm border p-6 mb-8">
          <h2 className="text-xl font-semibold mb-5">
            {editingId ? "Edit Workflow" : "Create New Workflow"}
          </h2>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-medium mb-2">
                Workflow Name
              </label>
              <input
                name="name"
                value={form.name}
                onChange={handleChange}
                required
                placeholder="Enter workflow name"
                className="w-full border rounded-lg p-3 outline-none focus:ring-2 focus:ring-indigo-500"
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">
                Target Audience
              </label>
              <input
                name="targetAudience"
                value={form.targetAudience}
                onChange={handleChange}
                required
                placeholder="e.g. Marketing Managers"
                className="w-full border rounded-lg p-3 outline-none focus:ring-2 focus:ring-indigo-500"
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">
                Connection Goal
              </label>
              <input
                name="connectionGoal"
                value={form.connectionGoal}
                onChange={handleChange}
                required
                placeholder="e.g. Build professional connections"
                className="w-full border rounded-lg p-3 outline-none focus:ring-2 focus:ring-indigo-500"
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">
                Workflow Notes
              </label>
              <textarea
                name="notes"
                value={form.notes}
                onChange={handleChange}
                rows="3"
                placeholder="Add workflow details..."
                className="w-full border rounded-lg p-3 outline-none focus:ring-2 focus:ring-indigo-500"
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">
                Status
              </label>
              <select
                name="status"
                value={form.status}
                onChange={handleChange}
                className="w-full border rounded-lg p-3 bg-white"
              >
                <option value="Draft">Draft</option>
                <option value="Active">Active</option>
                <option value="Paused">Paused</option>
              </select>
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
                  ? "Update Workflow"
                  : "Save Workflow"}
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
            <p className="mt-4 text-sm text-indigo-700">{message}</p>
          )}
        </section>

        <section>
          <h2 className="text-xl font-semibold mb-5">
            Saved Workflows ({workflows.length})
          </h2>

          {workflows.length === 0 ? (
            <div className="bg-white border rounded-xl p-8 text-center text-gray-500">
              No workflows created yet.
            </div>
          ) : (
            <div className="grid gap-5 md:grid-cols-2">
              {workflows.map((workflow) => (
                <div
                  key={workflow.id}
                  className="bg-white border rounded-xl p-5 shadow-sm"
                >
                  <div className="flex justify-between items-start gap-3">
                    <h3 className="text-lg font-semibold text-gray-900">
                      {workflow.name}
                    </h3>

                    <span className="text-xs bg-indigo-50 text-indigo-700 px-3 py-1 rounded-full">
                      {workflow.status}
                    </span>
                  </div>

                  <p className="text-sm text-gray-600 mt-4">
                    <strong>Audience:</strong> {workflow.targetAudience}
                  </p>

                  <p className="text-sm text-gray-600 mt-2">
                    <strong>Goal:</strong> {workflow.connectionGoal}
                  </p>

                  <p className="text-sm text-gray-600 mt-2">
                    <strong>Notes:</strong> {workflow.notes || "No notes"}
                  </p>

                  <div className="flex gap-3 mt-5">
                    <button
                      onClick={() => handleEdit(workflow)}
                      className="text-indigo-600 font-medium hover:underline"
                    >
                      Edit
                    </button>

                    <button
                      onClick={() => handleDelete(workflow.id)}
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
