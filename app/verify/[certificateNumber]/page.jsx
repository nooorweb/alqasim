import { redirect } from "next/navigation";

export default async function VerifyCertificateNumberPage({ params }) {
  const { certificateNumber } = await params;
  redirect(`/verify?id=${encodeURIComponent(certificateNumber || "")}`);
}
