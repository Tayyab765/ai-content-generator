export default function GenerateButton({ onClick, loading, disabled }) {
  return (
    <button
      onClick={onClick}
      disabled={disabled || loading}
      className={`w-full py-3 px-4 rounded-xl font-semibold text-white transition-smooth mb-6 dark:text-slate-950 ${
        disabled || loading
          ? 'btn-gradient opacity-50 cursor-not-allowed dark:opacity-60'
          : 'btn-gradient hover:shadow-md active:scale-95 dark:shadow-[0_8px_20px_rgba(255,184,140,0.14)]'
      }`}
      aria-label="Generate images"
      aria-busy={loading}
    >
      {loading ? (
        <div className="flex items-center justify-center gap-2">
          <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin dark:border-slate-950 dark:border-t-transparent"></div>
          <span>Generating...</span>
        </div>
      ) : (
        <div className="flex items-center justify-center gap-2">
          <span>✨</span>
          <span>Generate</span>
        </div>
      )}
    </button>
  );
}
