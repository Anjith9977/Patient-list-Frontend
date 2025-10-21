import React from 'react'
import Container from 'react-bootstrap/Container';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import Button from 'react-bootstrap/Button';
import Card from 'react-bootstrap/Card';
import { Link } from 'react-router';
import AnjaliImg from '../assets/Anjali.avif';
import VivekImg from '../assets/vivek-sharma.jpg';
import RohitImg from '../assets/Rohit.jpg';




function Landingpage() {
    return (
        <div className='body' >
            <div className='Heading text-center mt-5'>
                <h1>Register Patients</h1>
            </div>

            <Container className='doctor-list'> 
                <Row>
                    <Col>
                        <Card className='Card'>
                            <Card.Img className='DR-img' variant="top" src={AnjaliImg} />
                            <Card.Body className='text-center'>
                                <Card.Title>Dr. Anjali</Card.Title>
                                <Card.Text>
                                    Orthopedic Surgeon
                                </Card.Text>
                                <Link to={'/dr-anjali'}><Button className='add-btn' variant="primary">Patient</Button></Link>
                            </Card.Body>
                        </Card></Col>



                    <Col>
                        <Card className='Card'>
                            <Card.Img className='DR-img' variant="top" src={VivekImg} />
                            <Card.Body className='text-center' style={{ minHeight: '150px' }}>  {/* Added minHeight */}
                                <Card.Title>Dr. Vivek</Card.Title>
                                <Card.Text>
                                    ECG
                                </Card.Text>
                                <Link to={'/dr-vivek'}><Button className='add-btn' variant="primary">Patients</Button></Link>
                            </Card.Body>
                        </Card>
                    </Col>




                    <Col>
                        <Card className='Card'>
                            <Card.Img className='DR-img' variant="top" src={RohitImg} />
                            <Card.Body className='text-center'>
                                <Card.Title>Dr. Rohit</Card.Title>
                                <Card.Text>
                                    ENT Specialist
                                </Card.Text>
                                <Link to={'/dr-rohit'}><Button className='add-btn' variant="primary">Patients</Button></Link>
                            </Card.Body>
                        </Card></Col>

                </Row>
            </Container>
        </div>
    )
}

export default Landingpage