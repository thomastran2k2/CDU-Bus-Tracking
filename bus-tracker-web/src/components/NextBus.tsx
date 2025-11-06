// NextBus.tsx
import React, { useState } from "react";
import {
  danalaSchedule,
  uniLodgeSchedule,
  clvSchedule,
  studentCentralSchedule,
} from "../feature/busSchedule";
import { getNextBus } from "../utils/getNextBus";
import LocationSelector from "./LocationSelector";
import getBusStopLocation from "../utils/getBusStopLocation";
import BusStopsMap from "./BusMap";// adjust path if needed

const scheduleMap: Record<string, string[]> = {
  Danala: danalaSchedule,
  UniLodge: uniLodgeSchedule,
  CLV: clvSchedule,
  "Student Central": studentCentralSchedule,
};

export default function NextBus() {
  const [location, setLocation] = useState<string>("");

  const nextBus = location ? getNextBus(scheduleMap[location]) : null;
  const nextBusLocation : [number, number] = location ? getBusStopLocation(location) : [-12.372769, 130.870703];
  

  return (
    <>
    <div style={{ padding: "1rem", fontSize: "1.2rem" }}>
      <LocationSelector onSelect={setLocation} />
      {location ? (
        nextBus ? (
          <p>
            🚌 Next bus from <strong>{location}</strong> departs at{" "}
            <strong>{nextBus}</strong>
          </p>
        ) : (
          <p>No more buses today from <strong>{location}</strong>.</p>
        )
      ) : (
        <p>Please select a starting point to see the next bus.</p>
      )}
    </div>
    <div>
    <BusStopsMap pickupPoint={nextBusLocation} />
    </div>
    </>
    )
};