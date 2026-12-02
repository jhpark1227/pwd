import { Routes, Route } from 'react-router-dom'
import RootLayout from 'src/layouts/RootLayout'
import Detail from 'src/routes/Detail'
import Feed from 'src/routes/Feed'
import News from 'src/routes/News'
import NotFound from 'src/routes/NotFound'

function App() {
  return (
    <RootLayout>
      <Routes>
        <Route path="/" element={<Feed />} />
        <Route path="/news" element={<News />} />
        <Route path="/:slug" element={<Detail />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </RootLayout>
  )
}

export default App
