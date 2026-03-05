import React from "react";

const SectionHeader = ({ title = "Today's Tasks" }) => {
  // Get current date
  const now = new Date();

  const formattedDate = new Intl.DateTimeFormat("en-US", {
    weekday: "long",
    month: "long",
    day: "numeric",
    year: "numeric",
  }).format(now);

  return (
    <div className="flex flex-col gap-2 mb-8">
      <h2 className="text-4xl font-black text-slate-900 tracking-tight">
        {title}
      </h2>
      <p className="text-base text-slate-500 font-medium">{formattedDate}</p>
    </div>
  );
};

export default SectionHeader;
