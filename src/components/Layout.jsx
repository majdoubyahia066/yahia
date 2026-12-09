import { Outlet } from 'react-router-dom';
import Navbar from './Navbar.jsx';
import '../styles/layout.css';

function Layout() {
  return (
    <div className="layout">
      <Navbar />
      <main className="layout__main">
        <Outlet />
      </main>
      <footer className="footer">
        <p className="container">MYfilm · Service API, CRUD et formulaires développés par Yahia</p>
      </footer>
    </div>
  );
}

export default Layout;
