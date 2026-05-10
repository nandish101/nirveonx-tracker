import {
  MapContainer,
  TileLayer,
  Marker,
  Popup,
} from "react-leaflet";

function MapView() {
  const drivers = [
    {
      name: "Rahul",
      position: [28.6139, 77.2090],
    },
    {
      name: "Amit",
      position: [28.7041, 77.1025],
    },
  ];

  return (
    <MapContainer
      center={[28.6139, 77.2090]}
      zoom={10}
      style={{ height: "550px", width: "100%" }}
    >
      <TileLayer
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />

      {drivers.map((driver, index) => (
        <Marker key={index} position={driver.position}>
          <Popup>{driver.name}</Popup>
        </Marker>
      ))}
    </MapContainer>
  );
}

export default MapView;