import React from "react";
import "./style.css";
import CustomButton from "../atoms/customButton";

const jobList = [
  {
    title: "Doctor",
    location: "Kochi",
    description: "General practitioner needed for outpatient services.",
  },
  {
    title: "Nurse",
    location: "Mumbai",
    description: "Experienced RN for night shifts in emergency department.",
  },
  {
    title: "Doctor",
    location: "Delhi",
    description: "Pediatrician with minimum 3 years of experience.",
  },
  {
    title: "Nurse",
    location: "Chennai",
    description: "ICU nurse required with critical care certification.",
  },
];

export default function JobCarousel() {
  return (
    <div className="carousel-container">
      <div className="carousel-track">
        {[...jobList, ...jobList].map((job, index) => (
          <div className="job-card" key={index}>
            <h3>{job.title}</h3>
            <p>{job.description}</p>
            <div className="card-footer">
              <h5>{job.location}</h5>
              <CustomButton>Apply Now</CustomButton>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
