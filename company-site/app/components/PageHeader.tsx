export default function PageHeader({ title, subtitle }: any) {
  return (
    <div className="pt-24 pb-12 text-center bg-neutral-100 text-black">
      <h1 className="text-4xl md:text-5xl font-bold text-gray-900">{title}</h1>
      <p className="mt-4 text-gray-600 max-w-2xl mx-auto">
        {subtitle}
      </p>
    </div>
  );
}