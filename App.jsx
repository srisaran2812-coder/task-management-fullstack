
import React from 'react';

function App() {
  return (
    <div className="container mt-5">
      <div className="row justify-content-center">
        <div className="col-md-5">
          <div className="card shadow-lg p-4">

            <h2 className="text-center text-primary mb-4">
              Task Management
            </h2>

            <h4 className="text-center mb-3">
              Login
            </h4>

            <form>
              <div className="mb-3">
                <label className="form-label">
                  Email Address
                </label>
                <input
                  type="email"
                  className="form-control"
                  placeholder="Enter your email"
                />
              </div>

              <div className="mb-3">
                <label className="form-label">
                  Password
                </label>
                <input
                  type="password"
                  className="form-control"
                  placeholder="Enter your password"
                />
              </div>

              <button
                type="button"
                className="btn btn-primary w-100"
              >
                Login
              </button>
            </form>

            <p className="text-center mt-3">
              Don't have an account? Register
            </p>

          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
