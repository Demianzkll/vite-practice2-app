export const Header = ({activePage, onNavigate}) => {
  return (
    <nav className="bg-blue-600 text-white p-4">
      <div className="max-w-4xl mx-auto flex justify-between items-center">
        <h1 className="text-xl font-bold">Vite + Tailwind v4</h1>
        <div className="flex gap-4">

          <button 
            onClick={() => onNavigate('home')}
            className={`hover:underline ${activePage === 'home' ? 'front-bold' : ''}`}
            >
            Головна
          </button>

          <button 
            onClick={() => onNavigate('about')}
            className={`hover:underline ${activePage === 'about' ? 'front-bold' : ''}`}
            >
            Про нас
          </button>
        </div>
      </div>
    </nav>
);
}
