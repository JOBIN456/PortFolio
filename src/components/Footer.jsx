import React from 'react';
import { portfolioData } from '../data/portfolioData';

export default function Footer() {
  return (
    <footer className="footer">
      <p>{portfolioData.footer}</p>
    </footer>
  );
}
