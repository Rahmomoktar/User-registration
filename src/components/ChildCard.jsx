export default function ChildCard({ child, index }) {
  // Bold high-visibility solid border accents instead of soft gradients
  const borderColors = ["border-red-600", "border-blue-600", "border-green-600", "border-amber-600", "border-purple-600"];
  const bgColors = ["bg-red-600", "bg-blue-600", "bg-green-600", "bg-amber-600", "bg-purple-600"];
  
  const accentBorder = borderColors[index % borderColors.length];
  const accentBg = bgColors[index % bgColors.length];

  return (
    <div className={`bg-white border-2 ${accentBorder} rounded-xl overflow-hidden shadow-sm`}>
      <div className="p-4 space-y-3">
        <div className="flex items-center space-x-3">
          {/* Circular Badge */}
          <div className={`w-10 h-10 rounded-full ${accentBg} flex items-center justify-center text-white font-black text-base shadow-sm`}>
            {child.name ? child.name.charAt(0).toUpperCase() : "?"}
          </div>
          <div>
            <h4 className="font-extrabold text-black text-base leading-tight">
              {child.name || "Unnamed Child"}
            </h4>
            <p className="text-xs font-bold text-slate-500">
              Child Position: #{index + 1}
            </p>
          </div>
        </div>

        {/* Info Box */}
        <div className="bg-slate-100 border border-slate-300 p-2.5 rounded flex justify-between items-center text-xs text-black">
          <span className="font-bold text-slate-600">Date of Birth:</span>
          <span className="font-extrabold text-black">{child.dob || "Not Provided"}</span>
        </div>
      </div>
    </div>
  );
}