import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';

const LINKS = ['About', 'Skills', 'Experience', 'Projects', 'Education', 'Contact'];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  return (
    <header className="navbar">
      <div className="navbar-inner">
        <a href="#home" className="brand" onClick={close}>Jobin Jose</a>

        <button
          type="button"
          className="menu-toggle"
          onClick={() => setOpen(!open)}
          aria-label="Toggle navigation menu"
          aria-expanded={open}
          aria-controls="navbar"
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>

        <nav className={open ? 'nav-links open' : 'nav-links'} id="navbar">
          {LINKS.map((label) => (
            <a key={label} href={`#${label.toLowerCase()}`} onClick={close}>{label}</a>
          ))}
        </nav>
      </div>
    </header>
  );
}
