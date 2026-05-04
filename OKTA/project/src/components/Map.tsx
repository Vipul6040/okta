import { MapContainer, TileLayer, Marker, Popup, ZoomControl } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';

const US_OFFICE: [number, number] = [34.0605, -84.255];

const defaultIcon = L.icon({
  iconUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png',
  iconRetinaUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png',
  shadowUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png',
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
  shadowSize: [41, 41],
});

export default function Map() {
  return (
    <div className="rounded-2xl overflow-hidden shadow-xl border border-gray-200/80 animate-glow">
      <MapContainer
        center={US_OFFICE}
        zoom={15}
        scrollWheelZoom={false}
        zoomControl={false}
        className="h-[300px] w-full z-0"
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        <ZoomControl position="bottomright" />
        <Marker position={US_OFFICE} icon={defaultIcon}>
          <Popup>
            <div className="text-center p-1">
              <strong className="text-slate-900">Okta Technologies</strong>
              <br />
              <span className="text-gray-600 text-xs">4080 McGinnis Ferry Rd, Suite 1005</span>
              <br />
              <span className="text-gray-600 text-xs">Alpharetta, GA 30005</span>
            </div>
          </Popup>
        </Marker>
      </MapContainer>
      <div className="bg-gradient-to-r from-slate-50 to-gray-50 px-5 py-3 border-t border-gray-200 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
          <span className="text-gray-500 text-xs">Live location</span>
        </div>
        <a
          href="https://www.openstreetmap.org/?mlat=34.0605&mlon=-84.255#map=16/34.0605/-84.255"
          target="_blank"
          rel="noopener noreferrer"
          className="text-cyan-600 text-sm font-semibold hover:underline flex items-center gap-1"
        >
          View Larger Map
        </a>
      </div>
    </div>
  );
}
