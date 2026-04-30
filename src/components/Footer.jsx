import React from 'react';

const Footer = () => {
  return (
    <footer className="bg-slate-950 py-8 border-t border-slate-800">
      <div className="container mx-auto px-6 md:px-12 flex flex-col items-center justify-center">
        <p className="text-slate-500 text-sm font-mono text-center">
          Designed & Built by Ganesh Dahiphale
        </p>
        <p className="text-slate-600 text-xs mt-2">
          © {new Date().getFullYear()} All rights reserved.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
