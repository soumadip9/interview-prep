import React from 'react';

const Login = () => {
  return (
    <main>
        <div className="form-container">
            <h1>
                Login Page
            </h1>
            <form>
                <div className="input-group">
                <label htmlFor="email">Email</label>
                <input type="email" id="email" name="email" required placeholder='Enter your Email Address'/>
                </div>
                <div className="input-group">

                <label htmlFor="password">Password</label>
                <input type="password" id="password" name="password" required placeholder='Enter your Password'/>
           </div>
              <button className='button primary-button'>Login</button>
            </form>
        </div>
    </main>
  );
};

export default Login;