const StatCard = ({ title, value, subtitle }) => {
  return (
    <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm hover:shadow-md transition">
      <div className="flex items-start justify-between">
        <div>
          <p className="text-sm font-medium text-slate-500">{title}</p>
          <h3 className="text-3xl font-bold text-slate-900 mt-2">{value}</h3>
          {subtitle && (
            <p className="text-xs text-slate-400 mt-2">{subtitle}</p>
          )}
        </div>

        <div className="h-10 w-10 rounded-xl bg-blue-50 flex items-center justify-center">
          <div className="h-3 w-3 rounded-full bg-blue-600" />
        </div>
      </div>
    </div>
  );
};

export default StatCard;