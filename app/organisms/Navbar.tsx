"use client";

import { Heart } from "lucide-react";
import { useRestaurantStore } from "@/stores/restaurantStore";
import { useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { useTranslations } from "next-intl";
import LanguageSwitcher from "./LanguageSwitcher";

export default function Navbar() {
    const t = useTranslations('Navbar');
    const { likedRestaurant, likeCount } = useRestaurantStore();
    const [showLiked, setShowLiked] = useState(false);
    const params = useParams();

    const menus = [
        { name: 'explore', url: '/' },
        { name: 'restaurants', url: '/restaurant' },
        { name: 'events', url: '/event' },
        { name: 'hotels', url: '/hotel' },
    ];

    console.log(params.category);

    return (
        <div className="relative">
            <div className="flex justify-between bg-white rounded-lg">
                <div className="flex p-6 font-bold">GOTASTE</div>
                <ul className="flex gap-8">
                    {
                        menus.map((menu) => (
                            <li
                                key={menu.name}
                                className={`
                                    py-7 ${(params.category === undefined && menu.name === "Explore") ||
                                        (params?.category && menu.name.toLowerCase() === params.category)
                                        ? 'border-b-2 border-lime-600 text-lime-600'
                                        : 'hover:border-b-2 hover:border-lime-600 hover:text-lime-600'
                                    }
                                `}
                            >
                                <Link href={menu.url}>{t(menu.name)}</Link>
                            </li>
                        ))
                    }
                </ul>
                <ul className="flex p-6 gap-8">
                    <LanguageSwitcher />
                    <li
                        className="flex gap-1 active:text-lime-600 gap-3 align-middle"
                        onClick={() => setShowLiked(!showLiked)}
                    >
                        <Heart color={showLiked ? 'green' : 'black'} fill={showLiked ? 'green' : 'none'} />{likeCount}
                        {showLiked && (
                            <div className="absolute -translate-x-1/2 top-full mt-2 bg-white shadow-lg rounded-lg w-64 z-1100">
                                <ul>
                                    {likedRestaurant.length === 0 ? (
                                        <li className="p-4 text-gray-400">{t('noFavorites')}</li>
                                    ) : (
                                        likedRestaurant.map((restaurant) => (
                                            <li key={restaurant.id} className="p-4 border-b last:border-b-0">
                                                {restaurant.name}
                                            </li>
                                        ))
                                    )}
                                </ul>
                            </div>
                        )}
                    </li>
                </ul>
            </div>
        </div>
    );
}