export const ease = "ease-[cubic-bezier(0.22,1,0.36,1)]";
const focus =
  "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white";
// Main button: 8px vertical, 12px horizontal padding
export const btnPrimary = `button-md inline-block rounded-lg bg-[#FFFFFF] px-3 py-2 text-black transition-[transform,opacity] duration-300 ${ease} hover:scale-[1.02] hover:opacity-90 active:scale-[0.98] motion-reduce:hover:scale-100 motion-reduce:active:scale-100 disabled:opacity-50 ${focus}`;
export const btnSmall = `button-sm inline-block rounded-lg bg-[#FFFFFF] px-3 py-2 text-black transition-[transform,opacity] duration-300 ${ease} hover:scale-[1.02] hover:opacity-90 active:scale-[0.98] motion-reduce:hover:scale-100 motion-reduce:active:scale-100 ${focus}`;
export const ring = focus;
