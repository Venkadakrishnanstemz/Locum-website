import React from "react";
import "./style.css";
import doctorImage from "../../assets/doc1.webp";
import nurseImage from "../../assets/nurse.png";

const InfoCard = () => {
  return (
    <div className="container position-relative py-5">
      <div className="card position-absolute card-top-left">
        <div className="card-body">
          <span>Available Locum Jobs</span>
          <h5>50</h5>
        </div>
      </div>

      <div className="card position-absolute card-top-right">
        <img src={doctorImage} className="card-img-top" alt="Doctor" />
      </div>

      <div className="card position-absolute card-middle-left">
        <div className="card-body">
          <h5>+10K</h5>
          <p>Satisfied Applicants</p>
        </div>
      </div>

      <div className="card position-absolute card-middle-right">
        <div className="card-body">
          <p>Register for a</p>
          <strong>free account</strong>
        </div>
      </div>

      <div className="card position-absolute card-bottom-left">
        <img src={nurseImage} className="card-img-top" alt="Nurse" />
      </div>

      <div className="card position-absolute card-bottom-center">
        <div className="card-body">
          <p>Nurse Supervision</p>
        </div>
      </div>

      <div className="dotted-line dotted-line-top-left" />
      <div className="dotted-line dotted-line-middle-right" />
    </div>
  );
};

export default InfoCard;
