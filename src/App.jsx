import Header from './components/Header';
import Hero from './components/Hero';
import Rack from './components/Rack';
import { Services, About, Steps, Gallery, Social, Contact } from './components/Sections';
import useScrollEffects from './useScrollEffects';
export default function App() {
  useScrollEffects();
  return (
    <>
      <Header />
      <main><Hero /><Services /><About /><Steps /><Rack /><Gallery /><Social /><Contact /></main>
    </>
  );
}
