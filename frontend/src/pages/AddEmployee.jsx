import React from 'react'

function AddEmployee() {
  return (
    <div>
        <h1>Add Employee</h1>
        <form>
           
            <label htmlFor="first_name">First Name</label>
            <input type="text" id="first_name" name="first_name" required />
            <br />
            <label htmlFor="last_name">Last Name</label>
            <input type="text" id="last_name" name="last_name" required />
            <br />
            <label htmlFor="email">Email</label>
            <input type="email" id="email" name="email" required />
            <br />
            <label htmlFor="password">Password</label>
            <input type="password" id="password" name="password" required />
            <br />
            <button type="submit">Add Employee</button>

        </form>
    </div>
  )
}

export default  AddEmployee;