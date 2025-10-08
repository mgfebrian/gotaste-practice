import DataList from "../organisms/DataList";
import Navbar from "../organisms/Navbar";
import MapWrapper from "../organisms/MapWrapper";

export default function Home() {
  return (
    <div>
      <Navbar />
      <div className="flex justify-between my-6 rounded-lg gap-6 h-[800px]">
        <DataList />
        <MapWrapper position={[40.475169265360655, -101.28849964996313]} zoom={4} />
      </div>
    </div>
  );
}
