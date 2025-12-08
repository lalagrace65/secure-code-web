import './App.css'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import HomePage from './components/HomePage'
import Background from './Background'
import SqlInjectionDemo from './components/IDE_Template/SqlInjectionDemo'
import BufferOverflowDemo from './components/IDE_Template/BufferOverflowDemo'
import FileUploadDemo from './components/IDE_Template/FileUploadDemo'


function App() {

  return (
    <BrowserRouter>
    <Background />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/sqlInjection" element={<SqlInjectionDemo />} />
        <Route path="/bufferOverflow" element={<BufferOverflowDemo />} />
        <Route path="/fileUpload" element={<FileUploadDemo />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
