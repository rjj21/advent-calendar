import {Routes, Route} from 'react-router-dom'
import { HomePage, Calendar2024, Calendar2025, Calendar2026 } from './pages'
import {Header} from './components'
import { MathJaxContext } from 'better-react-mathjax';

const App = () => {
    return (
        <MathJaxContext>
            <Routes>
                <Route element={<Header />}>
                    <Route path="/" element={<HomePage />} />
                    <Route path="/2024" element={<Calendar2024 />} />
                    <Route path="/2025" element={<Calendar2025 />} />
                    <Route path="/2026" element={<Calendar2026 />} />
                </Route>
            </Routes>
        </MathJaxContext>
    )
}

export default App
