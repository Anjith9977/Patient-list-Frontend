import React, { useEffect } from 'react'
import { Link } from 'react-router'
import Button from 'react-bootstrap/Button';
import Table from 'react-bootstrap/Table';
import { useState } from 'react';

function PatientList({setPatients,patients,GetPatient,setEditId,handleDelete}) {

     useEffect(() => {
      GetPatient()
      }, [ setPatients])

    return (
        <div className="container mt-4">

            <div className='text-end'>
                <Link to={'/add'}> <Button variant="primary"
                    style={{ backgroundColor: '#004080', borderColor: '#004080', fontWeight: '500' }}>
                    Add patient +
                </Button></Link>
            </div>

            <Table striped bordered hover className="table" style={{ marginTop: '20px' }}>
                <thead className="table-head">
                    <tr>
                        <th>Date</th>
                        <th>Time</th>
                        <th>Type</th>
                        <th>Patient ID</th>
                        <th>Patient Name</th>
                        <th>DOB</th>
                        <th>Doctor</th>
                        <th>Actions</th>
                    </tr>
                </thead>

                <tbody className="table-body">
                    {patients.length > 0 ? (
                        patients.map((p, index) => (
                            <tr key={index} className="table-body-row">
                                <td>{p.date}</td>
                                <td>{p.time}</td>
                                <td>{p.type}</td>
                                <td>{p.id}</td>
                                <td>{p.name}</td>
                                <td>{p.dob}</td>
                                <td>{p.doctor}</td>
                                <td>
                                   <Link to={'/edit'}> <Button onClick={()=>setEditId(p.id)} variant="link" className="p-0 border-0 bg-transparent">
                                        <i className="fa-solid fa-pen-to-square text-success ms-2" style={{ fontSize: '20px' }}></i>
                                    </Button></Link>

                                    <Button onClick={() => handleDelete(p.id)} variant="link" className="p-0 border-0 bg-transparent">
                                        <i className="fa-solid fa-trash text-danger ms-4" style={{ fontSize: '20px' }}></i>
                                    </Button>
                                </td>
                            </tr>
                        ))
                    ) : (
                        <tr>
                            <td colSpan="8" className="text-center text-muted">
                                No patients found for Dr. Anjali
                            </td>
                        </tr>
                    )}
                </tbody>
            </Table>
        </div>
    )
}

export default PatientList