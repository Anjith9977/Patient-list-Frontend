import React, { useEffect } from 'react';
import Button from 'react-bootstrap/Button';
import Table from 'react-bootstrap/Table';
import { getPatient } from '../API/AllApi';
import { Link } from 'react-router-dom';

function AnjaliList({ patients, setPatients, handleDelete, setEditId }) {

  const doctor = "Anjali"

  useEffect(() => {
    getPatient().then(res => {
      console.log(res);
      setPatients(res.data.filter(p => p.doctor === doctor))
    }).catch(err => {
      console.log(err);
    })
  }, [doctor, setPatients])

  return (
    <div className="container mt-4">

      <div className='text-end'>
        <Link to={'/add'}>
          <Button variant="primary"
            style={{ backgroundColor: '#004080', borderColor: '#004080', fontWeight: '500' }}>
            Add patient +
          </Button>
        </Link>
      </div>

      {/* Heading and Badge to indicate Dr. Anjali's page */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '20px' }}>
        <h2 style={{ color: '#004080', fontWeight: 600 }}>
          Patients of Dr. Anjali
        </h2>
        <span style={{
          backgroundColor: '#004080',
          color: '#fff',
          padding: '5px 12px',
          borderRadius: '8px',
          fontWeight: '500'
        }}>
          Dr. Anjali
        </span>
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
                  <Link to={'/edit'}>
                    <Button onClick={() => setEditId(p.id)} variant="link" className="p-0 border-0 bg-transparent">
                      <i className="fa-solid fa-pen-to-square text-success ms-2" style={{ fontSize: '20px' }}></i>
                    </Button>
                  </Link>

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
  );
}

export default AnjaliList;
