import React, { useState, useMemo, useEffect, useRef } from 'react';
import { PAKISTAN_GEOGRAPHY } from '../constants';
import { Maximize2, Filter, Layers, Download, MapPin, Activity, Info, ChevronDown } from 'lucide-react';

const DISTRICT_COORDS: Record<string, [number, number]> = {
  'isb': [33.6844, 73.0479],
  'lhr': [31.5204, 74.3587],
  'fsd': [31.4504, 73.1350],
  'mul': [30.1575, 71.4504],
  'rwp': [33.5651, 73.0169],
  'khi-s': [24.8548, 67.0104],
  'khi-c': [24.9317, 67.0374],
  'hyd': [25.3960, 68.3578],
  'suk': [27.7244, 68.8228],
  'psw': [34.0151, 71.5249],
  'abt': [34.1688, 73.2215],
  'swat': [34.7717, 72.3602],
  'qta': [30.1798, 66.9750],
  'gwd': [25.1216, 62.3254],
};

const MOCK_INTENSITY: Record<string, number> = {
  'isb': 45.2,
  'lhr': 120.5,
  'fsd': 85.3,
  'mul': 62.1,
  'khi-c': 145.8,
  'khi-s': 92.4,
  'psw': 55.7,
  'qta': 38.2,
  'hyd': 41.5,
  'suk': 22.9,
  'abt': 18.4,
  'rwp': 78.2,
  'swat': 12.5,
  'gwd': 9.8,
};

export const GISExplorer = () => {
  const [selectedRegion, setSelectedRegion] = useState<string | null>(null);
  const iframeRef = useRef<HTMLIFrameElement>(null);

  const districts = useMemo(() => 
    PAKISTAN_GEOGRAPHY.filter(g => g.type === 'DISTRICT' && DISTRICT_COORDS[g.id]),
    []
  );

  useEffect(() => {
    if (selectedRegion && DISTRICT_COORDS[selectedRegion] && iframeRef.current?.contentWindow) {
      iframeRef.current.contentWindow.postMessage({
        type: 'FOCUS_DISTRICT',
        id: selectedRegion,
        coords: DISTRICT_COORDS[selectedRegion]
      }, '*');
    }
  }, [selectedRegion]);

  const mapHtml = `
    <!DOCTYPE html>
    <html>
    <head>
      <link rel="stylesheet" href="https://unpkg.com/leaflet@1.9.4/dist/leaflet.css" />
      <style>
        body, html, #map { margin: 0; padding: 0; height: 100%; width: 100%; background: #0f172a; }
        .leaflet-container { background: #0f172a !important; }
        .custom-popup .leaflet-popup-content-wrapper {
          background: rgba(15, 23, 42, 0.95); color: white; border-radius: 12px; backdrop-filter: blur(8px);
          border: 1px solid rgba(255,255,255,0.1);
        }
        .custom-popup .leaflet-popup-tip { background: rgba(15, 23, 42, 0.95); }
      </style>
    </head>
    <body>
      <div id="map"></div>
      <script src="https://unpkg.com/leaflet@1.9.4/dist/leaflet.js"></script>
      <script>
        const map = L.map('map', { zoomControl: false }).setView([30.3753, 69.3451], 5);
        L.tileLayer('https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png', {
          attribution: '&copy; CartoDB'
        }).addTo(map);

        const districts = ${JSON.stringify(districts)};
        const coords = ${JSON.stringify(DISTRICT_COORDS)};
        const intensity = ${JSON.stringify(MOCK_INTENSITY)};

        const markers = {};

        districts.forEach(d => {
          const val = intensity[d.id] || 0;
          const color = val > 100 ? '#ef4444' : (val > 50 ? '#f59e0b' : '#10b981');
          const radius = Math.sqrt(val) * 1800;

          const circle = L.circle(coords[d.id], {
            color: color,
            fillColor: color,
            fillOpacity: 0.5,
            weight: 2,
            radius: radius
          }).addTo(map);

          circle.bindPopup('<b style="color:white; font-family:sans-serif">' + d.name + '</b><br/><span style="color:#10b981; font-weight:bold">' + val + ' Mt CO2e</span>', { className: 'custom-popup' });
          
          markers[d.id] = circle;
          circle.on('click', () => { window.parent.postMessage({ type: 'SELECT_DISTRICT', id: d.id }, '*'); });
        });

        window.addEventListener('message', (event) => {
          if (event.data.type === 'FOCUS_DISTRICT') {
            map.flyTo(event.data.coords, 10, { duration: 1.5 });
            if (markers[event.data.id]) markers[event.data.id].openPopup();
          }
        });
      </script>
    </body>
    </html>
  `;

  useEffect(() => {
    const handleMessage = (event: MessageEvent) => {
      if (event.data.type === 'SELECT_DISTRICT') {
        setSelectedRegion(event.data.id);
        // Scroll sidebar into view on mobile if needed
        if (window.innerWidth < 1024) {
           document.getElementById('gis-sidebar')?.scrollIntoView({ behavior: 'smooth' });
        }
      }
    };
    window.addEventListener('message', handleMessage);
    return () => window.removeEventListener('message', handleMessage);
  }, []);

  return (
    <div className="space-y-6 flex flex-col">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-2xl md:text-3xl font-bold text-slate-900 tracking-tight">GIS Emissions Explorer</h1>
          <p className="text-slate-500 text-sm">Spatial visualization of National Inventory.</p>
        </div>
        <div className="flex gap-2 w-full md:w-auto">
           <button className="flex-1 md:flex-none flex items-center justify-center gap-2 px-4 py-2 bg-white border border-slate-200 rounded-xl text-slate-600 hover:bg-slate-50 transition-all text-xs font-bold shadow-sm">
             <Filter size={14}/> Filters
           </button>
           <button className="flex-1 md:flex-none flex items-center justify-center gap-2 px-4 py-2 bg-emerald-600 text-white rounded-xl hover:bg-emerald-700 transition-all text-xs font-bold shadow-lg shadow-emerald-100">
             <Download size={14}/> Export
           </button>
        </div>
      </div>

      <div className="flex flex-col lg:flex-row gap-6 min-h-0">
        {/* Isolated Map Frame */}
        <div className="flex-1 min-h-[400px] md:min-h-[500px] lg:h-[calc(100vh-240px)] bg-slate-900 rounded-[2rem] relative overflow-hidden border-4 border-slate-800 shadow-2xl">
          <iframe
            ref={iframeRef}
            srcDoc={mapHtml}
            className="w-full h-full border-none"
            title="Pakistan Emissions Map"
            sandbox="allow-scripts"
          />

          {/* Map Overlays - Hidden on very small screens or made compact */}
          <div className="absolute top-4 left-4 z-10 bg-slate-900/90 backdrop-blur-md p-4 rounded-2xl border border-white/10 text-white shadow-2xl pointer-events-none hidden sm:block">
            <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-3">Intensity (Mt CO2e)</p>
            <div className="space-y-2">
              <div className="flex items-center gap-3">
                <div className="w-2.5 h-2.5 bg-red-500 rounded-full shadow-[0_0_8px_#ef4444]"></div>
                <span className="text-[10px] font-bold text-slate-200">Critical (&gt;100)</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-2.5 h-2.5 bg-amber-500 rounded-full shadow-[0_0_8px_#f59e0b]"></div>
                <span className="text-[10px] font-bold text-slate-200">Moderate (50-100)</span>
              </div>
            </div>
          </div>
        </div>

        {/* Sidebar Controls */}
        <div id="gis-sidebar" className="w-full lg:w-80 bg-white rounded-[2rem] border border-slate-100 shadow-xl overflow-hidden flex flex-col h-auto lg:h-[calc(100vh-240px)]">
          <div className="p-6 border-b border-slate-50 bg-slate-50/50">
             <h3 className="font-bold text-slate-900 flex items-center gap-2">
               <Activity size={18} className="text-emerald-600" />
               Spatial Analytics
             </h3>
             <p className="text-[10px] text-slate-400 uppercase font-black tracking-widest mt-1">Select location to zoom</p>
          </div>
          
          <div className="flex-1 overflow-y-auto p-4 space-y-2 max-h-[300px] lg:max-h-none">
            {districts.map(dist => (
              <button
                key={dist.id}
                onClick={() => setSelectedRegion(dist.id)}
                className={`w-full text-left p-4 rounded-2xl text-sm transition-all group border ${
                  selectedRegion === dist.id 
                    ? 'bg-emerald-600 text-white border-emerald-600 shadow-lg shadow-emerald-100' 
                    : 'bg-white text-slate-600 hover:bg-slate-50 border-slate-100 hover:border-slate-200'
                }`}
              >
                <div className="flex justify-between items-center">
                  <div className="flex items-center gap-3">
                    <MapPin size={16} className={selectedRegion === dist.id ? 'text-emerald-200' : 'text-slate-300'} />
                    <span className="font-bold">{dist.name}</span>
                  </div>
                  <span className={`text-[11px] font-black ${selectedRegion === dist.id ? 'text-white' : 'text-slate-900'}`}>
                    {MOCK_INTENSITY[dist.id]} Mt
                  </span>
                </div>
              </button>
            ))}
          </div>

          {selectedRegion ? (
            <div className="p-6 bg-slate-900 text-white animate-in slide-in-from-bottom-8">
              <div className="flex justify-between items-start mb-4">
                <div>
                  <p className="text-[10px] font-black text-emerald-400 uppercase tracking-widest mb-1">Focused Cell</p>
                  <h4 className="text-xl font-black">{PAKISTAN_GEOGRAPHY.find(g => g.id === selectedRegion)?.name}</h4>
                </div>
                <div className="p-2 bg-white/10 rounded-lg"><Info size={16} /></div>
              </div>
              <div className="bg-white/5 p-4 rounded-xl border border-white/10">
                <div className="flex justify-between text-[10px] font-black uppercase tracking-widest mb-2">
                  <span className="text-slate-400">Status</span>
                  <span className="text-emerald-400">Verified</span>
                </div>
                <div className="h-2 w-full bg-white/10 rounded-full overflow-hidden">
                  <div 
                    className={`h-full transition-all duration-1000 ${MOCK_INTENSITY[selectedRegion] > 100 ? 'bg-red-500' : 'bg-emerald-500'}`} 
                    style={{ width: `${Math.min((MOCK_INTENSITY[selectedRegion] / 160) * 100, 100)}%` }}
                  ></div>
                </div>
              </div>
            </div>
          ) : (
            <div className="p-8 text-center bg-slate-50/50">
              <MapPin className="mx-auto text-slate-200 mb-2" size={32} />
              <p className="text-xs text-slate-400 font-bold px-4">Select a district for deep spatial drill-down</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};