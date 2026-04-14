// import React, { useEffect, useState } from "react";
// import { useJsApiLoader, GoogleMap, Marker } from "@react-google-maps/api";

// const containerStyle = {
//   width: "100%",
//   height: "100%",
// };

// const center = {
//   lat: -3.745,
//   lng: -38.523,
// };

// function LiveTracking() {
//   const [currentPosition, setCurrentPosition] = useState(null);
//   const { isLoaded, loadError } = useJsApiLoader({
//     googleMapsApiKey: import.meta.env.VITE_GOOGLE_MAPS_API,
//   });

//   useEffect(() => {
//     navigator.geolocation.getCurrentPosition((position) => {
//       const { latitude, longitude } = position.coords;
//       setCurrentPosition({
//         lat: latitude,
//         lng: longitude,
//       });
//     });

//     const watchId = navigator.geolocation.watchPosition((position) => {
//       const { latitude, longitude } = position.coords;
//       setCurrentPosition({
//         lat: latitude,
//         lng: longitude,
//       });
//     });

//     return () => navigator.geolocation.clearWatch(watchId);
//   }, []);
//   useEffect(() => {
//     const updatePosition = () => {
//       navigator.geolocation.getCurrentPosition((position) => {
//         const { latitude, longitude } = position.coords;

//         console.log("Position updated:", latitude, longitude);
//         setCurrentPosition({
//           lat: latitude,
//           lng: longitude,
//         });
//       });
//     };

//     updatePosition(); // Initial position update

//     const intervalId = setInterval(updatePosition, 1000); // Update every 10 seconds
//   }, []);

//   if (loadError) {
//     return <div>Error loading maps</div>;
//   }

//   if (!isLoaded) {
//     return <div>Loading Maps...</div>;
//   }

//   return (
//     <div style={{ height: "100%", width: "100%" }} className="z-50">
//       {currentPosition ? (
//         <GoogleMap
//           mapContainerStyle={containerStyle}
//           center={currentPosition}
//           zoom={15}
//         >
//           <Marker position={currentPosition} />
//         </GoogleMap>
//       ) : (
//         <p>Fetching your location...</p>
//       )}
//     </div>
//   );
// }

// export default LiveTracking;


import React, { useEffect, useState } from "react";
import { MapContainer, TileLayer, Marker, useMap } from "react-leaflet";
import "leaflet/dist/leaflet.css";
import L from "leaflet";

// Fix default marker icon (leaflet webpack issue)
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png",
  iconUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png",
  shadowUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png",
});

// Helper component to move map center when position updates
function RecenterMap({ position }) {
  const map = useMap();
  useEffect(() => {
    if (position) {
      map.setView(position, map.getZoom());
    }
  }, [position]);
  return null;
}

function LiveTracking() {
  const [currentPosition, setCurrentPosition] = useState(null);

  useEffect(() => {
    navigator.geolocation.getCurrentPosition((position) => {
      const { latitude, longitude } = position.coords;
      setCurrentPosition([latitude, longitude]);
    });

    const watchId = navigator.geolocation.watchPosition((position) => {
      const { latitude, longitude } = position.coords;
      setCurrentPosition([latitude, longitude]);
    });

    return () => navigator.geolocation.clearWatch(watchId);
  }, []);

  if (!currentPosition) {
    return (
      <div className="flex items-center justify-center h-full">
        Fetching your location...
      </div>
    );
  }

  return (
    <div style={{ height: "100%", width: "100%", position: "relative", zIndex: 0 }}>
      <MapContainer
        center={currentPosition}
        zoom={15}
        style={{ height: "100%", width: "100%", zIndex: 0 }}
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        <Marker position={currentPosition} />
        <RecenterMap position={currentPosition} />
      </MapContainer>
    </div>
  );
}

export default LiveTracking;