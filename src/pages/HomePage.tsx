import landingImage from '../assets/landing.png'
import { useNavigate } from "react-router-dom";
import SearchBar from "@/components/Search/SearchBar";

export default function HomePage() {
  const navigate = useNavigate();

  const handleSearchSubmit = ({ searchQuery }: { searchQuery: string }) => {
    navigate(`/search/${searchQuery}`);
  };

  return (
    <div className="flex flex-col gap-12">
      <div className="bg-white rounded-lg shadow-md py-8 flex flex-col gap-5 text-center -mt-16">
        <h1 className="text-5xl font-bold tracking-tight text-orange-600">
          Disfruta de tu comida para llevar
        </h1>
        <span className="text-xl">
          ¡Tu comida favorita, a solo un click!
        </span>
        <div className="px-4 md:px-32">
          <SearchBar
            placeHolder="Buscar por ciudad"
            onSubmit={handleSearchSubmit}
            searchQuery=""
          />
        </div>
        <div className="grid md:grid-cols-2 gap-5">
          <img src={landingImage} alt="Landing" />
          <div className="flex flex-col items-center justify-center gap-4 text-center">
            <span className="font-bold text-3xl tracking-tighter">
              Pide comida para llevar aún más rápido
            </span>
          </div>
        </div>
      </div>
    </div>
  )
}