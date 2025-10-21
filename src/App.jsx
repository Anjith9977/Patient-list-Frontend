import { Route, Routes } from 'react-router'
import './App.css'
import Landingpage from './components/Landingpage'
import Add from './components/Add'
import Edit from './components/Edit'
import AnjaliList from './components/AnjaliList'
import VivekList from './components/VivekList'
import RohitList from './components/RohitList'
import { useState } from 'react'
import { deleteApi, getPatient } from './API/AllApi'
import Header from './components/Header'
import PatientList from './components/PatientList'

function App() {

  const [patients, setPatients]=useState([])
  const [EditID, setEditId]=useState(null)

  console.log(EditID);
  

  const handleDelete=async(id)=>{
        try {

         await deleteApi(id)
        

         setPatients((prev) => prev.filter((p) => p.id !== id));
          
        } catch (error) {
           console.log(error);
           
        }
  }

  const GetPatient=()=>{
     getPatient().then(res => {
          console.log(res);
          setPatients(res.data)
    
        }).catch(err => {
          console.log(err);
    
        })
  }

  return (
    <>
    <Header/> 
      <Routes>
        <Route path='/' element={<Landingpage/>}/>
        <Route path='/add' element={<Add/>}/>
        <Route path='/edit' element={<Edit EditID={EditID} GetPatient={GetPatient}/>}/>
        <Route path='/dr-anjali' element={<AnjaliList setPatients={setPatients} patients={patients} handleDelete={handleDelete} setEditId={setEditId}/>}/>
        <Route path='/dr-vivek' element={<VivekList patients={patients} setPatients={setPatients} handleDelete={handleDelete} setEditId={setEditId}/>}/>
        <Route path='/dr-rohit' element={<RohitList patients={patients} setPatients={setPatients} handleDelete={handleDelete} setEditId={setEditId}/>}/>
        <Route path='/patients' element={<PatientList patients={patients} setPatients={setPatients}  handleDelete={handleDelete} GetPatient={GetPatient}  setEditId={setEditId}/>}/>
      </Routes>
    </>
  )
}

export default App
