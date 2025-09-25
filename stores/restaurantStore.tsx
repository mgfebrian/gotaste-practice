import { create } from 'zustand';
import restaurantData from '../app/lib/data.json';

interface Restaurant {
    id: number;
    price: number;
    name: string;
    address: string;
    category: string;
    image: string;
    lat: number;
    lng: number;
    is_liked: boolean;
};

interface RestaurantState {
    allRestaurants: Restaurant[];
    searchQuery: string,
    sortStatus: 'default' | 'ascending' | 'descending';
    likedRestaurant: Restaurant[];
    likeCount: number,

    setSearchQuery: (query: string) => void;
    setSortandRestaurants: (status: 'default' | 'ascending' | 'descending', restaurant: Restaurant[]) => void;
    toggleLike: (restaurant: Restaurant) => void;
};

export const useRestaurantStore = create<RestaurantState>((set) => ({
    allRestaurants: restaurantData,
    searchQuery: '',
    sortStatus: 'default',
    likedRestaurant: [],
    likeCount: 0,

    setSearchQuery: (query) => set({ searchQuery: query}),
    setSortandRestaurants: (status, restaurants) => set({ sortStatus: status, allRestaurants: restaurants}),
    toggleLike: (restaurant) => set((state) => {
        const isAlreadyLiked = state.likedRestaurant.some(r => r.id === restaurant.id);
        const updatedList = isAlreadyLiked
            ? state.likedRestaurant.filter(r => r.id !== restaurant.id)
            : [...state.likedRestaurant, restaurant];

        return { likedRestaurant: updatedList, likeCount: updatedList.length};
    })
}));