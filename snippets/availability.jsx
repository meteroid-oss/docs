export const Availability = ({ product, enterprise = false }) => {
  if (enterprise) {
    return (
      <div className="my-4 rounded-xl border border-gray-200 dark:border-gray-800 px-4 py-3 text-sm">
        <span className="font-semibold">Enterprise feature.</span> Available on Meteroid Cloud Enterprise plans and
        with a self-hosted Enterprise license. <a href="https://meteroid.com/talk-to-us">Talk to us</a> to enable it.
      </div>
    );
  }
  const text = product
    ? `Part of the ${product} product: included in selected Meteroid Cloud plans, and with a self-hosted Enterprise license that includes it.`
    : "Included in Meteroid Cloud. Self-hosted, it is part of the Enterprise edition.";
  return (
    <div className="my-4 rounded-xl border border-gray-200 dark:border-gray-800 px-4 py-3 text-sm">
      <span className="font-semibold">Availability.</span> {text}
    </div>
  );
};
