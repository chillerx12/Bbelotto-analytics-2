import * as React from "react";
export const Button = React.forwardRef<HTMLButtonElement, React.ButtonHTMLAttributes<HTMLButtonElement>>(({ className = "", ...props }, ref) => (
  <button ref={ref} className={"inline-flex items-center justify-center rounded-2xl text-sm font-medium border border-slate-300 px-4 py-2 "+className} {...props} />
));
Button.displayName="Button";
export default Button;
