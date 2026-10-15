import React from 'react';

export function LinkedinIcon({ size = 20, className = '', color = 'currentColor' }) {
  return (
    <svg 
      xmlns="http://www.w3.org/2000/svg" 
      width={size} 
      height={size} 
      viewBox="0 0 24 24" 
      fill="none" 
      stroke={color} 
      strokeWidth="2" 
      strokeLinecap="round" 
      strokeLinejoin="round" 
      className={className}
    >
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
      <rect width="4" height="12" x="2" y="9" />
      <circle cx="4" cy="4" r="2" />
    </svg>
  );
}

export function InstagramIcon({ size = 20, className = '', color = 'currentColor' }) {
  return (
    <svg 
      xmlns="http://www.w3.org/2000/svg" 
      width={size} 
      height={size} 
      viewBox="0 0 24 24" 
      fill="none" 
      stroke={color} 
      strokeWidth="2" 
      strokeLinecap="round" 
      strokeLinejoin="round" 
      className={className}
    >
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  );
}

export function TelegramIcon({ size = 20, className = '', color = 'currentColor' }) {
  return (
    <svg 
      xmlns="http://www.w3.org/2000/svg" 
      width={size} 
      height={size} 
      viewBox="0 0 24 24" 
      fill="none" 
      stroke={color} 
      strokeWidth="2" 
      strokeLinecap="round" 
      strokeLinejoin="round" 
      className={className}
    >
      <path d="M22 2L11 13" />
      <path d="M22 2l-7 20-4-9-9-4 20-7z" />
    </svg>
  );
}

export function WhatsAppIcon({ size = 20, className = '', color = 'currentColor' }) {
  return (
    <svg 
      xmlns="http://www.w3.org/2000/svg" 
      width={size} 
      height={size} 
      viewBox="0 0 24 24" 
      fill="currentColor" 
      className={className}
      style={{ display: 'inline-block', verticalAlign: 'middle' }}
    >
      <path d="M17.472 14.382c-.301-.15-1.78-.878-2.056-.979-.276-.1-.477-.15-.678.15-.201.3-.778.979-.954 1.18-.176.2-.351.226-.652.075-.301-.15-1.272-.469-2.424-1.496-.896-.799-1.501-1.787-1.777-2.261-.276-.474-.03-.73.12-.88.136-.135.301-.351.452-.527.15-.176.201-.301.301-.502.101-.2.05-.376-.025-.526-.075-.15-.678-1.633-.929-2.238-.244-.589-.493-.509-.678-.519-.176-.01-.376-.01-.577-.01-.201 0-.527.075-.803.376s-1.054 1.03-1.054 2.511 1.079 2.912 1.23 3.113c.15.201 2.124 3.244 5.146 4.551.719.311 1.28.497 1.718.636.723.23 1.38.198 1.9.12.58-.088 1.78-.728 2.031-1.431.251-.703.251-1.305.176-1.431-.075-.125-.276-.201-.577-.351zM12.04 2C6.505 2 2.012 6.486 2.012 12.012c0 1.93.551 3.731 1.507 5.257L2 22l4.872-1.479c1.471.884 3.197 1.491 5.168 1.491 5.535 0 10.028-4.486 10.028-10.012S17.575 2 12.04 2zm0 18.289c-1.674 0-3.233-.502-4.542-1.365l-.326-.214-2.887.876.877-2.822-.214-.339c-.95-1.507-1.453-3.268-1.453-5.088 0-4.685 3.811-8.496 8.545-8.496 4.734 0 8.545 3.811 8.545 8.496 0 4.685-3.811 8.951-8.545 8.951z" />
    </svg>
  );
}
