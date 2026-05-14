// A reusable input box component
// Props: label, type, value, onChange, placeholder, error
export default function InputField({ label, type = "text", value, onChange, placeholder, error }) {
  return (
    <div className="flex flex-col gap-1">
      <label className="text-sm font-medium text-slate-700">{label}</label>
      <input
        type={type}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        className={`px-4 py-2.5 rounded-lg border text-sm outline-none transition-all
          focus:ring-2 focus:ring-indigo-400
          ${error
            ? "border-red-400 bg-red-50 focus:ring-red-300"
            : "border-slate-300 bg-white focus:border-indigo-400"
          }`}
      />
      {/* Show error message if there is one */}
      {error && <p className="text-xs text-red-500">{error}</p>}
    </div>
  );
}
