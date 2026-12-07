export const Screenshot = ({ id, caption, shows, ready = false }) => {
  const src = `/images/screenshots/${id}.png`;
  if (ready) {
    return (
      <figure className="my-6">
        <img src={src} alt={caption || shows} className="rounded-xl border border-gray-200 dark:border-gray-800" />
        {caption && <figcaption className="mt-2 text-sm text-center text-gray-500">{caption}</figcaption>}
      </figure>
    );
  }
  return (
    <div className="my-6 rounded-xl border-2 border-dashed border-gray-300 dark:border-gray-700 p-6 text-sm text-gray-500">
      <div className="font-semibold">Screenshot to add · {id}</div>
      {shows && <div className="mt-1">{shows}</div>}
    </div>
  );
};
