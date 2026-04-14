function App() {
  const songs = [
    'midi-beethoven-moonlight-sonata.mp3',
    'midi-coldplay-viva-la-vida.mp3',
    'midi-never-gonna-give-you-up.mp3',
    'midi-pirates-of-the-caribbean.mp3',
    'midi-toto-africa.mp3',
  ]

  return (
    <div className="w-screen h-screen">
      <main className="flex flex-col gap-16 max-w-prose m-auto p-8 md:py-32">
        <header className="flex flex-col gap-4 items-center">
          <img src="/icon-192.png" alt="Logo" className="mx-auto w-20 h-20 rounded-full overflow-hidden" />

          <div className="text-center">
            <h1 className="text-2xl">Simple Music Player</h1>
            <p>Select any track and use the native controls to play it.</p>
          </div>
        </header>

        <ul className="flex flex-col gap-8">
          {songs.map((song) => (
            <li key={song} className="flex flex flex-col gap-2">
              <h2 className="text-lg text-center">{song.replace('.mp3', '')}</h2>
              <audio controls className="w-full">
                <source src={`/${song}`} type="audio/mp3" />
                Your browser does not support the audio tag.
              </audio>
            </li>
          ))}
        </ul>
      </main>
    </div>
  )
}

export default App
