import React from "react";

export function Footer() {
  return (
    <footer className="ui-border-t ui-border-neutral-800 ui-px-6 ui-py-6 ui-text-sm ui-text-neutral-400">
      <div className="ui-max-w-7xl ui-mx-auto">© {new Date().getFullYear()} My MFE Shell</div>
    </footer>
  );
}

export default Footer;
