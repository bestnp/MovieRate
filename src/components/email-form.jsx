// ...existing code...
import React from "react";

export default function EmailForm({ email, setEmail, error }) {
  return (
    <div className="mb-6">
      <label
        htmlFor="email"
        className="block text-sm font-medium text-slate-700 dark:text-slate-200 mb-2"
      >
        อีเมล
      </label>
      <input
        id="email"
        type="email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        aria-invalid={!!error}
        className={`w-full p-3 rounded-md border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900
                    text-slate-800 dark:text-slate-100 placeholder-slate-400
                    focus:outline-none focus:ring-2 focus:ring-blue-400 focus:border-blue-400
                    ${error ? "border-red-400 ring-red-100 dark:ring-red-900" : ""}`}
        placeholder="you@example.com"
      />
      {error && (
        <p className="mt-2 text-sm text-red-600" role="alert">
          {error}
        </p>
      )}
    </div>
  );
}
//