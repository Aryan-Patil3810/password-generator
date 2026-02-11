import { useState } from "react";

const PasswordGenerator = () => {
  const [length, setLength] = useState(12);
  const [includeUpper, setIncludeUpper] = useState(true);
  const [includeLower, setIncludeLower] = useState(true);
  const [includeNumbers, setIncludeNumbers] = useState(true);
  const [includeSymbols, setIncludeSymbols] = useState(false);
  const [password, setPassword] = useState("");

  const generatePassword = () => {
    let chars = "";
    if (includeUpper) chars += "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
    if (includeLower) chars += "abcdefghijklmnopqrstuvwxyz";
    if (includeNumbers) chars += "0123456789";
    if (includeSymbols) chars += "!@#$%^&*()_+-=[]{}|;:,.<>?";

    if (!chars) {
      alert("Select at least one option!");
      return;
    }

    let result = "";
    for (let i = 0; i < length; i++) {
      result += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    setPassword(result);
  };

  const copyToClipboard = () => {
    navigator.clipboard.writeText(password);
    alert("Password copied!");
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-950 text-white">
      <div className="w-full max-w-md bg-gray-900 p-6 rounded-xl shadow-lg space-y-5">
        <h2 className="text-2xl font-bold text-center">🔐 Password Generator</h2>

        <div className="bg-gray-800 p-3 rounded flex justify-between items-center">
          <span className="truncate">{password || "Your password will appear here"}</span>
          <button
            onClick={copyToClipboard}
            className="text-sm bg-blue-600 px-3 py-1 rounded hover:bg-blue-700"
          >
            Copy
          </button>
        </div>

        <div>
          <label>Password Length: {length}</label>
          <input
            type="range"
            min="6"
            max="24"
            value={length}
            onChange={(e) => setLength(e.target.value)}
            className="w-full"
          />
        </div>

        <div className="grid grid-cols-2 gap-2 text-sm">
          <label className="flex items-center gap-2">
            <input type="checkbox" checked={includeUpper} onChange={() => setIncludeUpper(!includeUpper)} />
            Uppercase
          </label>
          <label className="flex items-center gap-2">
            <input type="checkbox" checked={includeLower} onChange={() => setIncludeLower(!includeLower)} />
            Lowercase
          </label>
          <label className="flex items-center gap-2">
            <input type="checkbox" checked={includeNumbers} onChange={() => setIncludeNumbers(!includeNumbers)} />
            Numbers
          </label>
          <label className="flex items-center gap-2">
            <input type="checkbox" checked={includeSymbols} onChange={() => setIncludeSymbols(!includeSymbols)} />
            Symbols
          </label>
        </div>

        <button
          onClick={generatePassword}
          className="w-full bg-green-600 py-2 rounded hover:bg-green-700 font-semibold"
        >
          Generate Password
        </button>
      </div>
    </div>
  );
};

export default PasswordGenerator;