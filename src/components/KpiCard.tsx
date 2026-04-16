interface Props {
  title: string;
  value: string;
}

const KpiCard = ({ title, value }: Props) => {
  return (
    <div className="bg-zinc-900/80 backdrop-blur-lg border border-white/10 p-4 rounded-2xl shadow-[0_0_20px_rgba(255,255,255,0.05)]">
      <p className="text-gray-400 text-sm">{title}</p>
      <h2 className="text-2xl font-bold mt-1">{value}</h2>
    </div>
  );
};

export default KpiCard;