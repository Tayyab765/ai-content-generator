export default function PromptCard({ prompt, model }) {
  const modelLabels = {
    'flux-pro': 'FLUX Pro',
    'flux-ultra': 'FLUX Ultra',
    'stable-diffusion': 'Stable Diffusion',
    'midjourney': 'Midjourney',
  };

  return (
    <div className="bg-white rounded-2xl p-6 md:p-8 border border-border shadow-sm dark:border-slate-800 dark:bg-slate-900 dark:shadow-none">
      <div className="mb-4">
        <h2 className="text-xl md:text-2xl font-bold text-text mb-3 dark:text-slate-100">
          ✨ Generated Prompt
        </h2>
        <p className="text-text leading-relaxed text-base md:text-lg dark:text-slate-200">
          {prompt}
        </p>
      </div>

      <div className="flex flex-wrap items-center gap-3 pt-4 border-t border-border dark:border-slate-800">
        <span className="text-xs font-semibold text-gray-500 uppercase tracking-wider dark:text-slate-400">
          Model Used:
        </span>
        <span className="inline-block px-4 py-2 bg-sidebar text-primary rounded-lg font-semibold text-sm dark:bg-slate-950 dark:text-orange-300">
          {modelLabels[model] || model}
        </span>
        <span className="text-xs text-gray-400 dark:text-slate-500">
          {new Date().toLocaleTimeString()}
        </span>
      </div>
    </div>
  );
}
