import { Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import Home from './pages/Home';
import StubPage from './pages/StubPage';

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<Home />} />
        <Route path="/formations" element={<StubPage title="Nos Formations" />} />
        <Route path="/formations/:slug" element={<StubPage title="D\u00e9tail de la formation" />} />
        <Route path="/admission" element={<StubPage title="Admission" />} />
        <Route path="/pedagogie" element={<StubPage title="P\u00e9dagogie" />} />
        <Route path="/resultats" element={<StubPage title="R\u00e9sultats" />} />
        <Route path="/entreprises" element={<StubPage title="Entreprises" />} />
        <Route path="/financement" element={<StubPage title="Financement" />} />
        <Route path="/a-propos" element={<StubPage title="\u00c0 Propos" />} />
        <Route path="/blog" element={<StubPage title="Blog" />} />
        <Route path="/contact" element={<StubPage title="Contact" />} />
        <Route path="/espace-apprenant" element={<StubPage title="Espace Apprenant" />} />
        <Route path="*" element={<StubPage title="Page non trouv\u00e9e" />} />
      </Route>
    </Routes>
  );
}
