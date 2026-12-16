import { useState } from 'react';
import { Link, NavLink, Route, Routes } from 'react-router-dom';
import Icon from './components/Icon.jsx';
import StudentList from './pages/StudentList.jsx';
import AddStudent from './pages/AddStudent.jsx';
import EditStudent from './pages/EditStudent.jsx';
import NotFound from './pages/NotFound.jsx';
import { loadStudents, saveStudents } from './storage.js';

export default function App() {
  const [initialData] = useState(loadStudents);
  const [students, setStudents] = useState(initialData.students);

  // All pages share this state and the same localStorage key.
  function updateStudents(nextStudents) {
    if (initialData.error) return initialData.error;
    try {
      saveStudents(nextStudents);
      setStudents(nextStudents);
      return '';
    } catch {
      return 'Unable to save. Your browser storage may be full or disabled. Please try again.';
    }
  }

  const pageProps = { students, updateStudents, storageError: initialData.error };

  return (
    <>
      <header className="site-header">
        <div className="header-inner">
          <Link className="brand" to="/" aria-label="StudentBook home">
            <span className="brand-icon"><Icon name="book" size={24} /></span>
            Student<span>Book</span>
          </Link>
          <nav className="main-nav" aria-label="Main navigation">
            <NavLink className="nav-link" to="/" end>Students</NavLink>
            <NavLink className="nav-link" to="/students/add">Add student</NavLink>
          </nav>
        </div>
      </header>
      <main className="container">
        {initialData.error && <p className="error-message" role="alert">{initialData.error}</p>}
        <Routes>
          <Route path="/" element={<StudentList {...pageProps} />} />
          <Route path="/students/add" element={<AddStudent {...pageProps} />} />
          <Route path="/students/:id/edit" element={<EditStudent {...pageProps} />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
        <footer className="page-footer"><Icon name="device" size={17} /><p>Saved in this browser with localStorage. Your records stay here when you refresh.</p></footer>
      </main>
    </>
  );
}
