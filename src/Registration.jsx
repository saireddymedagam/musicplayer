import React, { useRef } from 'react';

const Registration = () => {
    let fullnameref=useRef();
    let emailref=useRef();
    let mobileref=useRef();
    let departmentref=useRef();
    let handlesubmit=(e)=>{
        e.preventDefault();
        console.log(fullnameref.current.value);
        console.log(emailref.current.value);
        console.log(mobileref.current.value);
        console.log(departmentref.current.value);
    }

  return (
    <div>
      <form action="" onSubmit={handlesubmit}>
        <label htmlFor="">Fullname</label>
        <input type="text" ref={fullnameref}/><br /><br />

        <label htmlFor="">Email</label>
        <input type="text" ref={emailref} /><br /><br />

        <label htmlFor="">Mobile</label>
        <input type="text" ref={mobileref}/><br /><br />

        <label htmlFor="">Department</label>
         <input type="text" ref={departmentref}/><br /><br />

         <button>Submit</button>
      </form>
    </div>
  );
}

export default Registration;
