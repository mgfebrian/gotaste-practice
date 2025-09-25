"use client";

import { MapContainer, Marker, Popup, TileLayer } from "react-leaflet";
import "leaflet/dist/leaflet.css";
import "leaflet-defaulticon-compatibility";
import "leaflet-defaulticon-compatibility/dist/leaflet-defaulticon-compatibility.css";
import { useRestaurantStore } from "@/stores/restaurantStore";
import L from 'leaflet';
import { useParams } from "next/navigation";

const likedIcon = new L.Icon({
  iconUrl: 'https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-2x-green.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/0.7.7/images/marker-shadow.png',
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
  shadowSize: [41, 41]
});

const defaultIcon = new L.Icon({
  iconUrl: 'https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-2x-grey.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/0.7.7/images/marker-shadow.png',
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
  shadowSize: [41, 41]
});

type MyMapProps = {
    position: [number, number];
    zoom: number;
};

type CategoryType = 'all' | 'restaurant' | 'event' | 'hotel';

export default function MyMap(props: MyMapProps) {
    const { position, zoom } = props;
    const { allRestaurants, searchQuery, likedRestaurant } = useRestaurantStore();
    const params = useParams();
    const category = (params.category as CategoryType) || 'all';

    const filteredRestaurant = allRestaurants.filter((restaurant) => 
        category === 'all'
            ? restaurant.name.toLowerCase().includes(searchQuery.toLowerCase())
            : restaurant.name.toLowerCase().includes(searchQuery.toLowerCase()) &&
              restaurant.category.toLowerCase().includes(category.toLowerCase())
    );

    return (
        <div className="flex-1 flex bg-white rounded-lg h-[800px]">
            <MapContainer center={position} zoom={zoom} scrollWheelZoom={false} className="flex-1 h-[800px] rounded-lg">
                <TileLayer
                    attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                    url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                />{
                    filteredRestaurant.map((restaurant) => {
                        const isLiked = likedRestaurant.some(r => r.id === restaurant.id);

                        return (
                            <Marker 
                                key={restaurant.id} 
                                position={[restaurant.lat, restaurant.lng]}
                                icon={isLiked ? likedIcon : defaultIcon}
                            >
                                <Popup>
                                    {restaurant.name}
                                </Popup>
                            </Marker>
                        )
                    })
                }
            </MapContainer>
        </div>
    );
}