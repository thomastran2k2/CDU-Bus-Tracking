// components/BusStopsMap.tsx
import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import MapViewUpdater from "../utils/mapViewUpdater";
import "leaflet/dist/leaflet.css";

type Props = {
    pickupPoint: [number, number];
}


const BusStopsMap = ({ pickupPoint }: Props) => {
  const defaultLocation: [number, number] = [-12.3704722, 130.87061111111112];
  const position = pickupPoint || defaultLocation;
  const googleMapsUrl = `https://www.google.com/maps?q=${pickupPoint[0]},${pickupPoint[1]}`;
  return (
    <>
    <MapContainer center={position} zoom={20} style={{ height: "400px", width: "600px" }}>
      <TileLayer
        attribution='&copy; <a href="https://www.openstreetmap.org/">OpenStreetMap</a> contributors'
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />
      <MapViewUpdater center={position} />
      <Marker position={position}>
        <Popup>Pickup Point</Popup>
      </Marker>
      
    </MapContainer>
    <div>
        <a
    href={googleMapsUrl}
    target="_blank"
    rel="noopener noreferrer"
    style={{ display: "block", marginTop: "1rem", textAlign: "center" }}
    >
    📍 Open Pickup Point in Google Maps
    </a>
    </div>
    </>

  );
};

export default BusStopsMap;