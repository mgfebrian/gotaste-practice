"use client";
import dynamic from "next/dynamic";

const Map = dynamic(() => import("./Map"), {
    ssr: false,
    loading: () => <div className="flex-1 flex bg-white rounded-lg h-[800px] m-auto"><p className="m-auto">Loading...</p></div>,
});

export default Map;