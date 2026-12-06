export const Availability = ({ product, sandbox = true }) => {
  const cloud = product
    ? `On Meteroid Cloud, it comes with the plans and add-ons that include the ${product} product${sandbox ? ", and every Sandbox tenant can try it" : ""}.`
    : "On Meteroid Cloud, it is available on every plan.";
  const selfHosted = product
    ? `Self-hosted, it needs the Enterprise edition and a license that includes ${product}.`
    : "Self-hosted, it is part of the Enterprise edition, with or without a license.";
  return (
    <div className="my-4 rounded-xl border border-gray-200 dark:border-gray-800 px-4 py-3 text-sm">
      <span className="font-semibold">{product ? `${product} · ` : ""}Availability.</span> {cloud} {selfHosted}
    </div>
  );
};
