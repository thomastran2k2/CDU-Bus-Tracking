// components/MapViewUpdater.tsx
import { useMap } from "react-leaflet";
import { useEffect } from "react";

type Props = {
  center: [number, number];
  zoom?: number;
};

const MapViewUpdater = ({ center, zoom = 20 }: Props) => {
  const map = useMap();

  useEffect(() => {
    map.setView(center, zoom);
  }, [center, zoom, map]);

  return null;
};

export default MapViewUpdater;