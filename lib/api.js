/**
 * Academy Management System API Client
 * Connects the public website to the Laravel management API.
 */

export const API_BASE_URL =
  process.env.NEXT_PUBLIC_API_URL || "https://api.alqasiminstitute.com.pk/api";

function normalizeCourse(course) {
  if (!course || typeof course !== "object") return course;
  return {
    ...course,
    title: course.name || course.title,
    name: course.name || course.title,
    slug: course.slug || "",
    image_url: course.image_url || null,
  };
}

function validationMessage(errData, fallback) {
  const fieldErrors = Object.values(errData?.errors || {}).flat().filter(Boolean);
  if (fieldErrors.length) return fieldErrors.join(" ");
  return errData?.message || fallback;
}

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
    const error = new Error(
      res.status === 422
        ? validationMessage(errData, `Request failed with status ${res.status}`)
        : errData.message || `Request failed with status ${res.status}`
    );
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

    const rawCourses = Array.isArray(data)
      ? data
      : Array.isArray(data.courses)
        ? data.courses
        : Array.isArray(data.data)
          ? data.data
          : [];
    return rawCourses.map(normalizeCourse);
  } catch (err) {
    console.warn("Failed to fetch courses from API:", err.message);
    return null; // Return null so callers can fall back gracefully
  }
}

/**
 * Fetch single course by ID or slug
 */
export async function getCourseById(slugOrId) {
  try {
    const data = await fetchFromApi(`courses/${encodeURIComponent(slugOrId)}`);
    return normalizeCourse(data.course || data.data || data);
  } catch (err) {
    console.warn(`Failed to fetch course ${slugOrId} from API:`, err.message);
    return null;
  }
}

/**
 * Public Verification API
 * Matches CertificateController::verify.
 */
export async function verifyCredential(identifier) {
  const cleanId = (identifier || "").trim();
  if (!cleanId) {
    throw new Error("Please enter an Enrollment Number or Certificate ID.");
  }

  try {
    const res = await fetchFromApi(`certificates/verify/${encodeURIComponent(cleanId)}`);
    const cert = res.certificate || {};
    return {
      success: true,
      verified: Boolean(res.valid),
      type: "certificate",
      certificateNumber: cert.certificate_number || cleanId,
      enrollmentNumber: cert.enrollment_reference || cleanId,
      studentName: cert.student_name || "Certified Student",
      fatherName: cert.father_name || "—",
      courseTitle: cert.course_title || "Completed Program",
      batchName: cert.course_duration || "Official Program",
      admissionDate: cert.issued_date || "Issued",
      status: res.status || "verified",
      isEnrolled: true,
      verificationStatus: res.message || "Authentic Certificate Credential",
      campus: "Main Campus, Hinjal Gate, Bannu City",
    };
  } catch (err) {
    throw new Error(`No verified record found for ID: "${cleanId}". Please check the ID and try again.`);
  }
}

/**
 * Submit online student applicant registration
 * Inserts directly into Academy Management System
 */
export async function submitRegistration(payload) {
  const apiPayload = {
    course_id: Number(payload.courseId),
    full_name: (payload.fullName || "").trim(),
    father_name: (payload.fatherName || "").trim() || null,
    phone: (payload.phone || "").trim(),
    email: (payload.email || "").trim() || null,
    city: (payload.city || "Bannu").trim(),
    address: (payload.address || "").trim() || null,
    preferred_schedule: payload.preferredSchedule || null,
    start_date: payload.preferredStartDate || null,
  };

  const response = await fetchFromApi("enrollments", {
    method: "POST",
    body: JSON.stringify(apiPayload),
  });

  return {
    success: true,
    enrollmentNumber: response.reference,
    reference: response.reference,
    message: response.message || "Application received. The academy will review it before confirming admission.",
  };
}
