import React, { useState, useEffect } from 'react'
import { editApi, getEditPatient } from '../API/AllApi'
import { Link, useNavigate } from 'react-router-dom'

function Edit({ EditID, GetPatient }) {

  const [Editinput, setEditinput] = useState({
    name: "",
    dob: "",
    date: "",
    time: "",
    type: "",
    doctor: ""
  })

  const navigate = useNavigate()

  // Fetch patient details by ID
  const getPatientEdit = async () => {
    try {
      const result = await getEditPatient(EditID)
      console.log(result);
      setEditinput(result.data)
    } catch (error) {
      console.log(error);
    }
  }

  useEffect(() => {
    getPatientEdit()
  }, [])

  // Edit patient details
  const editPatient = async () => {
    try {
      await editApi(EditID, Editinput)
      alert("Patient details updated successfully!")
      GetPatient() // refresh data
      navigate('/') // redirect back to home or patient list
    } catch (error) {
      console.log(error);
    }
  }

  return (
    <div>
      <div className="d-flex justify-content-center mt-5">
        <div className='add-box' style={{
          border: '2px solid #004080',
          borderRadius: '10px',
          padding: '30px',
          boxShadow: '0 4px 12px rgba(0,0,0,0.15)',
          backgroundColor: '#ffffff',
          width: '400px'
        }}>
          <div className='input-feild d-flex flex-column gap-3'>

            {/* Patient Name */}
            <div className="d-flex flex-column">
              <label className="form-label fw-semibold">Patient Name</label>
              <input
                value={Editinput?.name}
                type="text"
                className="form-control border border-2 border-dark"
                placeholder="Enter Patient Name"
                onChange={(e) => setEditinput({ ...Editinput, name: e.target.value })}
              />
            </div>

            {/* Date of Birth */}
            <div className="d-flex flex-column">
              <label className="form-label fw-semibold">Date of Birth</label>
              <input
                value={Editinput?.dob}
                type="date"
                className="form-control border border-2 border-dark"
                onChange={(e) => setEditinput({ ...Editinput, dob: e.target.value })}
              />
            </div>

            {/* Date */}
            <div className="d-flex flex-column">
              <label className="form-label fw-semibold">Date</label>
              <input
                value={Editinput?.date}
                type="date"
                className="form-control border border-2 border-dark"
                onChange={(e) => setEditinput({ ...Editinput, date: e.target.value })}
              />
            </div>

            {/* Time */}
            <div className="d-flex flex-column">
              <label className="form-label fw-semibold">Time</label>
              <input
                value={Editinput?.time}
                type="time"
                className="form-control border border-2 border-dark"
                onChange={(e) => setEditinput({ ...Editinput, time: e.target.value })}
              />
            </div>

            {/* Type */}
            <div className="d-flex flex-column">
              <label className="form-label fw-semibold">Type</label>
              <select
                className="form-control border border-2 border-dark"
                value={Editinput?.type}
                onChange={(e) => setEditinput({ ...Editinput, type: e.target.value })}
              >
                <option value="">Select type</option>
                <option value="Orthopedic Surgeon">Orthopedic Surgeon</option>
                <option value="ECG">ECG</option>
                <option value="ENT Specialist">ENT Specialist</option>
              </select>
            </div>

            {/* Doctor */}
            <div className="d-flex flex-column">
              <label className="form-label fw-semibold">Doctor</label>
              <select
                className="form-control border border-2 border-dark"
                value={Editinput?.doctor}
                onChange={(e) => setEditinput({ ...Editinput, doctor: e.target.value })}
              >
                <option value="">Select doctor</option>
                <option value="Anjali">Anjali</option>
                <option value="Vivek">Vivek</option>
                <option value="Rohit">Rohit</option>
              </select>
            </div>

            {/* Submit Button */}
            <button onClick={editPatient} className="btn btn-primary mt-3">
              Edit Patient
            </button>

          </div>
        </div>
      </div>
    </div>
  )
}

export default Edit
