import { useState } from "react";
import MoviesList from "./components/movies-list";
import EmailForm from "./components/email-form";
import movies from "./data/movies";

function App() {
  const [email, setEmail] = useState("");
  const [selected, setSelected] = useState("");
  const [comment, setComment] = useState("");
  const [errors, setErrors] = useState({});
  const [submittedData, setSubmittedData] = useState(null);

  const validateEmail = (v) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);

  const resetForm = () => {
    setEmail("");
    setSelected("");
    setComment("");
    setErrors({});
    setSubmittedData(null);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const next = {};
    if (!email.trim()) next.email = "โปรดใส่อีเมลของคุณ";
    else if (!validateEmail(email)) next.email = "รูปแบบอีเมลไม่ถูกต้อง";
    if (!selected) next.movie = "กรุณาเลือกหนังที่คุณชอบ";

    setErrors(next);
    if (Object.keys(next).length) return;

    const picked = movies.find((m) => String(m.id ?? m.title) === String(selected));
    setSubmittedData({
      email: email.trim(),
      movie: picked ?? { title: selected },
      comment: comment.trim() || null,
    });
  };

  if (submittedData) {
    const m = submittedData.movie;
    return (
      <main className="min-h-screen bg-slate-50 dark:bg-slate-900 p-6">
        <div className="max-w-2xl mx-auto mt-10 p-6 bg-white dark:bg-slate-800 rounded-lg shadow">
          <h2 className="text-2xl font-semibold text-slate-800 dark:text-slate-100 mb-4">
            สรุปข้อมูลที่ส่ง
          </h2>

          <div className="space-y-3 text-slate-700 dark:text-slate-200">
            <p>
              <span className="font-medium">อีเมล:</span> {submittedData.email}
            </p>
            <p>
              <span className="font-medium">ภาพยนตร์ที่เลือก:</span>{" "}
              {m.title} {m.year ? `(${m.year})` : ""}{" "}
              {m.director ? <span className="text-sm text-slate-400">• Directed by {m.director}</span> : null}
            </p>
            <p>
              <span className="font-medium">ความคิดเห็น:</span>{" "}
              {submittedData.comment ?? "-"}
            </p>
          </div>

          <div className="mt-6 flex gap-3">
            <button
              onClick={resetForm}
              className="inline-flex items-center px-4 py-2 bg-blue-600 text-white rounded-md shadow-sm hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-400"
            >
              เริ่มแบบสำรวจใหม่
            </button>
          </div>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-slate-50 dark:bg-slate-900 p-6">
      <form
        onSubmit={handleSubmit}
        noValidate
        className="max-w-2xl mx-auto mt-10 p-6 bg-white dark:bg-slate-800 rounded-lg shadow"
      >
        <h1 className="text-2xl font-semibold text-slate-800 dark:text-slate-100 mb-2">
          Movie Survey
        </h1>
        <p className="text-sm text-slate-500 dark:text-slate-400 mb-6">
          เลือกภาพยนตร์ที่คุณชอบและฝากอีเมลสำหรับติดต่อ (ความคิดเห็นไม่บังคับ)
        </p>

        <EmailForm email={email} setEmail={setEmail} error={errors.email} />

        <MoviesList
          selected={selected}
          setSelected={setSelected}
          comment={comment}
          setComment={setComment}
          errorMovie={errors.movie}
        />

        <div className="mt-6 flex items-center gap-3">
          <button
            type="submit"
            className="inline-flex items-center px-4 py-2 bg-blue-600 text-white rounded-md shadow-sm hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-400"
          >
            ส่งแบบสำรวจ
          </button>

          <button
            type="button"
            onClick={resetForm}
            className="inline-flex items-center px-4 py-2 bg-white text-slate-700 border border-slate-200 rounded-md hover:bg-slate-50 dark:bg-slate-700 dark:text-slate-100 dark:border-slate-600"
          >
            รีเซ็ต
          </button>
        </div>
      </form>
    </main>
  );
}

export default App;