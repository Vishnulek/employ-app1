import React from 'react'
import Navbar from './Navbar'

const Viewall = () => {
    return (
        <div>
            <Navbar/>
            <div className="container">
                <div className="row">
                    <div className="col col-12 col-sm-12 col-md-12 col-lg-12 col-xl-12 col-xxl-12">

                        <table class="table">
                            <thead>
                                <tr>
                                    <th scope="col">SL.NO</th>
                                    <th scope="col">Name</th>
                                    <th scope="col">ID</th>
                                    <th scope="col">Designation</th>
                                    <th scope="col">Date of join</th>
                                    <th scope="col">Salary</th>
                                </tr>
                            </thead>
                            <tbody>
                                <tr>
                                    <th scope="row">1</th>
                                    <td>Mark</td>
                                    <td>REC098</td>
                                    <td>HR</td>
                                    <td>July 16 2028</td>
                                    <td>9876</td>
                                </tr>
                                <tr>
                                    <th scope="row">2</th>
                                    <td>Melvin</td>
                                    <td>REC097</td>
                                    <td>Manager</td>
                                    <td>July 16 2027</td>
                                    <td>98765</td>
                                </tr>
                                <tr>
                                    <th scope="row">3</th>
                                    <td>Lekshmi</td>
                                    <td>REC096</td>
                                    <td>CEO</td>
                                    <td>July 16 2026</td>
                                    <td>9874</td>
                                </tr>
                                <tr>
                                    <th scope="row">4</th>
                                    <td>Jith</td>
                                    <td>REC095</td>
                                    <td>CIO</td>
                                    <td>July 16 2025</td>
                                    <td>98763</td>
                                </tr>
                                <tr>
                                    <th scope="row">5</th>
                                    <td>ABi</td>
                                    <td>REC984</td>
                                    <td>VP</td>
                                    <td>July 16 2024</td>
                                    <td>987643</td>
                                </tr>
                                <tr>
                                    <th scope="row">6</th>
                                    <td>Priya</td>
                                    <td>REC983</td>
                                    <td>Director of IT</td>
                                    <td>July 16 2000</td>
                                    <td>987654</td>
                                </tr>
                                <tr>
                                    <th scope="row">7</th>
                                    <td>Abijith</td>
                                    <td>REC982</td>
                                    <td>Senior manager</td>
                                    <td>July 16 2022</td>
                                    <td>9876543</td>
                                </tr>
                                <tr>
                                    <th scope="row">8</th>
                                    <td>Maheshwar</td>
                                    <td>REC292</td>
                                    <td>Tester</td>
                                    <td>July 4 2028</td>
                                    <td>98745</td>
                                </tr>
                                <tr>
                                    <th scope="row">9</th>
                                    <td>Jithlekshmi</td>
                                    <td>REC293</td>
                                    <td>TL</td>
                                    <td>July 23 2023</td>
                                    <td>2589</td>
                                </tr>
                                <tr>
                                    <th scope="row">10</th>
                                    <td>Lekshmi</td>
                                    <td>REC294</td>
                                    <td>Designer</td>
                                    <td>July 22 20</td>
                                    <td>14785</td>
                                </tr>

                            </tbody>
                        </table>

                    </div>
                </div>
            </div>
        </div>
    )
}

export default Viewall
