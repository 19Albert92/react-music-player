
import { MusicPlayer } from "./components/MusicPlayer";
import { AllSongs } from "./components/AllSongs";

import { BrowserRouter, Routes, Route } from "react-router";
import { Navbar } from "./components/Navbar";
import {MusicPlayerProvider} from "./context/MusicPlayerContext.jsx";
import {Playlist} from "./components/Playlist.jsx";

function App() {
  return (
      <BrowserRouter>
        <MusicPlayerProvider>
          <div className="app">
            <Navbar />
            <main className="app-main">
              <div className="player-section">
                <MusicPlayer />
              </div>
              <div className="content-section">
                <Routes>
                  <Route path="/" element={<AllSongs />} />
                  <Route path="/playlists" element={<Playlist />} />
                </Routes>
              </div>
            </main>
          </div>
        </MusicPlayerProvider>
      </BrowserRouter>
  );
}

export default App;
