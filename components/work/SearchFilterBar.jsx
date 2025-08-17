import { useState, useRef, useEffect } from "react";
import { FiSearch, FiX } from "react-icons/fi";

export const SearchFilterBar = ({ searchProject, setSearchProject, setSelectProject }) => {
  const [open, setOpen] = useState(false);
  const inputRef = useRef(null);

  useEffect(() => {
    if (open && inputRef.current) {
      inputRef.current.focus();
    }
  }, [open]);

  const handleSearchChange = (e) => {
    setSearchProject(e.target.value);
    setSelectProject(""); // Réinitialise la catégorie si on tape dans la recherche
  };

  return (
    <div className="relative flex items-center">
      {/* Icône Recherche */}
      <button
        onClick={() => setOpen((v) => !v)}
        className="p-2 text-gray-600 transition rounded-full hover:text-gray-900"
        aria-label="Toggle Search"
      >
        <FiSearch size={20} className="text-white" />
      </button>

      {/* Champ de recherche */}
      <input
        ref={inputRef}
        type="text"
        value={searchProject}
        onChange={handleSearchChange}
        placeholder="Rechercher un projet..."
        className={`transition-all duration-300 ease-in-out
          ${
            open
              ? "w-64 opacity-100 pl-3 ml-2 border border-gray-300 rounded text-black"
              : "w-0 opacity-0 pl-0 ml-0 border-0 pointer-events-none"
          }
          overflow-hidden
        `}
      />

      {/* Bouton fermer */}
      {open && (
        <button
          onClick={() => {
            setSearchProject("");
            setOpen(false);
          }}
          className="absolute p-1 text-gray-600 -translate-y-1/2 rounded-full right-1 top-1/2 hover:text-gray-900"
          aria-label="Clear Search"
        >
          <FiX size={18} />
        </button>
      )}
    </div>
  );
};

export default SearchFilterBar;
