import { Routes, Route } from 'react-router-dom'
import RootLayout from 'src/layouts/RootLayout'
import Detail from 'src/routes/Detail'
import Feed from 'src/routes/Feed'
import About from 'src/routes/About'

function App() {
  return (
    <RootLayout>
      <Routes>
        <Route path="/" element={<Feed />} />
        <Route path="/about" element={<About />} />
        <Route path="/:slug" element={<Detail />} />
      </Routes>
    </RootLayout>
  )
}

export default App
