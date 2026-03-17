interface InputFieldProps {
  label: string
  type?: string
  value: string
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void
  placeholder?: string
  erreur?: string 
  name?: string
}

function InputField({ label, type = "text", value, onChange, placeholder, erreur, name }: InputFieldProps) {
  return (
    <div className="flex flex-col gap-1 mb-4">
      <label className="text-sm font-medium text-gray-700">
        {label}
      </label>

      <input
        type={type}
        value={value}
        onChange={onChange}
        name={name}
        placeholder={placeholder}
        className="bg-white !text-gray-900 placeholder:text-gray-400 text-base border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-green-500"
      />

      {erreur && (
        <span className="text-red-500 text-xs">{erreur}</span>
      )}
    </div>
  )
}

export default InputField
