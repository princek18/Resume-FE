import React, { useState } from "react";
import Header from "../components/Header";
import Modal from "../components/Modal";
import { uploadResumeDetails, getResumeById, getResumeByName } from "../api";
import { getToken, getUserFromSession } from "../utils/session";

export default function Dashboard() {
  const user = getUserFromSession();
  const token = getToken();

  const [form, setForm] = useState({
    name: "",
    current_job_title: "",
    current_job_description: "",
    current_job_company: "",
  });
  const [snack, setSnack] = useState(null);

  const [resumeId, setResumeId] = useState("");
  const [resumeModal, setResumeModal] = useState({ open: false, data: null });

  const [searchName, setSearchName] = useState("");
  const [searchResult, setSearchResult] = useState({
    message: null,
    resumes: [],
  });

  async function submitResume(e) {
    e.preventDefault();
    // basic validation: name should contain first and last
    const nm = (form.name || "").trim();
    if (!nm || nm.split(" ").length < 2) {
      setSnack({
        type: "error",
        text: "Candidate name must include first and last name",
      });
      setTimeout(() => setSnack(null), 2000);
      return;
    }
    if (
      !form.current_job_title ||
      !form.current_job_company ||
      !form.current_job_description
    ) {
      setSnack({ type: "error", text: "All fields are required" });
      setTimeout(() => setSnack(null), 2000);
      return;
    }

    const res = await uploadResumeDetails(form, token);
    if (res && res.data && res.data.resumeId) {
      setSnack({
        type: "success",
        text: `${res.message} Resume ID: ${res.data.resumeId}`,
      });
      setForm({
        name: "",
        current_job_title: "",
        current_job_description: "",
        current_job_company: "",
      });
    } else setSnack({ type: "error", text: res?.data?.error || res?.message });
    setTimeout(() => setSnack(null), 2000);
  }

  async function fetchById() {
    if (!resumeId) {
      setSnack({ type: "error", text: "Please enter a resume ID" });
      setTimeout(() => setSnack(null), 2000);
      return;
    }
    const res = await getResumeById(resumeId, token);
    if (res && res.data && res.data.id)
      setResumeModal({ open: true, data: res.data });
    else setSnack({ type: "error", text: res?.data?.error || res?.message });
    setTimeout(() => setSnack(null), 2000);
  }

  async function searchByName() {
    if (!searchName) {
      setSnack({ type: "error", text: "Please enter a name to search" });
      setTimeout(() => setSnack(null), 2000);
      return;
    }
    const res = await getResumeByName(searchName, token);
    if (res && res.data && Array.isArray(res.data.resumes)) {
      setSearchResult({ message: res.message, resumes: res.data.resumes });
    } else {
      setSnack({ type: "error", text: res?.data?.error || res?.message });
      setTimeout(() => setSnack(null), 2000);
    }
  }

  return (
    <div>
      <Header />
      <main className="container">
        <h3>Welcome, {user?.name}</h3>

        <section className="card">
          <h4>Upload Resume Details</h4>
          <form onSubmit={submitResume} className="centerFlex">
            <input
              placeholder="Candidate name (First Last)"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
            />
            <input
              placeholder="Current job title"
              value={form.current_job_title}
              onChange={(e) =>
                setForm({ ...form, current_job_title: e.target.value })
              }
            />
            <input
              placeholder="Current job company"
              value={form.current_job_company}
              onChange={(e) =>
                setForm({ ...form, current_job_company: e.target.value })
              }
            />
            <textarea
              placeholder="Current job description"
              value={form.current_job_description}
              onChange={(e) =>
                setForm({ ...form, current_job_description: e.target.value })
              }
            />
            <button type="submit">Upload</button>
          </form>
        </section>

        <section className="card">
          <h4>Find Resumes</h4>
          <div className="row centerFlex">
            <input
              placeholder="Resume ID"
              value={resumeId}
              onChange={(e) => setResumeId(e.target.value)}
            />
            <button onClick={fetchById} type="button" style={{ width: "7rem" }}>
              Get by ID
            </button>
          </div>

          <div className="centerFlex">
            <input
              placeholder="Full name (First Last)"
              value={searchName}
              onChange={(e) => setSearchName(e.target.value)}
            />
            <button
              onClick={searchByName}
              type="button"
              style={{ width: "8rem" }}
            >
              Search by name
            </button>
          </div>

          {searchResult.message && (
            <div className="muted">{searchResult.message}</div>
          )}
          {searchResult.resumes.length > 0 && (
            <table className="result-table">
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Name</th>
                  <th>Title</th>
                  <th>Company</th>
                  <th>Created</th>
                </tr>
              </thead>
              <tbody>
                {searchResult.resumes.map((r) => (
                  <tr key={r.id}>
                    <td>{r.id}</td>
                    <td>{r.name}</td>
                    <td>{r.current_job_title}</td>
                    <td>{r.current_job_company}</td>
                    <td>{new Date(r.created_at).toLocaleString()}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </section>

        <Modal
          open={resumeModal.open}
          onClose={() => setResumeModal({ open: false, data: null })}
          title="Resume Details"
        >
          {resumeModal.data && (
            <div>
              <p>
                <strong>Name:</strong> {resumeModal.data.name}
              </p>
              <p>
                <strong>Title:</strong> {resumeModal.data.current_job_title}
              </p>
              <p>
                <strong>Company:</strong> {resumeModal.data.current_job_company}
              </p>
              <p>{resumeModal.data.current_job_description}</p>
            </div>
          )}
        </Modal>

        {snack && <div className={"snack " + snack.type}>{snack.text}</div>}
      </main>
    </div>
  );
}
