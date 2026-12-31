"use client";

import { useState, useEffect, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import PageBanner from "@/components/layout/PageBanner";
import { getCourses, submitRegistration } from "@/lib/api";

const DEFAULT_COURSES = [
  { id: 1, title: "PRACTICAL SAFETY TRAINING COURSE", duration: "45 Days" },
  { id: 3, title: "Diploma in Information Technology (DIT)", duration: "12 Months" },
  { id: 4, title: "Professional Computer Skills Course", duration: "3 Months" },
  { id: 5, title: "Graphic Designing", duration: "3 Months" },
  { id: 6, title: "Web Designing & Development", duration: "3 Months" },
  { id: 8, title: "English Speaking Proficiency Course", duration: "3 Months" },
  { id: 11, title: "Global Rigger Training Course", duration: "35 Days" },
  { id: 49, title: "CIT 2.0 International", duration: "6 Months" },
];

function RegistrationForm() {
  const searchParams = useSearchParams();
  const [step, setStep] = useState(1);
  const [courses, setCourses] = useState(DEFAULT_COURSES);
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [submissionError, setSubmissionError] = useState("");
  const [generatedEnrollmentNo, setGeneratedEnrollmentNo] = useState("");

  // Form State
  const [formData, setFormData] = useState({
    // Step 1: Personal Info
    fullName: "",
    fatherName: "",
    cnic: "",
    dob: "",
    gender: "male",
    phone: "",
    email: "",
    address: "",
    city: "Bannu City",

    // Step 2: Academic History
    lastQualification: "Matriculation",
    boardUniversity: "BISE Bannu",
    passingYear: "2025",
    totalMarks: "1100",
    obtainedMarks: "",
    percentage: "",

    // Step 3: Program & Documents
    selectedCourseId: 3,
    selectedProgram: "Diploma in Information Technology (DIT)",
    shiftPreference: "Morning (9:00 AM - 1:00 PM)",
    uploadedFileName: "",
    notes: "",
    agreeTerms: false,
  });

  // Load live courses from Academy Management System
  useEffect(() => {
    async function loadCourses() {
      try {
        const liveCourses = await getCourses();
        if (liveCourses && liveCourses.length > 0) {
          setCourses(liveCourses);

          // Check if URL specified a course_id
          const urlCourseId = searchParams.get("course_id");
          const urlCourseTitle = searchParams.get("course_title");

          if (urlCourseId) {
            const found = liveCourses.find((c) => String(c.id) === String(urlCourseId));
            if (found) {
              setFormData((prev) => ({
                ...prev,
                selectedCourseId: found.id,
                selectedProgram: found.title,
              }));
            }
          } else if (urlCourseTitle) {
            const found = liveCourses.find(
              (c) => c.title.toLowerCase() === urlCourseTitle.toLowerCase()
            );
            if (found) {
              setFormData((prev) => ({
                ...prev,
                selectedCourseId: found.id,
                selectedProgram: found.title,
              }));
            }
          }
        }
      } catch (e) {
        console.warn("Could not load courses from API:", e);
      }
    }

    loadCourses();
  }, [searchParams]);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => {
      const updated = {
        ...prev,
        [name]: type === "checkbox" ? checked : value,
      };

      if (name === "selectedCourseId") {
        const course = courses.find((c) => String(c.id) === String(value));
        if (course) {
          updated.selectedProgram = course.title;
        }
      }

      return updated;
    });
  };

  const handleFileUpload = (e) => {
    const file = e.target.files?.[0];
    if (file) {
      setFormData((prev) => ({ ...prev, uploadedFileName: file.name }));
    }
  };

  const handleNext = (e) => {
    e.preventDefault();
    if (step < 3) setStep(step + 1);
  };

  const handleBack = () => {
    if (step > 1) setStep(step - 1);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setSubmissionError("");

    // Map shift to backend enum: 'morning', 'second', 'evening', 'weekend'
    let preferredSchedule = "morning";
    if (formData.shiftPreference.toLowerCase().includes("afternoon")) {
      preferredSchedule = "second";
    } else if (formData.shiftPreference.toLowerCase().includes("evening")) {
      preferredSchedule = "evening";
    }

    try {
      const result = await submitRegistration({
        fullName: formData.fullName,
        fatherName: formData.fatherName,
        cnic: formData.cnic,
        phone: formData.phone,
        email: formData.email,
        address: formData.address,
        city: formData.city,
        courseId: formData.selectedCourseId,
        preferredSchedule,
        lastQualification: formData.lastQualification,
        boardUniversity: formData.boardUniversity,
        passingYear: formData.passingYear,
        totalMarks: formData.totalMarks,
        obtainedMarks: formData.obtainedMarks,
        selectedProgram: formData.selectedProgram,
        notes: formData.notes,
      });

      setGeneratedEnrollmentNo(result.enrollmentNumber);
      setSubmitted(true);
    } catch (err) {
      console.error("Registration error:", err);
      setSubmissionError(
        err.message || "Failed to submit application. Please check your network and try again."
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section className="login_register section-padding">
      <div className="container">
        <div className="row justify-content-center">
          <div className="col-lg-9 col-12 mx-auto">
            <div
              className="bg-white p-4 p-md-5 rounded-4 shadow-sm border"
              style={{
                borderColor: "#eef2f6",
                boxShadow: "0 10px 30px -5px rgba(26, 45, 98, 0.07)",
              }}
            >
              {submitted ? (
                /* SUBMISSION SUCCESS CONFIRMATION */
                <div className="text-center py-5">
                  <div
                    className="d-inline-flex align-items-center justify-content-center rounded-circle mb-3"
                    style={{
                      width: "80px",
                      height: "80px",
                      backgroundColor: "#d1e7dd",
                      color: "#198754",
                      fontSize: "36px",
                    }}
                  >
                    <i className="fa-solid fa-circle-check"></i>
                  </div>
                  <h2 className="fs-3 fw-bold text-dark mb-2">Application Submitted Successfully!</h2>
                  <p className="text-muted col-md-8 mx-auto mb-4">
                    Thank you, <strong className="text-dark">{formData.fullName || "Applicant"}</strong>. Your admission request has been recorded into the official Academy Management System.
                  </p>

                  <div
                    className="p-4 rounded-3 border col-md-8 mx-auto text-start mb-4"
                    style={{ backgroundColor: "#f8faff" }}
                  >
                    <div className="d-flex justify-content-between mb-2">
                      <span className="text-muted small">Assigned Enrollment ID:</span>
                      <span className="fw-bold text-primary fs-6">{generatedEnrollmentNo}</span>
                    </div>
                    <div className="d-flex justify-content-between mb-2">
                      <span className="text-muted small">Applicant Name:</span>
                      <span className="text-dark fw-medium">{formData.fullName}</span>
                    </div>
                    <div className="d-flex justify-content-between mb-2">
                      <span className="text-muted small">Program:</span>
                      <span className="text-dark fw-medium">{formData.selectedProgram}</span>
                    </div>
                    <div className="d-flex justify-content-between">
                      <span className="text-muted small">Shift:</span>
                      <span className="text-dark fw-medium">{formData.shiftPreference}</span>
                    </div>
                  </div>

                  <div className="d-flex flex-wrap justify-content-center gap-3">
                    <Link href="/" className="btn btn-outline-primary rounded-pill px-4">
                      Return to Home
                    </Link>
                    <Link
                      href={`/verify?id=${encodeURIComponent(generatedEnrollmentNo)}`}
                      className="btn_one rounded-pill px-4 text-decoration-none"
                    >
                      <i className="fa-solid fa-shield-halved me-1"></i> Verify & Track Credential
                    </Link>
                  </div>
                </div>
              ) : (
                <>
                  {/* HEADER */}
                  <div className="text-center mb-4">
                    <span
                      className="badge px-3 py-2 rounded-pill mb-2 fw-medium"
                      style={{ backgroundColor: "rgba(44, 122, 255, 0.1)", color: "#2c7aff" }}
                    >
                      Academy Admission Portal
                    </span>
                    <h2 className="fs-3 fw-bold text-dark mb-2">Student Admission Application</h2>
                    <p className="text-muted small">
                      Complete the three sections below to submit your official application.
                    </p>
                  </div>

                  {/* 3-STEP PILL PROGRESS BAR */}
                  <div className="d-flex align-items-center justify-content-between position-relative mb-5 px-md-4">
                    <div
                      className="position-absolute w-100"
                      style={{
                        height: "4px",
                        backgroundColor: "#eef2f6",
                        top: "22px",
                        left: 0,
                        zIndex: 1,
                      }}
                    >
                      <div
                        style={{
                          height: "100%",
                          width: step === 1 ? "20%" : step === 2 ? "60%" : "100%",
                          backgroundColor: "#2c7aff",
                          transition: "width 0.4s ease",
                        }}
                      ></div>
                    </div>

                    {/* Step 1 Node */}
                    <div className="position-relative text-center" style={{ zIndex: 2 }}>
                      <div
                        className="rounded-circle d-flex align-items-center justify-content-center mx-auto mb-1 fw-bold"
                        style={{
                          width: "44px",
                          height: "44px",
                          backgroundColor: step >= 1 ? "#2c7aff" : "#f8faff",
                          color: step >= 1 ? "#ffffff" : "#6c757d",
                          border: step >= 1 ? "none" : "2px solid #eef2f6",
                        }}
                      >
                        1
                      </div>
                      <span className="small fw-semibold text-dark d-none d-sm-block">Personal Details</span>
                    </div>

                    {/* Step 2 Node */}
                    <div className="position-relative text-center" style={{ zIndex: 2 }}>
                      <div
                        className="rounded-circle d-flex align-items-center justify-content-center mx-auto mb-1 fw-bold"
                        style={{
                          width: "44px",
                          height: "44px",
                          backgroundColor: step >= 2 ? "#2c7aff" : "#f8faff",
                          color: step >= 2 ? "#ffffff" : "#6c757d",
                          border: step >= 2 ? "none" : "2px solid #eef2f6",
                        }}
                      >
                        2
                      </div>
                      <span className="small fw-semibold text-dark d-none d-sm-block">Academic Record</span>
                    </div>

                    {/* Step 3 Node */}
                    <div className="position-relative text-center" style={{ zIndex: 2 }}>
                      <div
                        className="rounded-circle d-flex align-items-center justify-content-center mx-auto mb-1 fw-bold"
                        style={{
                          width: "44px",
                          height: "44px",
                          backgroundColor: step >= 3 ? "#2c7aff" : "#f8faff",
                          color: step >= 3 ? "#ffffff" : "#6c757d",
                          border: step >= 3 ? "none" : "2px solid #eef2f6",
                        }}
                      >
                        3
                      </div>
                      <span className="small fw-semibold text-dark d-none d-sm-block">Program & Submit</span>
                    </div>
                  </div>

                  {/* ERROR ALERT */}
                  {submissionError && (
                    <div className="alert alert-danger rounded-3 d-flex align-items-center gap-2 mb-4" role="alert">
                      <i className="fa-solid fa-circle-exclamation fs-5 flex-shrink-0"></i>
                      <span className="small">{submissionError}</span>
                    </div>
                  )}

                  {/* MULTI-STEP FORM */}
                  <form onSubmit={step === 3 ? handleSubmit : handleNext}>
                    {/* STEP 1: PERSONAL INFORMATION */}
                    {step === 1 && (
                      <div className="row g-3">
                        <div className="col-12 border-bottom pb-2 mb-3">
                          <h4 className="fs-6 fw-bold text-dark mb-0">Step 1: Student Identity & Contact</h4>
                        </div>

                        <div className="col-md-6">
                          <label className="form-label fw-semibold text-dark small">Full Legal Name *</label>
                          <input
                            type="text"
                            className="form-control"
                            name="fullName"
                            required
                            placeholder="e.g. Muhammad Ahmad"
                            value={formData.fullName}
                            onChange={handleChange}
                            style={{ height: "50px", borderRadius: "6px" }}
                          />
                        </div>

                        <div className="col-md-6">
                          <label className="form-label fw-semibold text-dark small">Father's Full Name *</label>
                          <input
                            type="text"
                            className="form-control"
                            name="fatherName"
                            required
                            placeholder="e.g. Tariq Mehmood"
                            value={formData.fatherName}
                            onChange={handleChange}
                            style={{ height: "50px", borderRadius: "6px" }}
                          />
                        </div>

                        <div className="col-md-6">
                          <label className="form-label fw-semibold text-dark small">CNIC or B-Form No. *</label>
                          <input
                            type="text"
                            className="form-control"
                            name="cnic"
                            required
                            placeholder="e.g. 11101-1234567-1"
                            value={formData.cnic}
                            onChange={handleChange}
                            style={{ height: "50px", borderRadius: "6px" }}
                          />
                        </div>

                        <div className="col-md-6">
                          <label className="form-label fw-semibold text-dark small">Contact Phone Number *</label>
                          <input
                            type="tel"
                            className="form-control"
                            name="phone"
                            required
                            placeholder="e.g. 0300 1234567"
                            value={formData.phone}
                            onChange={handleChange}
                            style={{ height: "50px", borderRadius: "6px" }}
                          />
                        </div>

                        <div className="col-md-6">
                          <label className="form-label fw-semibold text-dark small">Email Address *</label>
                          <input
                            type="email"
                            className="form-control"
                            name="email"
                            required
                            placeholder="e.g. applicant@example.com"
                            value={formData.email}
                            onChange={handleChange}
                            style={{ height: "50px", borderRadius: "6px" }}
                          />
                        </div>

                        <div className="col-md-6">
                          <label className="form-label fw-semibold text-dark small">City / District *</label>
                          <input
                            type="text"
                            className="form-control"
                            name="city"
                            required
                            placeholder="e.g. Bannu City"
                            value={formData.city}
                            onChange={handleChange}
                            style={{ height: "50px", borderRadius: "6px" }}
                          />
                        </div>

                        <div className="col-12">
                          <label className="form-label fw-semibold text-dark small">Permanent Residential Address</label>
                          <textarea
                            className="form-control"
                            name="address"
                            rows="2"
                            placeholder="Complete postal address for certificates"
                            value={formData.address}
                            onChange={handleChange}
                            style={{ borderRadius: "6px" }}
                          ></textarea>
                        </div>
                      </div>
                    )}

                    {/* STEP 2: ACADEMIC HISTORY */}
                    {step === 2 && (
                      <div className="row g-3">
                        <div className="col-12 border-bottom pb-2 mb-3">
                          <h4 className="fs-6 fw-bold text-dark mb-0">Step 2: Educational Background</h4>
                        </div>

                        <div className="col-md-6">
                          <label className="form-label fw-semibold text-dark small">Highest Qualification *</label>
                          <select
                            className="form-select"
                            name="lastQualification"
                            value={formData.lastQualification}
                            onChange={handleChange}
                            style={{ height: "50px", borderRadius: "6px" }}
                          >
                            <option value="Matriculation">Matriculation (SSC)</option>
                            <option value="Intermediate">Intermediate (FSc / FA / ICS)</option>
                            <option value="Bachelors">Bachelor's Degree (BA / BSc / BS)</option>
                            <option value="Other">Other Certificate / Diploma</option>
                          </select>
                        </div>

                        <div className="col-md-6">
                          <label className="form-label fw-semibold text-dark small">Board or University *</label>
                          <input
                            type="text"
                            className="form-control"
                            name="boardUniversity"
                            required
                            placeholder="e.g. BISE Bannu, BISE Peshawar"
                            value={formData.boardUniversity}
                            onChange={handleChange}
                            style={{ height: "50px", borderRadius: "6px" }}
                          />
                        </div>

                        <div className="col-md-4">
                          <label className="form-label fw-semibold text-dark small">Passing Year *</label>
                          <input
                            type="number"
                            className="form-control"
                            name="passingYear"
                            required
                            placeholder="e.g. 2025"
                            value={formData.passingYear}
                            onChange={handleChange}
                            style={{ height: "50px", borderRadius: "6px" }}
                          />
                        </div>

                        <div className="col-md-4">
                          <label className="form-label fw-semibold text-dark small">Total Marks *</label>
                          <input
                            type="number"
                            className="form-control"
                            name="totalMarks"
                            required
                            placeholder="e.g. 1100"
                            value={formData.totalMarks}
                            onChange={handleChange}
                            style={{ height: "50px", borderRadius: "6px" }}
                          />
                        </div>

                        <div className="col-md-4">
                          <label className="form-label fw-semibold text-dark small">Obtained Marks *</label>
                          <input
                            type="number"
                            className="form-control"
                            name="obtainedMarks"
                            required
                            placeholder="e.g. 850"
                            value={formData.obtainedMarks}
                            onChange={handleChange}
                            style={{ height: "50px", borderRadius: "6px" }}
                          />
                        </div>
                      </div>
                    )}

                    {/* STEP 3: PROGRAM SELECTION & CONFIRMATION */}
                    {step === 3 && (
                      <div className="row g-3">
                        <div className="col-12 border-bottom pb-2 mb-3">
                          <h4 className="fs-6 fw-bold text-dark mb-0">Step 3: Program Selection & Confirmation</h4>
                        </div>

                        <div className="col-md-7">
                          <label className="form-label fw-semibold text-dark small">Select Academy Program *</label>
                          <select
                            className="form-select"
                            name="selectedCourseId"
                            value={formData.selectedCourseId}
                            onChange={handleChange}
                            style={{ height: "50px", borderRadius: "6px" }}
                          >
                            {courses.map((c) => (
                              <option key={c.id} value={c.id}>
                                {c.title} {c.duration ? `(${c.duration})` : ""}
                              </option>
                            ))}
                          </select>
                        </div>

                        <div className="col-md-5">
                          <label className="form-label fw-semibold text-dark small">Preferred Timing / Shift *</label>
                          <select
                            className="form-select"
                            name="shiftPreference"
                            value={formData.shiftPreference}
                            onChange={handleChange}
                            style={{ height: "50px", borderRadius: "6px" }}
                          >
                            <option value="Morning (9:00 AM - 1:00 PM)">Morning (9:00 AM - 1:00 PM)</option>
                            <option value="Afternoon (2:00 PM - 5:00 PM)">Afternoon (2:00 PM - 5:00 PM)</option>
                            <option value="Evening (5:00 PM - 8:00 PM)">Evening (5:00 PM - 8:00 PM)</option>
                          </select>
                        </div>

                        <div className="col-12 mt-2">
                          <label className="form-label fw-semibold text-dark small">Additional Inquiries or Requirements</label>
                          <textarea
                            className="form-control"
                            name="notes"
                            rows="2"
                            placeholder="Any specific questions, hostel requirements, or timings..."
                            value={formData.notes}
                            onChange={handleChange}
                            style={{ borderRadius: "6px" }}
                          ></textarea>
                        </div>

                        <div className="col-12 mt-3">
                          <div className="form-check">
                            <input
                              className="form-check-input"
                              type="checkbox"
                              name="agreeTerms"
                              id="agreeTerms"
                              required
                              checked={formData.agreeTerms}
                              onChange={handleChange}
                            />
                            <label className="form-check-label text-muted small" htmlFor="agreeTerms">
                              I certify that all supplied details are accurate and acknowledge the academic admission terms of the Academy.
                            </label>
                          </div>
                        </div>
                      </div>
                    )}

                    {/* WIZARD NAVIGATION BUTTONS */}
                    <div className="d-flex justify-content-between align-items-center pt-4 mt-4 border-top">
                      {step > 1 ? (
                        <button
                          type="button"
                          className="btn btn-outline-secondary rounded-pill px-4"
                          onClick={handleBack}
                          disabled={submitting}
                        >
                          <i className="fa-solid fa-arrow-left me-1"></i> Back
                        </button>
                      ) : (
                        <div></div>
                      )}

                      {step < 3 ? (
                        <button type="submit" className="btn_one rounded-pill px-5 border-0">
                          Next Step <i className="fa-solid fa-arrow-right ms-1"></i>
                        </button>
                      ) : (
                        <button
                          type="submit"
                          disabled={submitting}
                          className="btn_one rounded-pill px-5 border-0"
                          style={{ opacity: submitting ? 0.7 : 1 }}
                        >
                          {submitting ? (
                            <>
                              <span className="spinner-border spinner-border-sm me-2" role="status"></span>
                              Submitting to Academy...
                            </>
                          ) : (
                            <>
                              Complete Registration <i className="fa-solid fa-check ms-1"></i>
                            </>
                          )}
                        </button>
                      )}
                    </div>
                  </form>
                </>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default function RegistrationPage() {
  return (
    <>
      <Header />
      <main>
        <PageBanner
          title="Online Registration"
          breadcrumb={[{ label: "Registration" }]}
        />
        <Suspense fallback={<div className="text-center py-5">Loading registration system...</div>}>
          <RegistrationForm />
        </Suspense>
      </main>
      <Footer />
    </>
  );
}
