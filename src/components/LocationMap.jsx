import React, { useEffect, useRef, useState } from 'react';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { 
  MapPin, 
  Navigation, 
  Compass, 
  Briefcase, 
  CheckCircle2, 
  Globe2, 
  Layers, 
  Sparkles,
  Home 
} from 'lucide-react';

const LOCATIONS = [
  {
    id: 'ahmedabad',
    name: 'Ahmedabad',
    roleTag: 'Prime Target Hub',
    status: 'Open for On-Site & Hybrid',
    coords: [23.0225, 72.5714],
    color: '#06B6D4',
    badgeClass: 'badge-cyan',
    labelPosition: 'label-bottom',
    description: 'Premier tech and startup capital of Gujarat. Actively seeking senior backend and SaaS roles along the SG Highway, Prahladnagar, and GIFT-adjacent corridors.',
    highlights: ['Startup Ecosystem', 'SaaS Backends', 'On-Site / Hybrid Ready'],
    relocation: 'Immediate (0–15 Days)'
  },
  {
    id: 'gandhinagar',
    name: 'Gandhinagar',
    roleTag: 'GIFT City & Capital Tech Zone',
    status: 'Education Alma Mater & Active Target',
    coords: [23.2156, 72.6369],
    color: '#38BDF8',
    badgeClass: 'badge-cyan',
    labelPosition: 'label-top',
    description: 'Home to GIFT City (India’s international financial & tech hub) and GEC Gandhinagar GTU (my Computer Engineering alma mater). High interest in FinTech and enterprise IT.',
    highlights: ['GIFT City Tech Zone', 'GEC GTU Alma Mater', 'Fintech & Enterprise'],
    relocation: 'Immediate (0–15 Days)'
  },
  {
    id: 'vadodara',
    name: 'Vadodara',
    roleTag: 'Current Engineering Base',
    status: 'Active Base • Kode Creators',
    coords: [22.3072, 73.1812],
    color: '#10B981',
    badgeClass: 'badge-emerald',
    labelPosition: 'label-bottom',
    description: 'Current active engineering base. Leading backend API architectures and healthcare platform engineering at Kode Creators.',
    highlights: ['Current Location', 'Kode Creators Base', 'Enterprise APIs'],
    relocation: 'Active Local Base'
  },
  {
    id: 'surat',
    name: 'Surat',
    roleTag: 'Commercial & Past Tech Base',
    status: 'Past Base (Netizens Tech) • Open for Roles',
    coords: [21.1702, 72.8311],
    color: '#F59E0B',
    badgeClass: 'badge-laravel',
    labelPosition: 'label-bottom',
    description: 'Strong familiarity with Surat’s dynamic software landscape from previous engineering tenure at Netizens Technologies. Open for hybrid and on-site projects.',
    highlights: ['Netizens Tech Track Record', 'E-Commerce & High Volume APIs', 'Open for Opportunities'],
    relocation: 'Immediate (0–15 Days)'
  },
  {
    id: 'bajipura',
    name: 'Bajipura',
    displayName: 'Bajipura (Hometown)',
    roleTag: 'Hometown & Roots',
    status: 'Native Roots • South Gujarat',
    coords: [21.0923, 73.2824],
    color: '#8B5CF6',
    badgeClass: 'badge-violet',
    labelPosition: 'label-bottom',
    description: 'Native hometown in South Gujarat (Surat/Tapi region).',
    highlights: ['Native Roots', 'South Gujarat']
  }
];

export default function LocationMap() {
  const mapContainerRef = useRef(null);
  const mapInstanceRef = useRef(null);
  const markersRef = useRef({});
  const [activeLocationId, setActiveLocationId] = useState('all');

  useEffect(() => {
    if (!mapContainerRef.current) return;

    // Avoid duplicate initialization
    if (mapInstanceRef.current) return;

    // Center of Gujarat Corridor
    const defaultCenter = [22.25, 72.9];
    const defaultZoom = window.innerWidth < 768 ? 7 : 7.6;

    const map = L.map(mapContainerRef.current, {
      center: defaultCenter,
      zoom: defaultZoom,
      zoomControl: false,
      scrollWheelZoom: false,
      attributionControl: true
    });

    mapInstanceRef.current = map;

    // Add zoom control to top-right
    L.control.zoom({ position: 'topright' }).addTo(map);

    // Free High-Resolution Dark Basemap (ESRI World Dark Gray - 100% Free, No API key, No watermark)
    L.tileLayer('https://server.arcgisonline.com/ArcGIS/rest/services/Canvas/World_Dark_Gray_Base/MapServer/tile/{z}/{y}/{x}', {
      attribution: 'Tiles &copy; Esri &mdash; Esri, DeLorme, NAVTEQ',
      maxZoom: 16
    }).addTo(map);

    // Add reference labels layer for cities and borders
    L.tileLayer('https://server.arcgisonline.com/ArcGIS/rest/services/Canvas/World_Dark_Gray_Reference/MapServer/tile/{z}/{y}/{x}', {
      attribution: '',
      maxZoom: 16
    }).addTo(map);

    // Tech Corridor Polyline connecting Gandhinagar -> Ahmedabad -> Vadodara -> Surat -> Bajipura
    const corridorPath = [
      [23.2156, 72.6369], // Gandhinagar
      [23.0225, 72.5714], // Ahmedabad
      [22.3072, 73.1812], // Vadodara
      [21.1702, 72.8311], // Surat
      [21.0923, 73.2824]  // Bajipura (Hometown)
    ];

    L.polyline(corridorPath, {
      color: '#06B6D4',
      weight: 3,
      opacity: 0.8,
      dashArray: '8, 8',
      lineCap: 'round'
    }).addTo(map);

    // Add highlighted radar zones and markers for each city
    LOCATIONS.forEach((loc) => {
      // 1. Highlight circle area (radar pulse glow)
      L.circle(loc.coords, {
        color: loc.color,
        fillColor: loc.color,
        fillOpacity: 0.15,
        radius: loc.id === 'bajipura' ? 10000 : 14000,
        weight: 1.5,
        opacity: 0.7
      }).addTo(map);

      // 2. Custom HTML Marker with smart label position
      const customIcon = L.divIcon({
        className: 'custom-map-marker',
        html: `
          <div class="marker-container" style="--marker-color: ${loc.color};">
            <div class="marker-pulse"></div>
            <div class="marker-core" style="${loc.id === 'bajipura' ? 'border-color: #8B5CF6; box-shadow: 0 0 14px #8B5CF6;' : ''}"></div>
            <div class="marker-label ${loc.labelPosition}">
              ${loc.id === 'bajipura' ? '🏠 ' : ''}${loc.name}
            </div>
          </div>
        `,
        iconSize: [32, 32],
        iconAnchor: [16, 16]
      });

      const popupContent = loc.id === 'bajipura' ? `
        <div style="padding: 10px 14px; min-width: 150px;">
          <div style="font-weight: 800; font-size: 0.95rem; color: #F8FAFC; margin-bottom: 2px;">
            🏠 Bajipura
          </div>
          <div style="font-size: 0.78rem; color: #A78BFA; font-weight: 600;">
            Native Hometown & Roots
          </div>
        </div>
      ` : `
        <div style="padding: 10px 14px; min-width: 175px;">
          <div style="font-weight: 800; font-size: 0.95rem; color: #F8FAFC; margin-bottom: 4px;">
            ${loc.name}
          </div>
          <div style="font-size: 0.78rem; color: #10B981; font-weight: 700; display: flex; align-items: center; gap: 4px;">
            <span>✓</span> Relocation / Joining: ${loc.relocation}
          </div>
        </div>
      `;

      const marker = L.marker(loc.coords, { icon: customIcon })
        .addTo(map)
        .bindPopup(popupContent, {
          className: 'obsidian-leaflet-popup',
          offset: [0, -12]
        });

      marker.on('click', () => {
        setActiveLocationId(loc.id);
      });

      markersRef.current[loc.id] = marker;
    });

    // Invalidate map size after animation frames to ensure sharp rendering
    const timer = setTimeout(() => {
      map.invalidateSize();
    }, 250);

    return () => {
      clearTimeout(timer);
      map.remove();
      mapInstanceRef.current = null;
    };
  }, []);

  const handleSelectLocation = (id) => {
    setActiveLocationId(id);
    const map = mapInstanceRef.current;
    if (!map) return;

    if (id === 'all') {
      const defaultCenter = [22.25, 72.9];
      const defaultZoom = window.innerWidth < 768 ? 7 : 7.6;
      map.flyTo(defaultCenter, defaultZoom, { duration: 1.2 });
      map.closePopup();
    } else {
      const loc = LOCATIONS.find(l => l.id === id);
      if (loc) {
        map.flyTo(loc.coords, 11, { duration: 1.2 });
        const marker = markersRef.current[id];
        if (marker) {
          setTimeout(() => marker.openPopup(), 600);
        }
      }
    }
  };

  return (
    <section id="location" className="section-wrapper" style={{ position: 'relative' }}>
      <div className="section-header">
        <div className="section-tag">
          <Compass size={14} />
          <span>// WORK MOBILITY & TARGET HUBS</span>
        </div>
        <h2 className="section-title">
          Target Locations & <span className="gradient-text-cyan">Gujarat Tech Corridor</span>
        </h2>
        <p className="section-subtitle">
          Actively seeking high-impact Laravel, REST API, and SaaS backend roles across Gujarat’s premier technology hubs, with full readiness for on-site, hybrid, and remote engagements.
        </p>
      </div>

      {/* Corridor Quick Filter Tabs */}
      <div className="map-tabs-container">
        <button
          onClick={() => handleSelectLocation('all')}
          className={`map-tab-btn ${activeLocationId === 'all' ? 'active' : ''}`}
        >
          <Layers size={14} />
          <span>All Gujarat Corridor</span>
        </button>

        {LOCATIONS.map((loc) => (
          <button
            key={loc.id}
            onClick={() => handleSelectLocation(loc.id)}
            className={`map-tab-btn ${activeLocationId === loc.id ? 'active' : ''}`}
            style={{
              borderColor: activeLocationId === loc.id ? loc.color : undefined
            }}
          >
            {loc.id === 'bajipura' ? (
              <Home size={13} color={loc.color} />
            ) : (
              <span 
                className="tab-color-dot" 
                style={{ background: loc.color }} 
              />
            )}
            <span>{loc.displayName || loc.name}</span>
          </button>
        ))}
      </div>

      {/* Main Map Visual Container */}
      <div className="map-card-wrapper">
        {/* Leaflet DOM container */}
        <div ref={mapContainerRef} className="leaflet-map-canvas" />

        {/* Map Overlay HUD info */}
        <div className="map-hud-overlay">
          <div className="map-hud-badge">
            <span className="hud-pulse-ring" />
            <span style={{ fontSize: '0.8rem', fontWeight: 600, color: 'var(--text-primary)' }}>
              Gujarat Tech Corridor Active
            </span>
          </div>
          <div className="map-hud-legend">
            <span>Gandhinagar ➔ Ahmedabad ➔ Vadodara ➔ Surat ➔ Bajipura (Roots)</span>
          </div>
        </div>
      </div>

      {/* Cards Grid for Highlighted Locations */}
      <div className="location-cards-grid">
        {LOCATIONS.map((loc) => {
          const isSelected = activeLocationId === loc.id;
          return (
            <div 
              key={loc.id}
              onClick={() => handleSelectLocation(loc.id)}
              className={`location-info-card ${isSelected ? 'active-card' : ''}`}
              style={{
                borderLeftColor: isSelected ? loc.color : undefined
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '14px' }}>
                <div>
                  <h3 style={{ fontSize: '1.15rem', fontWeight: 800, color: 'var(--text-primary)', margin: 0, display: 'flex', alignItems: 'center', gap: '6px' }}>
                    {loc.name}
                    {loc.id === 'bajipura' && (
                      <span style={{ fontSize: '0.68rem', background: 'rgba(139, 92, 246, 0.15)', color: '#A78BFA', padding: '2px 6px', borderRadius: '4px', fontWeight: 700 }}>
                        Roots
                      </span>
                    )}
                  </h3>
                  <span style={{ fontSize: '0.78rem', color: loc.color, fontWeight: 600, fontFamily: 'var(--font-mono)' }}>
                    {loc.roleTag}
                  </span>
                </div>
                <div className="location-pin-btn" style={{ color: loc.color }}>
                  {loc.id === 'bajipura' ? <Home size={18} /> : <MapPin size={18} />}
                </div>
              </div>

              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', borderTop: '1px solid var(--border-subtle)', paddingTop: '12px', fontSize: '0.82rem' }}>
                {loc.id === 'bajipura' ? (
                  <span style={{ color: '#A78BFA', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '5px' }}>
                    <span>📍</span> Native Hometown & Roots
                  </span>
                ) : (
                  <>
                    <span style={{ color: 'var(--text-muted)' }}>Relocation / Joining:</span>
                    <span style={{ color: 'var(--accent-emerald)', fontWeight: 700, display: 'flex', alignItems: 'center', gap: '5px' }}>
                      <CheckCircle2 size={14} />
                      {loc.relocation}
                    </span>
                  </>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* Worldwide Remote Engineering Banner */}
      <div className="remote-availability-banner">
        <div style={{ display: 'flex', alignItems: 'center', gap: '14px', flexWrap: 'wrap' }}>
          <div className="remote-icon-badge">
            <Globe2 size={24} color="#06B6D4" />
          </div>
          <div>
            <h4 style={{ margin: 0, fontSize: '1rem', fontWeight: 800, color: 'var(--text-primary)' }}>
              🌐 Worldwide Remote Availability
            </h4>
            <p style={{ margin: '4px 0 0 0', fontSize: '0.86rem', color: 'var(--text-secondary)' }}>
              Open for full-time remote backend engineering, contract development, and consulting worldwide across IST, UTC, EST, and PST timezones.
            </p>
          </div>
        </div>

        <a 
          href="#contact" 
          className="btn btn-primary"
          style={{ padding: '8px 18px', fontSize: '0.85rem', whiteSpace: 'nowrap' }}
        >
          <Briefcase size={14} />
          <span>Discuss Opportunities</span>
        </a>
      </div>
    </section>
  );
}
