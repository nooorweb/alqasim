/**
 * Academy Management System API Client
 * Connects the public website to the Laravel management API.
 */

export const API_BASE_URL =
  process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000/api";

/**
 * Fetch JSON from the shared Laravel API.
 */
async function fetchFromApi(endpoint, options = {}) {
  const headers = {
    Accept: "application/json",
    "Content-Type": "application/json",
    ...(options.headers || {}),
  };

  const primaryUrl = `${API_BASE_URL.replace(/\/+$/, "")}/${endpoint.replace(/^\/+/, "")}`;
  const res = await fetch(primaryUrl, {
    ...options,
    headers,
    cache: "no-store",
  });

  if (!res.ok) {
    const errData = await res.json().catch(() => ({}));
    const error = new Error(errData.message || `Request failed with status ${res.status}`);
    error.status = res.status;
    error.data = errData;
    throw error;
  }

  return res.json();
}

/**
 * Fetch all active courses from Academy Management System
 */
export async function getCourses(params = {}) {
  try {
    const query = new URLSearchParams(params).toString();
    const endpoint = query ? `courses?${query}` : "courses";
    const data = await fetchFromApi(endpoint);

    // Support both Laravel standard ({ data: [...], ... }) and Express ({ courses: [...], ... })
    if (Array.isArray(data)) {
      return data;
    }
    if (Array.isArray(data.courses)) {
      return data.courses;
    }
    if (Array.isArray(data.data)) {
      return data.data;
    }
    return [];
  } catch (err) {
    console.warn("Failed to fetch courses from API:", err.message);
    return null; // Return null so callers can fall back gracefully
  }
}

/**
 * Fetch single course by ID or slug
 */
export async function getCourseById(id) {
  try {
    const data = await fetchFromApi(`courses/${id}`);
    return data.course || data.data || data;
  } catch (err) {
    console.warn(`Failed to fetch course ${id} from API:`, err.message);
    return null;
  }
}

/**
 * Public Verification API
 * Supports verification by Enrollment Number (ENR-*) or Certificate Serial (CERT-*)
 */
export async function verifyCredential(identifier) {
  const cleanId = (identifier || "").trim();
  if (!cleanId) {
    throw new Error("Please enter an Enrollment Number or Certificate ID.");
  }

  // First try /verify/{identifier} (public student verification)
  try {
    const res = await fetchFromApi(`verify/${encodeURIComponent(cleanId)}`);
    const student = res.student || res.data || res;

    return {
      success: true,
      verified: true,
      type: "enrollment",
      enrollmentNumber: student.enrollment_number || cleanId,
      certificateNumber: student.certificate_number || null,
      studentName: student.full_name || student.student_name || "Enrolled Student",
      fatherName: student.father_name || "—",
      courseTitle: student.course_title || student.course?.title || "Professional Program",
      batchName: student.batch_name || "Main Campus Batch",
      admissionDate: student.admission_date || student.created_at || "Verified",
      status: student.status || "enrolled",
      isEnrolled: ["enrolled", "completed", "certificate_issued"].includes(
        (student.status || "").toLowerCase()
      ),
      verificationStatus: "Official Verified Record",
      campus: "Main Campus, Bannu City",
    };
  } catch (err) {
    // If not found in student verify, attempt certificate verify endpoint
    try {
      const certRes = await fetchFromApi(`certificates/register/${encodeURIComponent(cleanId)}`);
      const cert = certRes.certificate || certRes.data || certRes;

      return {
        success: true,
        verified: true,
        type: "certificate",
        enrollmentNumber: cert.enrollment_number || cleanId,
        certificateNumber: cert.certificate_number || cleanId,
        studentName: cert.full_name || cert.student_name || "Certified Student",
        fatherName: cert.father_name || "—",
        courseTitle: cert.course_title || cert.course?.title || "Graduated Program",
        batchName: cert.batch_name || "Certified Batch",
        admissionDate: cert.issued_date || cert.created_at || "Issued",
        status: cert.status || "verified",
        isEnrolled: true,
        verificationStatus: "Authentic Certificate Credential",
        campus: "Main Campus, Bannu City",
      };
    } catch (certErr) {
      // Re-throw meaningful error
      throw new Error(`No verified record found for ID: "${cleanId}". Please check the ID and try again.`);
    }
  }
}

/**
 * Submit online student applicant registration
 * Inserts directly into Academy Management System
 */
export async function submitRegistration(payload) {
  // Map form fields to Academy Management API schema
  const apiPayload = {
    full_name: payload.fullName,
    father_name: payload.fatherName || "",
    cnic_no: payload.cnic || "",
    email: payload.email || `${(payload.fullName || "student").toLowerCase().replace(/[^a-z0-9]/g, "")}@applicant.local`,
    phone: payload.phone,
    address: payload.address || payload.city || "Bannu",
    course_id: payload.courseId || 1, // Default or selected course ID
    preferred_schedule: payload.preferredSchedule || "morning",
    preferred_start_date: payload.preferredStartDate || null,
    additional_requirements: [
      payload.lastQualification ? `Qualification: ${payload.lastQualification} (${payload.boardUniversity || "BISE"})` : null,
      payload.passingYear ? `Passing Year: ${payload.passingYear}` : null,
      payload.obtainedMarks ? `Marks: ${payload.obtainedMarks}/${payload.totalMarks || 1100}` : null,
      payload.selectedProgram ? `Applied Program: ${payload.selectedProgram}` : null,
      payload.notes ? `Notes: ${payload.notes}` : null,
    ]
      .filter(Boolean)
      .join(" | "),
  };

  const response = await fetchFromApi("students", {
    method: "POST",
    body: JSON.stringify(apiPayload),
  });

  return {
    success: true,
    enrollmentNumber:
      response.enrollment_number ||
      response.student?.enrollment_number ||
      response.data?.enrollment_number ||
      `ENR-${Date.now().toString().slice(-8)}`,
    student: response.student || response.data || apiPayload,
    message: response.message || "Registration submitted successfully!",
  };
}
