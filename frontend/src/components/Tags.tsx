type TagProps = {
  name: string;
};

const Tags = ({ name }: TagProps) => {
  return (
    <span className="inline-flex items-center rounded-full bg-emerald-100 px-2.5 py-1 text-[11px] font-medium uppercase tracking-wide text-emerald-700">
      {name}
    </span>
  );
};

export default Tags;
