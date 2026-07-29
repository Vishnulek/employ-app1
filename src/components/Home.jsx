import React from 'react'
import Navbar from './Navbar'

const Home = () => {
  return (
    <div>
      <Navbar/>
      <div className="container">
        <div className="row">
          <div className="col col-12 col-sm-12 col-md-12 col-lg-12 col-xl-12 col-xxl-12">
            <div className="row g-3">
              <div className="col col-12 col-sm-6 col-xl-6 col-lg-6 col-xxl-6 col-md-6">
                <label htmlFor="" className="form-label">Name</label>
                <input type="text" className="form-control" />
              </div>
              <div className="col col-12 col-sm-6 col-xl-6 col-lg-6 col-xxl-6 col-md-6">
                <label htmlFor="" className="form-label">ID</label>
                <input type="text" className="form-control" />
              </div>
              <div className="col col-12 col-sm-6 col-xl-6 col-lg-6 col-xxl-6 col-md-6">
                <label htmlFor="" className="form-label">Address</label>
                <textarea name="" id="" className="form-control"></textarea>
              </div>
              <div className="col col-12 col-sm-6 col-xl-6 col-lg-6 col-xxl-6 col-md-6">
                <label htmlFor="" className="form-label">Designation</label>
                <input type="text" className="form-control" />
              </div>
              <div className="col col-12 col-sm-6 col-xl-6 col-lg-6 col-xxl-6 col-md-6">
                <label htmlFor="" className="form-label">Date of join</label>
                <input type="date" name="" id="" className="form-control" />
              </div>
              <div className="col col-12 col-sm-6 col-xl-6 col-lg-6 col-xxl-6 col-md-6">
                <label htmlFor="" className="form-label">Salary</label>
                <input type="number" name="" id="" className="form-control" />
              </div>
              <div className="col col-12 col-sm-6 col-xl-6 col-lg-6 col-xxl-6 col-md-6">
                <label htmlFor="" className="form-label">Email ID</label>
                <input type="text" className="form-control" />
              </div>
              <div className="col col-12 col-sm-6 col-xl-6 col-lg-6 col-xxl-6 col-md-6">
                <label htmlFor="" className="form-label">Password</label>
                <input type="password" name="" id="" className="form-control" />
              </div>
              <div className="col col-12 col-sm-12 col-xl-12 col-lg-12 col-xxl-12 col-md-12">
                <label htmlFor="" className="form-label">Gender</label>
                <input type="radio" name="" id="" className="form-check-input" />
                <label htmlFor="" className="form-check-label">Male</label>
                <input type="radio" name="" id="" className="form-check-input" />
                <label htmlFor="" className="form-check-label">Female</label>
              </div>
              <div className="col col-12 col-sm-12 col-xl-12 col-lg-12 col-xxl-12 col-md-12">
                <button className="btn btn-success">Submit</button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Home
