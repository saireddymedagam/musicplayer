import React, { useRef } from 'react';

const Login = () => {
    let emailref=useRef();
    let passwordref=useRef();
    let handlesubmit = (e) => {
        e.preventDefault();
        console.log(emailref.current.value);
        console.log(passwordref.current.value);
    };
  return (
    <div>
      <form action="" onSubmit={handlesubmit}>
        <label htmlFor=""> Email</label>
        <input type="text" ref={emailref}/> <br /><br />

        <label htmlFor="">Password</label>
        <input type="text" ref={passwordref}/> <br /><br />

        <button>Submit</button>
      </form>
    </div>
  );
}

export default Login;
