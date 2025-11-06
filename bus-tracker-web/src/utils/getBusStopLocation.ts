import { locations } from "../feature/locations";

export default function getBusStopLocation(stopName: string): [number, number] {
  const location = locations[stopName];
  return [location[0], location[1]] ;
}
