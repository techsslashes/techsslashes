"use client"

import { useEffect, useRef } from "react"
import { MapContainer, TileLayer, Marker, Popup, useMap } from "react-leaflet"
import "leaflet/dist/leaflet.css"
import L from "leaflet"

// Fix for default marker icons in Leaflet with Next.js
const iconUrl = "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png"
const iconRetinaUrl = "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png"
const shadowUrl = "https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png"

const DefaultIcon = L.icon({
    iconUrl,
    iconRetinaUrl,
    shadowUrl,
    iconSize: [25, 41],
    iconAnchor: [12, 41],
    popupAnchor: [1, -34],
    tooltipAnchor: [16, -28],
    shadowSize: [41, 41],
})

L.Marker.prototype.options.icon = DefaultIcon

// Component to handle map center updates
function MapUpdater({ center, zoom }: { center: [number, number]; zoom: number }) {
    const map = useMap()
    useEffect(() => {
        map.flyTo(center, zoom)
    }, [center, zoom, map])
    return null
}

interface TrackingMapProps {
    assets: any[]
    selectedAssetId: string | null
}

export default function TrackingMap({ assets, selectedAssetId }: TrackingMapProps) {
    const selectedAsset = assets.find((a) => a.id === selectedAssetId) || assets[0]
    const position: [number, number] = [selectedAsset.lat, selectedAsset.lon]

    return (
        <div className="h-full w-full relative z-0">
            <MapContainer
                center={position}
                zoom={13}
                scrollWheelZoom={true}
                className="h-full w-full rounded-lg outline-none"
                style={{ background: "#0f172a" }}
            >
                <TileLayer
                    attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                    url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                    className="map-tiles"
                />

                {/* Dark mode filter for map tiles */}
                <style dangerouslySetInnerHTML={{
                    __html: `
            .leaflet-layer, .leaflet-control-zoom-in, .leaflet-control-zoom-out, .leaflet-control-attribution {
              filter: invert(100%) hue-rotate(180deg) brightness(95%) contrast(90%);
            }
          `
                }} />

                <MapUpdater center={position} zoom={16} />

                {assets.map((asset) => (
                    <Marker
                        key={asset.id}
                        position={[asset.lat, asset.lon]}
                        opacity={asset.id === selectedAssetId ? 1 : 0.6}
                        zIndexOffset={asset.id === selectedAssetId ? 1000 : 0}
                    >
                        <Popup className="glass-popup">
                            <div className="p-2 min-w-[150px]">
                                <h3 className="font-bold text-sm">{asset.name}</h3>
                                <div className="text-xs text-muted-foreground mt-1">
                                    Status: <span className={asset.status === "Moving" ? "text-green-500" : "text-yellow-500"}>{asset.status}</span>
                                </div>
                                <div className="text-xs text-muted-foreground">Speed: {asset.speed}</div>
                            </div>
                        </Popup>
                    </Marker>
                ))}
            </MapContainer>
        </div>
    )
}
