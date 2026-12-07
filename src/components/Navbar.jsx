
import React from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { logout } from '../redux/authSlice';

export default function Navbar() {

  const user = useSelector((state) => state.auth.user);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleLogout = () => {
    dispatch(logout());
    navigate('/login');
  };

  return (
    <header
      style={{
        backgroundColor: '#1e3a8a',
        color: 'white',
        padding: '14px 20px'
      }}
    >
      <div
        className="container"
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center'
        }}
      >
        <div>
          <h1 style={{ fontSize: '1.2rem' }}>
            Polytech Portal -- MERN S7
          </h1>
        </div>

        <nav style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>

          <NavLink
            to="/"
            end
            className={({ isActive }) =>
              isActive ? 'nav-link active' : 'nav-link'
            }
          >
            Accueil
          </NavLink>

          <NavLink
            to="/articles"
            className={({ isActive }) =>
              isActive ? 'nav-link active' : 'nav-link'
            }
          >
            Articles (API)
          </NavLink>

          <NavLink
            to="/nouveau"
            className={({ isActive }) =>
              isActive ? 'nav-link active' : 'nav-link'
            }
          >
            + Publier
          </NavLink>

          {user ? (
            <>
              <span style={{ color: 'white' }}>
                Bonjour, {user.name}
              </span>

              <button
                type="button"
                onClick={handleLogout}
                className="nav-link"
              >
                Déconnexion
              </button>
            </>
          ) : (
            <>
              <NavLink
                to="/login"
                className={({ isActive }) =>
                  isActive ? 'nav-link active' : 'nav-link'
                }
              >
                Login
              </NavLink>

              <NavLink
                to="/register"
                className={({ isActive }) =>
                  isActive ? 'nav-link active' : 'nav-link'
                }
              >
                Register
              </NavLink>
            </>
          )}

        </nav>
      </div>
    </header>
  );
}
