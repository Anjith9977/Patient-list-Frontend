import React from 'react'
import { Link } from 'react-router'

function Header() {
    return (
        <div>
            <nav class="navbar navbar-expand-lg" style={{ backgroundColor: '#004080' }}>
                <div class="container-fluid ">
                    <div>
                        <img style={{width:'45px'}} src="public/logo.png" alt=""/><span style={{fontWeight:'bold',color:"#fff"}}>Medical Care</span>
                        
                    <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav" aria-controls="navbarNav" aria-expanded="false" aria-label="Toggle navigation">
                        <span class="navbar-toggler-icon"></span>
                    </button>
                    </div>
                    <div className="collapse navbar-collapse justify-content-end" id="navbarNav" >
                        <ul class="navbar-nav">
                            <Link to={'/'}><li class="nav-item">
                               <a class="navbar-brand text-white" href="#" >Home</a>
                            </li></Link>
                            <Link to={'add'}><li class="nav-item">
                             <a class="navbar-brand text-white" href="#">Add Patients</a>
                            </li></Link>
                            <Link to={'patients'}>
                              <li class="nav-item">
                                <a class="navbar-brand text-white" href="#">Patients</a>
                            </li></Link>
                        </ul>
                    </div>
                </div>
            </nav>
        </div>
    )
}

export default Header