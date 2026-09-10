export default function PageHeader({ title, subtitle }: any) {
  return (
    <div className="pt-20  text-center bg-black text-white">
      <h1 className="text-4xl md:text-5xl font-bold">{title}</h1>
      <p className="mt-4 text-gray-400 max-w-2xl mx-auto">
        {subtitle}
      </p>
    </div>
  );
}