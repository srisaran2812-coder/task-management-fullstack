
import React, { useState } from 'react';

function App() {
  const [isRegister, setIsRegister] = useState(false);

  return (
    <div className="container mt-5">
      <div className="row justify-content-center">
        <div className="col-md-5">
          <div className="card shadow-lg p-4">

            <h2 className="text-center text-primary mb-4">
              Task Management
            </h2>

            <h4 className="text-center mb-3">
              {isRegister ? 'Create Account' : 'Login'}
            </h4>

            <form onSubmit={(e) => e.preventDefault()}>

              {isRegister && (
                <div className="mb-3">
                  <label className="form-label">Full Name</label>
                  <input
                    type="text"
                    className="form-control"
                    placeholder="Enter your name"
                    required
                  />
                </div>
              )}

              <div className="mb-3">
                <label className="form-label">
                  Email Address
                </label>
                <input
                  type="email"
                  className="form-control"
                  placeholder="Enter your email"
                  required
                />
              </div>

              <div className="mb-3">
                <label className="form-label">Password</label>
                <input
                  type="password"
                  className="form-control"
                  placeholder="Enter your password"
                  required
                />
              </div>

              <button
                type="submit"
                className="btn btn-primary w-100"
              >
                {isRegister ? 'Register' : 'Login'}
              </button>
            </form>

            <p className="text-center mt-3">
              {isRegister
                ? 'Already have an account?'
                : "Don't have an account?"}

              {' '}

              <button
                type="button"
                className="btn btn-link p-0"
                onClick={() => setIsRegister(!isRegister)}
              >
                {isRegister ? 'Login' : 'Register'}
              </button>
            </p>

          </div>
        </div>
      </div>
    </div>
  );
}

export default App;

