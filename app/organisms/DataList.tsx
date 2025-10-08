"use client";

import { ArrowDown, ArrowDownUp, ArrowUp, Heart, Info, MoveUpRight, Search } from "lucide-react";

import restaurantData from "../lib/data.json";
import Image from "next/image";
import { useRestaurantStore } from "@/stores/restaurantStore";
import { useTranslations } from "next-intl";

type CategoryType = 'all' | 'restaurant' | 'event' | 'hotel';

interface DataListProps {
    category?: CategoryType;
}

export default function DataList({ category = 'all' }: DataListProps) {
    const {
        allRestaurants,
        searchQuery,
        sortStatus,
        likedRestaurant,
        setSearchQuery,
        setSortandRestaurants,
        toggleLike
    } = useRestaurantStore();
    const t = useTranslations('DataList');

    const handleSort = (status: 'default' | 'ascending' | 'descending') => {
        let sortedRestaurants = [...allRestaurants];

        switch (status) {
            case 'ascending':
                sortedRestaurants.sort((a, b) => a.price - b.price);
                break;
            case 'descending':
                sortedRestaurants.sort((a, b) => b.price - a.price);
                break;
            default:
                sortedRestaurants = [...restaurantData];
        }

        setSortandRestaurants(status, sortedRestaurants);
    }


    const filteredRestaurant = allRestaurants.filter((restaurant) =>
        category === 'all'
            ? restaurant.name.toLowerCase().includes(searchQuery.toLowerCase())
            : restaurant.name.toLowerCase().includes(searchQuery.toLowerCase()) &&
              restaurant.category.toLowerCase().includes(category.toLowerCase())
    );

    return (
        <div className="flex-1 flex flex-col">
            <form className="flex justify-between gap-4 bg-white p-2 rounded-lg px-5 py-3">
                <input
                    className="flex-1 p-1"
                    type="search"
                    placeholder={`${t('searchPlaceholder', {category: category === 'all' ? 'semua' : category})}`}
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                />
                <button><Search /></button>
            </form>
            <div className="flex justify-between m-6">
                <div>
                    <p>{t('resultsFound', {count: filteredRestaurant.length})}</p>
                </div>
                <div className="flex gap-3">
                    {t('sortBy')}
                    {
                        sortStatus === 'ascending'
                            ? <ArrowUp onClick={() => handleSort('descending')} />
                            : sortStatus === 'descending'
                                ? <ArrowDown onClick={() => handleSort('default')} />
                                : <ArrowDownUp onClick={() => handleSort('ascending')} />
                    }

                </div>
            </div>
            {/* <div className="flex flex-wrap justify-between gap-4"> */}
            <div className="grid grid-cols-2 gap-4">
                {
                    filteredRestaurant.map((restaurant) => {
                        const isLiked = likedRestaurant.some(r => r.id === restaurant.id);
                        return (
                            <div key={restaurant.id} className="rounded-lg hover:bg-white relative">
                                <Image src={`/images/${restaurant.image}`} width={100} height={100} sizes="100%" className="rounded-lg w-full h-auto" alt={restaurant.name} />
                                <div className="absolute top-2 right-2 flex gap-2">
                                    <div className="rounded-md p-2 backdrop-blur-xs">
                                        <MoveUpRight size={16} color="white" />
                                    </div>
                                    <div className="rounded-md p-2 backdrop-blur-xs">
                                        <Info size={16} color="white" />
                                    </div>
                                </div>
                                <div className="flex m-4">
                                    <div className="flex-1">
                                        <h2 className="text-xs"><span className="text-2xl font-medium">${restaurant.price}</span>  {t('averageBill')}</h2>
                                        <p className="font-normal">{restaurant.name}</p>
                                        <p className="text-sm font-light">{restaurant.address}</p>
                                    </div>
                                    <Heart onClick={() => toggleLike(restaurant)} color={isLiked ? "green" : "black"} fill={isLiked ? "green" : "none"} />
                                </div>
                            </div>
                        )
                    })
                }
            </div>
        </div>
    );
}