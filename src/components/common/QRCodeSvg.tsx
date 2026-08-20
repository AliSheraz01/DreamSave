import React from 'react';

interface QRCodeSvgProps {
  value: string;
  size?: number;
}

export const QRCodeSvg: React.FC<QRCodeSvgProps> = ({ value, size = 130 }) => {
  // Generate a clean stylized QR code representation with finder patterns
  return (
    <svg width={size} height={size} viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
      {/* Background */}
      <rect width="100" height="100" rx="12" fill="#FBF9F5" />

      {/* Outer Finder Pattern Top-Left */}
      <rect x="10" y="10" width="24" height="24" rx="4" stroke="#121212" strokeWidth="4" />
      <rect x="16" y="16" width="12" height="12" rx="2" fill="#6E3CBC" />

      {/* Outer Finder Pattern Top-Right */}
      <rect x="66" y="10" width="24" height="24" rx="4" stroke="#121212" strokeWidth="4" />
      <rect x="72" y="16" width="12" height="12" rx="2" fill="#6E3CBC" />

      {/* Outer Finder Pattern Bottom-Left */}
      <rect x="10" y="66" width="24" height="24" rx="4" stroke="#121212" strokeWidth="4" />
      <rect x="16" y="72" width="12" height="12" rx="2" fill="#6E3CBC" />

      {/* Stylized Data Matrix Blocks */}
      <rect x="40" y="10" width="8" height="8" rx="2" fill="#121212" />
      <rect x="52" y="10" width="8" height="8" rx="2" fill="#6E3CBC" />
      <rect x="40" y="26" width="14" height="8" rx="2" fill="#121212" />
      <rect x="10" y="40" width="8" height="8" rx="2" fill="#6E3CBC" />
      <rect x="22" y="40" width="8" height="8" rx="2" fill="#121212" />
      <rect x="34" y="40" width="12" height="8" rx="2" fill="#6E3CBC" />
      <rect x="50" y="40" width="14" height="8" rx="2" fill="#121212" />
      <rect x="68" y="40" width="8" height="8" rx="2" fill="#6E3CBC" />
      <rect x="80" y="40" width="10" height="8" rx="2" fill="#121212" />
      
      <rect x="40" y="54" width="8" height="8" rx="2" fill="#121212" />
      <rect x="52" y="54" width="14" height="8" rx="2" fill="#6E3CBC" />
      <rect x="70" y="54" width="20" height="8" rx="2" fill="#121212" />

      <rect x="40" y="66" width="14" height="8" rx="2" fill="#6E3CBC" />
      <rect x="58" y="66" width="8" height="8" rx="2" fill="#121212" />
      <rect x="70" y="66" width="12" height="8" rx="2" fill="#6E3CBC" />

      <rect x="40" y="80" width="8" height="10" rx="2" fill="#121212" />
      <rect x="52" y="80" width="18" height="10" rx="2" fill="#6E3CBC" />
      <rect x="74" y="80" width="16" height="10" rx="2" fill="#121212" />
    </svg>
  );
};
