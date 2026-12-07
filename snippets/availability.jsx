export const Availability = ({ plan, addon }) => {
  const label = addon ? `${addon} add-on, on Scale` : plan;
  return (
    <div className="my-4 rounded-xl border border-gray-200 dark:border-gray-800 px-4 py-2.5 text-sm">
      <span className="font-semibold">Availability:</span> {label}
    </div>
  );
};
