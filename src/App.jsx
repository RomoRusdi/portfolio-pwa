import { useState } from 'react'
import Navbar from './components/navbar'
import HomePage from './pages/HomePage'
import GalleryPage from './pages/GalleryPage'
import ProfilePage from './pages/ProfilePage'
// Note: Anda bisa menambahkan PWABadge dari modul jika diinginkan

function App() {
  const [currentPage, setCurrentPage] = useState('home');

  const renderPage = () => {
    switch (currentPage) {
      case 'home':
        return <HomePage onNavigate={setCurrentPage} />;
      case 'gallery':
        return <GalleryPage />;
      case 'profile':
        return <ProfilePage />;
      default:
        return <HomePage onNavigate={setCurrentPage} />;
    }
  };

  return (
    <>
      <Navbar currentPage={currentPage} onNavigate={setCurrentPage} />
      <main>
        {renderPage()}
      </main>
    </>
  )
}

export default App