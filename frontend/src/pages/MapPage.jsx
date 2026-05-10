import Sidebar from "../components/Sidebar";
import MapView from "../components/MapView";

function MapPage() {
  return (
    <div className="layout">
      <Sidebar />

      <div className="content">
        <h1 className="page-title">Live Fleet Map</h1>

        <div className="map-container">
          <MapView />
        </div>
      </div>
    </div>
  );
}

export default MapPage;