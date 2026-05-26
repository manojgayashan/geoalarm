import React from 'react';
import MapView, { UrlTile, Marker } from 'react-native-maps';

export default function App() {
  return (
    <MapView
      style={{ flex: 1 }}
      initialRegion={{
        latitude: 6.9271,
        longitude: 79.8612,
        latitudeDelta: 0.05,
        longitudeDelta: 0.05,
      }}
    >
      {/* OpenStreetMap Tiles */}
      <UrlTile
        urlTemplate="https://tile.openstreetmap.org/{z}/{x}/{y}.png"
        maximumZ={19}
      />

      {/* Marker */}
      <Marker
        coordinate={{
          latitude: 6.9271,
          longitude: 79.8612,
        }}
        title="Colombo"
      />
    </MapView>
  );
}