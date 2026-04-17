import { HerosSection } from "./components/HerosSection";
import { Heroimage } from "./components/Heroimage";

import CardList from "./components/CardList";
function App() {
  return (
    <div className="min-h-fit pb-6 bg-gradient-to-br from-[#F2C94C99] to-[#8AB2DC73] relative max-w-6xl mx-auto px-12">
      <div className="flex">
        <HerosSection />
        <Heroimage />
      </div>

      <CardList />
    </div>
  );
}

export default App;
