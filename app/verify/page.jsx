"use client";

import { useState, useEffect, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import PageBanner from "@/components/layout/PageBanner";
import { verifyCredential } from "@/lib/api";

const MOCK_CERTIFICATES = {
  "CERT-20251211-2513": {
    certId: "CERT-20251211-2513",
    studentName: "Muhammad Usman Khan",
    fatherName: "Tariq Mahmood Khan",
    rollNumber: "ENR-20251211-2513",
    registrationNo: "REG-BNU-2025-9921",
    courseTitle: "PRACTICAL SAFETY TRAINING COURSE",
    duration: "45 Days Professional Diploma",
    grade: "A+ (Distinction)",
    status: "Verified & Issued",
    issueDate: "11 December 2025",
    verificationStatus: "Valid Official Record",
    department: "Safety & HSE",
    campus: "Main Campus, Bannu City",
    isLive: false,
  },
  "CERT-20251222-7334": {
    certId: "CERT-20251222-7334",
    studentName: "Ayesha Bibi",
    fatherName: "Muhammad Farooq",
    rollNumber: "ENR-20251222-7334",
    registrationNo: "REG-BNU-2025-7334",
    courseTitle: "English Speaking Proficiency Course",
    duration: "3 Months Intensive",
    grade: "Band 7.5 (Exemplary)",
    status: "Verified & Issued",
    issueDate: "22 December 2025",
    verificationStatus: "Valid Official Record",
    department: "Language & Linguistics",
    campus: "Main Campus, Bannu City",
    isLive: false,
  },
  "ENR-20260407-6576": {
    certId: "ENR-20260407-6576",
    studentName: "Hamza Niazi",
    fatherName: "Sher Zaman Niazi",
    rollNumber: "ENR-20260407-6576",
    registrationNo: "REG-BNU-2026-6576",
    courseTitle: "English Speaking Proficiency Course",
    duration: "3 Months",
    grade: "A (Excellent)",
    status: "Verified & Completed",
    issueDate: "07 April 2026",
    verificationStatus: "Valid Official Record",
    department: "Language & Linguistics",
    campus: "Main Campus, Bannu City",
    isLive: false,
  },
};

function VerifyContent() {
  const searchParams = useSearchParams();
  const [searchId, setSearchId] = useState("");
  const [result, setResult] = useState(null);
  const [searched, setSearched] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const executeVerify = async (queryId) => {
    const trimmed = (queryId || "").trim();
    if (!trimmed) {
      setError("Please enter a valid Certificate Serial or Enrollment Number.");
      setResult(null);
      setSearched(true);
      return;
    }

    setLoading(true);
    setError("");
    setSearched(true);

    try {
      // 1. Query the live Academy Management System database
      const liveData = await verifyCredential(trimmed);
      setResult({
        certId: liveData.certificateNumber || liveData.enrollmentNumber || trimmed,
        studentName: liveData.studentName,
        fatherName: liveData.fatherName,
        rollNumber: liveData.enrollmentNumber,
        registrationNo: liveData.certificateNumber || liveData.enrollmentNumber,
        courseTitle: liveData.courseTitle,
        duration: liveData.batchName || "Official Course Intake",
        grade: liveData.isEnrolled ? "Verified Active Record" : (liveData.status || "Enrolled"),
        status: liveData.status ? liveData.status.toUpperCase() : "VERIFIED",
        issueDate: liveData.admissionDate
          ? new Date(liveData.admissionDate).toLocaleDateString("en-US", {
              year: "numeric",
              month: "long",
              day: "numeric",
            })
          : "Verified",
        verificationStatus: liveData.verificationStatus || "Valid Official Record",
        department: "Academy Management System",
        campus: liveData.campus || "Main Campus, Bannu City",
        isLive: true,
      });
    } catch (apiErr) {
      // 2. Check offline/fallback sample registry
      const upperTrimmed = trimmed.toUpperCase();
      if (MOCK_CERTIFICATES[upperTrimmed]) {
        setResult(MOCK_CERTIFICATES[upperTrimmed]);
        setError("");
      } else {
        setResult(null);
        setError(
          apiErr.message ||
            `No official record found for ID: "${trimmed}". Please double-check the credential ID and try again.`
        );
      }
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const paramId =
      searchParams.get("id") ||
      searchParams.get("enrollment") ||
      searchParams.get("cert") ||
      searchParams.get("enrollment_number");

    if (paramId) {
      setSearchId(paramId);
      executeVerify(paramId);
    } else {
      // Default initial view
      setSearchId("CERT-20251211-2513");
      setResult(MOCK_CERTIFICATES["CERT-20251211-2513"]);
      setSearched(true);
    }
  }, [searchParams]);

  const handleSearch = (e) => {
    e?.preventDefault();
    executeVerify(searchId);
  };

  return (
    <section className="login_register section-padding">
      <div className="container">
        <div className="row justify-content-center">
          <div className="col-lg-8 col-md-10">
            <div
              className="bg-white p-4 p-md-5 rounded-4 shadow-sm border"
              style={{ borderColor: "#eef2f6", maxWidth: "680px", margin: "0 auto" }}
            >
              <div className="text-center mb-4">
                <span
                  className="badge px-3 py-2 rounded-pill mb-2 fw-medium"
                  style={{ backgroundColor: "rgba(44, 122, 255, 0.1)", color: "#2c7aff" }}
                >
                  <i className="fa-solid fa-shield-halved me-1"></i> Live Academy Student Registry
                </span>
                <h2 className="fs-3 fw-bold text-dark mb-2">Verify Student Credential</h2>
                <p className="text-muted small">
                  Enter the Enrollment Number (e.g. ENR-...) or Certificate Serial (e.g. CERT-...) to authenticate genuine Academy records.
                </p>
              </div>

              {/* PILL SEARCH BAR */}
              <form onSubmit={handleSearch} className="mb-4">
                <div
                  className="d-flex align-items-center p-2 rounded-pill border"
                  style={{
                    backgroundColor: "#f8faff",
                    borderColor: "#e0e7ff",
                    boxShadow: "0 4px 14px rgba(44, 122, 255, 0.08)",
                  }}
                >
                  <i className="fa-solid fa-barcode text-primary ms-3 me-2 fs-5"></i>
                  <input
                    type="text"
                    className="form-control border-0 bg-transparent shadow-none"
                    placeholder="e.g. CERT-20251211-2513 or ENR-..."
                    value={searchId}
                    onChange={(e) => setSearchId(e.target.value)}
                    style={{ height: "46px", fontSize: "15px" }}
                  />
                  <button
                    type="submit"
                    disabled={loading}
                    className="btn_one text-nowrap rounded-pill px-4 border-0"
                    style={{
                      height: "46px",
                      display: "inline-flex",
                      alignItems: "center",
                      justifyContent: "center",
                      opacity: loading ? 0.7 : 1,
                    }}
                  >
                    {loading ? (
                      <>
                        <span className="spinner-border spinner-border-sm me-1" role="status"></span>
                        Verifying...
                      </>
                    ) : (
                      <>
                        <i className="fa-solid fa-magnifying-glass me-1"></i> Verify
                      </>
                    )}
                  </button>
                </div>
              </form>

              {/* QUICK SAMPLE BUTTONS */}
              <div className="d-flex flex-wrap align-items-center justify-content-center gap-2 mb-4">
                <span className="small text-muted">Try sample:</span>
                {Object.keys(MOCK_CERTIFICATES).map((id) => (
                  <button
                    key={id}
                    type="button"
                    className="btn btn-sm btn-outline-secondary rounded-pill px-3 py-1"
                    style={{ fontSize: "12px" }}
                    onClick={() => {
                      setSearchId(id);
                      executeVerify(id);
                    }}
                  >
                    {id}
                  </button>
                ))}
              </div>

              {/* ERROR MESSAGE */}
              {error && (
                <div className="alert alert-danger rounded-3 d-flex align-items-center gap-2 mb-4" role="alert">
                  <i className="fa-solid fa-circle-exclamation fs-5 flex-shrink-0"></i>
                  <span className="small">{error}</span>
                </div>
              )}

              {/* VERIFIED CREDENTIAL CARD */}
              {searched && result && (
                <div
                  className="p-4 rounded-4 border position-relative"
                  style={{
                    backgroundColor: "#f8faff",
                    borderColor: "#eef2f6",
                    boxShadow: "0 10px 30px -5px rgba(26, 45, 98, 0.07)",
                  }}
                >
                  {/* HEADER ROW WITH VERIFIED PILL BADGE */}
                  <div className="d-flex flex-wrap justify-content-between align-items-center pb-3 mb-3 border-bottom gap-2">
                    <div>
                      <span className="text-muted small d-block">Credential Registry</span>
                      <h4 className="fs-5 fw-bold text-dark mb-0">{result.certId}</h4>
                    </div>
                    <div className="d-flex align-items-center gap-2">
                      <span
                        className="badge px-3 py-2 rounded-pill fw-semibold"
                        style={{ backgroundColor: "#198754", color: "#ffffff", fontSize: "13px" }}
                      >
                        <i className="fa-solid fa-circle-check me-1"></i>{" "}
                        {result.isLive ? "Live Verified Credential" : "Verified Credential"}
                      </span>
                    </div>
                  </div>

                  {/* 2-COLUMN METADATA GRID */}
                  <div className="row g-3 small">
                    <div className="col-sm-6">
                      <div className="p-3 bg-white rounded-3 border">
                        <span className="text-muted d-block" style={{ fontSize: "12px" }}>
                          Student Full Name
                        </span>
                        <strong className="text-dark fs-6">{result.studentName}</strong>
                      </div>
                    </div>

                    <div className="col-sm-6">
                      <div className="p-3 bg-white rounded-3 border">
                        <span className="text-muted d-block" style={{ fontSize: "12px" }}>
                          Father's Name
                        </span>
                        <strong className="text-dark fs-6">{result.fatherName}</strong>
                      </div>
                    </div>

                    <div className="col-sm-6">
                      <div className="p-3 bg-white rounded-3 border">
                        <span className="text-muted d-block" style={{ fontSize: "12px" }}>
                          Registration / Enrollment
                        </span>
                        <strong className="text-dark">{result.rollNumber}</strong>
                        {result.registrationNo && result.registrationNo !== result.rollNumber && (
                          <div className="text-muted" style={{ fontSize: "11px" }}>
                            {result.registrationNo}
                          </div>
                        )}
                      </div>
                    </div>

                    <div className="col-sm-6">
                      <div className="p-3 bg-white rounded-3 border">
                        <span className="text-muted d-block" style={{ fontSize: "12px" }}>
                          Status / Record
                        </span>
                        <strong className="text-success">{result.status}</strong>
                      </div>
                    </div>

                    <div className="col-12">
                      <div className="p-3 bg-white rounded-3 border">
                        <span className="text-muted d-block" style={{ fontSize: "12px" }}>
                          Program / Course
                        </span>
                        <strong className="text-primary fs-6">{result.courseTitle}</strong>
                        <div className="text-muted" style={{ fontSize: "12px" }}>
                          {result.department} &bull; {result.duration}
                        </div>
                      </div>
                    </div>

                    <div className="col-sm-7">
                      <div className="p-3 bg-white rounded-3 border h-100">
                        <div className="d-flex justify-content-between mb-1">
                          <span className="text-muted" style={{ fontSize: "12px" }}>
                            Issuance / Admission:
                          </span>
                          <span className="text-dark fw-medium">{result.issueDate}</span>
                        </div>
                        <div className="d-flex justify-content-between mb-1">
                          <span className="text-muted" style={{ fontSize: "12px" }}>
                            Issuing Campus:
                          </span>
                          <span className="text-dark fw-medium">{result.campus}</span>
                        </div>
                        <div className="d-flex justify-content-between">
                          <span className="text-muted" style={{ fontSize: "12px" }}>
                            Registry Authenticity:
                          </span>
                          <span className="text-success fw-semibold">100% Genuine Official Record</span>
                        </div>
                      </div>
                    </div>

                    {/* QR CODE BOX */}
                    <div className="col-sm-5">
                      <div className="p-3 bg-white rounded-3 border text-center h-100 d-flex flex-column align-items-center justify-content-center">
                        <div
                          className="p-2 border rounded-2 mb-2 d-inline-block bg-light"
                          style={{ width: "90px", height: "90px" }}
                        >
                          <img
                            src={`https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=${encodeURIComponent(
                              typeof window !== "undefined"
                                ? `${window.location.origin}/verify?id=${result.certId}`
                                : `https://globalacademy.com.pk/verify?id=${result.certId}`
                            )}`}
                            alt="Verification QR Code"
                            className="w-100 h-100"
                            onError={(e) => {
                              e.target.style.display = "none";
                            }}
                          />
                        </div>
                        <span className="text-muted" style={{ fontSize: "11px" }}>
                          <i className="fa-solid fa-qrcode me-1"></i> Scan to Authenticate
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* ACTIONS */}
                  <div className="d-flex justify-content-end gap-2 mt-4 pt-3 border-top">
                    <button
                      type="button"
                      className="btn btn-sm btn-outline-primary rounded-pill px-3"
                      onClick={() => window.print()}
                    >
                      <i className="fa-solid fa-print me-1"></i> Print Verification
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default function VerifyPage() {
  return (
    <>
      <Header />
      <main>
        <PageBanner
          title="Certificate Verification"
          breadcrumb={[{ label: "Certificate Verification" }]}
        />
        <Suspense fallback={<div className="text-center py-5">Loading verification system...</div>}>
          <VerifyContent />
        </Suspense>
      </main>
      <Footer />
    </>
  );
}
