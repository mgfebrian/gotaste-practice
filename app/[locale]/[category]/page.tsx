'use client';

import DataList from "@/app/organisms/DataList";
import Navbar from "@/app/organisms/Navbar";
import MapWrapper from "@/app/organisms/MapWrapper";
import { useParams } from "next/navigation";
import { notFound } from "next/navigation";

type CategoryType = 'all' | 'restaurant' | 'event' | 'hotel';

export default function Home() {
    const params = useParams();
    const allowedCategories: CategoryType[] = ['all', 'restaurant', 'event', 'hotel'];
    const category = params.category as CategoryType;

    if (!allowedCategories.includes(category)) {
        notFound();
    }

    return (
        <div>
        <Navbar />
        <div className="flex justify-between my-6 rounded-lg gap-6 h-[800px]">
            <DataList category={params.category as CategoryType} />
            <MapWrapper position={[40.475169265360655, -101.28849964996313]} zoom={4} />
        </div>
        </div>
    );
}
