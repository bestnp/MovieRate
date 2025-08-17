// ...existing code...
import movies from "../data/movies";

export default function MoviesList({
  selected,
  setSelected,
  comment,
  setComment,
  errorMovie,
}) {
  const list = movies;

  return (
    <section className="w-full mt-6 bg-white dark:bg-slate-800 rounded-lg shadow-sm">
      <div className="p-0">
        <h3 className="text-2xl font-semibold text-slate-800 dark:text-slate-100 mb-4">
          Choose your favorite movie
        </h3>

        <ul className="space-y-3">
          {list.length === 0 && <li className="text-slate-500">ไม่พบผลลัพธ์</li>}

          {list.map((movie) => {
            const val = movie.id ?? movie.title;
            return (
              <li key={val}>
                <label className="block cursor-pointer">
                  <input
                    className="sr-only peer"
                    type="radio"
                    name="selectedMovie"
                    value={val}
                    checked={String(selected) === String(val)}
                    onChange={(e) => setSelected(e.target.value)}
                  />
                  <div
                    className="flex items-center justify-between gap-4 p-3 border rounded-lg
                                bg-white dark:bg-slate-900
                                border-slate-200 dark:border-slate-700
                                transition-colors
                                peer-checked:border-blue-500 peer-checked:bg-blue-50 dark:peer-checked:bg-slate-800
                                hover:shadow-sm"
                  >
                    <div>
                      <div className="text-lg font-medium text-slate-800 dark:text-slate-100">
                        {movie.title}
                      </div>
                      <div className="text-sm text-slate-500 dark:text-slate-400">
                        {movie.year} • Directed by {movie.director}
                      </div>
                    </div>

                    <div className="flex items-center">
                      <span className="w-4 h-4 flex-shrink-0" aria-hidden />
                    </div>
                  </div>
                </label>
              </li>
            );
          })}
        </ul>

        {errorMovie && (
          <div className="mt-3 text-sm text-red-600">{errorMovie}</div>
        )}

        <div className="mt-6">
          <label
            htmlFor="comment"
            className="block text-sm font-medium text-slate-700 dark:text-slate-200 mb-2"
          >
            แสดงความคิดเห็น
          </label>
          <textarea
            id="comment"
            value={comment}
            onChange={(e) => setComment(e.target.value)}
            rows={4}
            className="w-full p-3 rounded-md border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900
                       text-slate-800 dark:text-slate-100 placeholder-slate-400
                       focus:outline-none focus:ring-2 focus:ring-blue-400 focus:border-blue-400 resize-vertical"
          />
        </div>
      </div>
    </section>
  );
}