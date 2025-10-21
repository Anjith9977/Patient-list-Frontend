import React from 'react'
import { postApi } from '../API/AllApi'
import { useState } from 'react'
import { Link } from 'react-router'
import { useNavigate } from 'react-router-dom'

function Add() {

  const [input,setinput]=useState({
    name: "",
    dob: "",
    date: "",
    time: "",
    type: "",
    doctor: ""
  })

  const navigate = useNavigate()  

  const handleAdd=(data)=>{
    const ismepty = !data.name || !data.dob || !data.date || !data.time || !data.type || !data.doctor
    if(ismepty){
      alert("enter the field")
    }
     postApi(data).then(res=>{
      console.log(res);
      alert("Patient added successfully")

       if (data.doctor === "Anjali") {
        navigate("/dr-anjali")
      } else if (data.doctor === "Vivek") {
        navigate("/dr-vivek")
      } else if (data.doctor === "Rohit") {
        navigate("/dr-rohit")
      } else {
        navigate("/patients") // fallback
      }
      

     }).catch(err=>{
      console.log(err);
      
     })
  }

  return (
    <div className="d-flex justify-content-center mt-5">
      <div className='add-box' style={{
        border: '2px solid #004080',  // border color for the box
        borderRadius: '10px',         // rounded corners
        padding: '30px',               // inner spacing
        boxShadow: '0 4px 12px rgba(0,0,0,0.15)', // subtle shadow
        backgroundColor: '#ffffff',    // white background
        width: '400px'                 // fixed width so box is visible
      }}>
        <div className='input-feild d-flex flex-column gap-3'>

          {/* Patient Name */}
          <div className="d-flex flex-column">
            <label className="form-label fw-semibold">Patient Name</label>
            <input
              type="text"
              className="form-control border border-2 border-dark"
              placeholder="Enter Patient Name"
              onChange={(e) => setinput({ ...input, name: e.target.value })}
            />
          </div>

          {/* Date of Birth */}
          <div className="d-flex flex-column">
            <label className="form-label fw-semibold">Date of Birth</label>
            <input
              type="date"
              className="form-control border border-2 border-dark"
              onChange={(e) => setinput({ ...input, dob: e.target.value })}
            />
          </div>

          {/* Date */}
          <div className="d-flex flex-column">
            <label className="form-label fw-semibold">Date</label>
            <input
              type="date"
              className="form-control border border-2 border-dark"
              onChange={(e) => setinput({ ...input, date: e.target.value })}
            />
          </div>

          {/* Time */}
          <div className="d-flex flex-column">
            <label className="form-label fw-semibold">Time</label>
            <input
              type="time"
              className="form-control border border-2 border-dark"
              onChange={(e) => setinput({ ...input, time: e.target.value })}
            />
          </div>

          {/* Type */}
          <div className="d-flex flex-column">
            <label className="form-label fw-semibold">Type</label>
            <select className="form-control border border-2 border-dark"
              onChange={(e) => setinput({ ...input, type: e.target.value })} >
              <option value="">Select type</option>
              <option value="Orthopedic Surgeon">Orthopedic Surgeon</option>
              <option value="ECG">ECG</option>
              <option value="ENT Specialist">ENT Specialist</option>
            </select>
          </div>

          {/* Doctor */}
          <div className="d-flex flex-column">
            <label className="form-label fw-semibold">Doctor</label>
            <select className="form-control border border-2 border-dark"
              onChange={(e) => setinput({ ...input, doctor: e.target.value })} >
              <option value="">Select doctor</option>
              <option value="Anjali">Anjali</option>
              <option value="Vivek">Vivek</option>
              <option value="Rohit">Rohit</option>
            </select>
          </div>

          {/* Submit Button */}
         <Link to={'/patients'}> <button onClick={()=>handleAdd(input)} className="btn btn-primary mt-3">Add Patient</button></Link>

        </div>
      </div>
    </div>
  )
}

export default Add
