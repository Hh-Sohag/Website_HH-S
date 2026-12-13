/* Shared icon library (inline SVG, no external requests).
   window.ICONS.tech   : brand-coloured technology logos  { id: [label, svg] }
   window.ICONS.line   : single-colour line icons that inherit currentColor { id: svg }
   window.ICONS.social : social / contact icons { id: svg }
   Must load before the page scripts. */
(function(){
  var L='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">';
  var T='<svg viewBox="0 0 48 48" aria-hidden="true" focusable="false">';
  window.ICONS={
    tech:{
      html5:["HTML5",T+'<path d="M8 6h32l-3 34-13 4-13-4z" fill="#E44D26"/><path d="M24 9v32l10.500-3.200L37 9z" fill="#F16529"/><path d="M32 17H16l.4 4.500h15.200l-.8 9.700-6.800 2-6.800-2-.4-5h4.500l.2 2.600 2.500.7 2.500-.7.3-3.300H16.700z" fill="#fff"/></svg>'],
      css3:["CSS3",T+'<path d="M8 6h32l-3 34-13 4-13-4z" fill="#2965F1"/><path d="M24 9v32l10.500-3.200L37 9z" fill="#33A9DC"/><path d="M32 17H16l.4 4.500h11l-.4 4.500H16.800l.4 4.500h9l-.2 3-3 .9-3-.9-.2-2.400h-4.400l.5 5.700 7.100 2.100 7.100-2.100.9-10.400.4-4.400z" fill="#fff"/></svg>'],
      javascript:["JavaScript",T+'<rect x="6" y="6" width="36" height="36" rx="5" fill="#F7DF1E"/><text x="40" y="40" text-anchor="end" font-family="Arial,sans-serif" font-weight="700" font-size="19" fill="#1c1630">JS</text></svg>'],
      git:["Git",T+'<path d="M24.600 4.300a3 3 0 0 0-4.200 0L4.300 20.400a3 3 0 0 0 0 4.200l19.100 19.100a3 3 0 0 0 4.200 0l16.100-16.100a3 3 0 0 0 0-4.200z" fill="#F05032"/><g stroke="#fff" stroke-width="2.600" fill="none" stroke-linecap="round"><path d="M18 18l11 11M26 12.500v16"/></g><g fill="#fff"><circle cx="26" cy="12.500" r="3"/><circle cx="18" cy="18" r="3"/><circle cx="29" cy="29" r="3"/></g></svg>'],
      github:["GitHub",T+'<circle cx="24" cy="24" r="19" fill="currentColor"/><path d="M13 20l1.200-6 5.200 3.500a14 14 0 0 1 9.200 0l5.200-3.500 1.200 6a8 8 0 0 1 1.200 5c0 7-5 10.500-12 10.500s-12-3.500-12-10.500a8 8 0 0 1 1.200-5z" style="fill:var(--bg)"/></svg>'],
      vscode:["VS Code",T+'<path d="M43 9.500L34 5 17.500 20.200 9 13.800 5 15.800v16.400l4 2 8.500-6.400L34 43l9-4.500z" fill="#2489CA"/><path d="M34 14.800v18.400L22.800 24z" fill="#0F5E9C"/></svg>']
    },
    line:{
      code:L+'<path d="M8 8l-5 4 5 4M16 8l5 4-5 4M14 5l-4 14"/></svg>',
      design:L+'<path d="M4 20l4-1 11-11a2.1 2.1 0 0 0-3-3L5 16z"/><path d="M14 7l3 3"/></svg>',
      layers:L+'<path d="M12 3l9 5-9 5-9-5z"/><path d="M3 13l9 5 9-5"/></svg>',
      globe:L+'<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18"/></svg>',
      lock: L+'<rect x="4" y="10" width="16" height="11" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3M12 14v3"/></svg>',
      responsive:L+'<rect x="2.500" y="5" width="13" height="10" rx="1.500"/><path d="M6 19h6M9 15v4"/><rect x="16.500" y="9" width="5" height="10" rx="1.200"/></svg>',
      interface:L+'<rect x="3" y="4" width="18" height="16" rx="2.500"/><path d="M3 9h18M9 9v11"/></svg>',
      accessibility:L+'<circle cx="12" cy="4.500" r="1.800"/><path d="M5 8.500c4.600 1.300 9.400 1.300 14 0M12 9v5m0 0l-3 6m3-6l3 6"/></svg>',
      performance:L+'<path d="M13 3L5 13.500h6L10 21l8-10.500h-6z"/></svg>',
      cap:L+'<path d="M2 9l10-5 10 5-10 5z"/><path d="M6 11.500V16c0 1.500 2.700 3 6 3s6-1.500 6-3v-4.500"/></svg>',
      flag:L+'<path d="M5 21V4M5 4h11l-2 4 2 4H5"/></svg>',
      book:L+'<path d="M4 5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2z"/><path d="M4 19V5M8 7h7"/></svg>',
      rocket:L+'<path d="M14 4c3-1 6-1 6-1s0 3-1 6l-6 6-5-5z"/><path d="M8 11l-4 1 2 2M13 16l-1 4-2-2M7 17c-1.500.500-2.500 2-2.500 3.500C6 20.500 7.500 19.500 8 18"/><circle cx="15" cy="9" r="1.200"/></svg>',
      certificate:L+'<rect x="3" y="4" width="18" height="12" rx="2"/><path d="M7 8h10M7 11h5"/><path d="M15 16l1 5 2-1.500 2 1.500-1-5"/></svg>',
      trophy:L+'<path d="M8 4h8v5a4 4 0 0 1-8 0z"/><path d="M8 5.500H4.500c0 3 1.500 4.500 3.500 4.500M16 5.500h3.500c0 3-1.500 4.500-3.500 4.500M12 13v4M8 20h8M9.500 17h5"/></svg>',
      arrow:L+'<path d="M5 12h14M13 6l6 6-6 6"/></svg>',
      external:L+'<path d="M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5"/></svg>',
      send:L+'<path d="M21 3L10 14M21 3l-7 18-4-7-7-4z"/></svg>',
      plus:L+'<path d="M12 5v14M5 12h14"/></svg>',
      image:L+'<rect x="3" y="4" width="18" height="16" rx="2.500"/><circle cx="9" cy="10" r="1.800"/><path d="M21 16l-5-5-9 9"/></svg>',
      pin:L+'<path d="M12 21s7-6.200 7-11.500A7 7 0 0 0 5 9.500C5 14.800 12 21 12 21z"/><circle cx="12" cy="9.500" r="2.500"/></svg>'
    },
    social:{
      github:L+'<path d="M9 19c-4 1.200-4-2-6-2.500m12 4.500v-3.100a2.700 2.700 0 0 0-.8-2.100c2.800-.3 5.800-1.400 5.800-6.200a4.800 4.800 0 0 0-1.300-3.300 4.500 4.500 0 0 0-.1-3.300s-1.100-.3-3.500 1.300a12 12 0 0 0-6.200 0C6.500 2.700 5.400 3 5.400 3a4.500 4.500 0 0 0-.1 3.300A4.800 4.800 0 0 0 4 9.600c0 4.800 3 5.900 5.800 6.200a2.700 2.700 0 0 0-.8 2.100V21"/></svg>',
      linkedin:L+'<rect x="3" y="3" width="18" height="18" rx="3"/><path d="M8 11v5M8 8v.01M12 16v-5m0 2.500c0-1.500 1-2.500 2.300-2.500s2.200 1 2.200 2.500V16"/></svg>',
      facebook:L+'<path d="M14 21v-8h2.700l.5-3.200H14V7.900c0-.9.400-1.600 1.700-1.600H17.400V3.500A20 20 0 0 0 15 3.400c-2.400 0-4 1.500-4 4.100v2.300H8.300V13H11v8z"/></svg>',
      instagram:L+'<rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><path d="M17.500 6.500v.01"/></svg>',
      x:L+'<path d="M4 4l16 16M20 4L4 20"/></svg>',
      email:L+'<rect x="3" y="5" width="18" height="14" rx="2.500"/><path d="M3.500 7l8.500 6 8.500-6"/></svg>'
    }
  };
})();
