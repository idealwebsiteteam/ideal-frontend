import * as React from "react";

export function ImageTab({ label, isActive }) {
  return (
    <div className={`gap-2.5 self-stretch px-2 py-1 my-auto ${isActive ? 'text-black border-b border-black' : 'text-neutral-400'}`}>
      {label}
    </div>
  );
}