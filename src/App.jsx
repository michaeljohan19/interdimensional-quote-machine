import './App.css'
import {useState, useEffect} from 'react'
import quotesData from './quotes.json'

function App() {
  const [currentQuote, setCurrentQuote] = useState(quotesData[0]);

  const [isFavorited, setIsFavorited] = useState(false);

  const [favoritesList, setFavoritesList] = useState([]);
  const [currentView, setCurrentView] = useState('generator');

  const [characterProfile, setCharacterProfile] = useState(null);
  const [isProfileOpen, setIsProfileOpen] = useState(false);

  const generateNewQuote = () => {
    const randomIndex = Math.floor(Math.random() * quotesData.length);
    const rawQuote = quotesData[randomIndex];
    const splitTime = rawQuote.when.split(", ");
    
    const formattedQuote = {
      id: rawQuote.id,
      who: rawQuote.who,
      what: rawQuote.what,
      season: splitTime[0],
      episode: splitTime[1]
    };

    setCurrentQuote(formattedQuote);

    const isAlreadyFavorited = favoritesList.some(favoritedQuote => favoritedQuote.id === formattedQuote.id);
    setIsFavorited(isAlreadyFavorited);

    setIsProfileOpen(false);
  };

  const toggleFavorite = () => {
    if (isFavorited) {
      const updatedList = favoritesList.filter(quote => quote.id !== currentQuote.id);
      setFavoritesList(updatedList);
      setIsFavorited(false);
    } else {
      setFavoritesList([...favoritesList, currentQuote]);    
      setIsFavorited(true);
    }
  };

  const removeFavorite = (idToRemove) => {
    const updateList = favoritesList.filter(quote => quote.id !== idToRemove);
    setFavoritesList(updateList);

    if (currentQuote.id === idToRemove) {
      setIsFavorited(false);
    }
  }

  const fetchCharacterProfile = async (characterName) => {
    try {
      const response = await fetch(`https://rickandmortyapi.com/api/character/?name=${characterName}`);
      const data = await response.json();

      if (data.results && data.results.length > 0) {
        setCharacterProfile(data.results[0]);
        setIsProfileOpen(true);
      } else {
        alert("Character not found in the multiverse!");
      }
    } catch (error) {
      console.error("Error fetching character profile:", error);
      /*alert("Failed to fetch character profile. Please try again later.");*/
    }
  };

  useEffect(() => {
    generateNewQuote();
  }, []);

  return (
    <div>
      {/* Top Navigation Bar */}
      <nav className="navbar">

        {/* Logo */}
        <div className="logo">
          ✨ Interdimensional <span className="text-green">Quote Machine</span>
        </div>

        {/*Buttons*/}
        <div className="nav-buttons">
          <button 
            className={currentView === 'generator' ? "btn-green" : "btn-dark"}
            onClick={() => setCurrentView('generator')}>
            Generate
          </button>
          <button 
            className={currentView === 'favorites' ? "btn-green" : "btn-dark"}
            onClick={() => setCurrentView('favorites')}
          >
            Favorites ({favoritesList.length})
          </button>
        </div>

      </nav>

      {/* Title Section */}
      <header className="header">
        <h1 className="header-title">
          <span className="text-green">Wubba Lubba</span> Dub Dub!
        </h1>
        <p className="header-subtitle">
          Discover the most iconic quotes from the multiverse of Rick & Morty! 
        </p>
      </header>

      {/*Conditional Rendering for Favorites View*/}
      {currentView === 'generator' ? (
          <>
            {/* GENERATOR - Quote Display Area */}
            {/* Main Quote & Profile Section */}
          <main className="generator-layout">
            
            <div className={`quote-card ${isProfileOpen ? 'shrink' : ''}`}>
              <button className="btn-favorite" onClick={toggleFavorite}>
                {isFavorited ? (
                  <svg viewBox="0 0 24 24" fill="#55cc55" height="28" width="28"><path d="M17 3H7c-1.1 0-2 .9-2 2v16l7-3 7 3V5c0-1.1-.9-2-2-2z"/></svg>
                ) : (
                  <svg viewBox="0 0 24 24" fill="none" stroke="#9ca3af" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" height="28" width="28"><path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"/></svg>
                )}
              </button>
              
              <h2 className="quote-text">"{currentQuote.what}"</h2>
              
              <div className="quote-info">
                <span 
                  className="char-name clickable" 
                  onClick={() => fetchCharacterProfile(currentQuote.who)}
                >
                  — {currentQuote.who}
                </span>
                
                <span className="badge">{currentQuote.season}</span>
                <span className="episode-name">{currentQuote.episode}</span>
              </div>
            </div>

            <div className={`profile-card ${isProfileOpen ? 'open' : ''}`}>
              {characterProfile && (
                <>
                  <button className="btn-close-profile" onClick={() => setIsProfileOpen(false)}>✖</button>
                  <img className="profile-image" src={characterProfile.image} alt={characterProfile.name} />
                  <h3 className="profile-name">{characterProfile.name}</h3>
                  
                  <div className="profile-details">
                    <p><strong>Status:</strong> <span className={`status ${characterProfile.status.toLowerCase()}`}></span> {characterProfile.status}</p>
                    <p><strong>Species:</strong> {characterProfile.species}</p>
                    <p><strong>Origin:</strong> {characterProfile.origin.name}</p>
                  </div>
                </>
              )}
            </div>

          </main>

            {/* Generate Button */}
            <div className="generate-area">
              <button className="btn-generate" onClick={generateNewQuote}>
                <span className="icon">↻</span> Generate New Quote
              </button>
              <p className="char-btn-desc">
                Click the character to view their profile!
              </p>
            </div>
          </>
        ) : (

        <main className="favorites-container">
          {/* FAVORITES - Quote Display Area */}
          <h2 className="favorites-title">Your Favorite Quotes</h2>
          
          {favoritesList.length === 0 ? (
            <p className="empty-state">You haven't favorited any quotes yet! Go back to the generator to save some!</p>
          ) : (
            <div className="favorites-list">
              {favoritesList.map(quote => (
                <div key={quote.id} className="favorite-card">

                  <button className="btn-remove" onClick={() => removeFavorite(quote.id)}>
                    <svg viewBox="0 0 24 24" fill="none" stroke="#dcdcdc" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" height="20" width="20">
                      <polyline points="3 6 5 6 21 6"/>
                      <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path>
                    </svg>
                  </button>

                  <p className="favorite-quote"> "{quote.what}" </p>
                  <div className="favorite-quote-info">
                    <span className="character-name">- {quote.who}</span>
                    <span className="badge">{quote.season}</span>
                    <span className="episode-name">{quote.episode}</span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </main>
      )}
    </div>
  )
}

export default App