"use client";

import { useState } from "react";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import PageBanner from "@/components/layout/PageBanner";
import SectionTitle from "@/components/ui/SectionTitle";

const GALLERY_ITEMS = [
  {
    id: 1,
    title: "Computer Lab Classroom",
    category: "labs",
    tag: "Computing Lab",
    image: "/assets/images/campus/classroom-learning.webp",
    caption: "An instructor leading a packed computer lab session with Al Qasim students.",
  },
  {
    id: 2,
    title: "Classroom Instruction",
    category: "labs",
    tag: "Classroom",
    image: "/assets/images/campus/classroom-session.jpg",
    caption: "Students following a live lesson in the institute classroom.",
  },
  {
    id: 3,
    title: "English Language Class",
    category: "labs",
    tag: "Language Class",
    image: "/assets/images/campus/english-class.webp",
    caption: "An Al Qasim instructor teaching English greetings and conversation.",
  },
  {
    id: 4,
    title: "CEO Office",
    category: "campus",
    tag: "Campus",
    image: "/assets/images/leadership/ceo-office.jpg",
    caption: "Al Qasim Institute's CEO at his office desk.",
  },
  {
    id: 5,
    title: "Communication Skills Workshop",
    category: "events",
    tag: "Events",
    image: "/assets/images/leadership/ceo-workshop-speaking.jpg",
    caption: "Our CEO speaking at a communication skills development workshop.",
  },
  {
    id: 6,
    title: "Workshop Award Presentation",
    category: "events",
    tag: "Community Engagement",
    image: "/assets/images/leadership/ceo-workshop-award.jpg",
    caption: "Our CEO at an award presentation during the communication skills workshop.",
  },
];

const CATEGORIES = [
  { key: "all", label: "All Photos" },
  { key: "campus", label: "Campus" },
  { key: "labs", label: "Labs & Classrooms" },
  { key: "events", label: "Events & Seminars" },
];

export default function GalleryPage() {
  const [activeCategory, setActiveCategory] = useState("all");
  const [selectedImage, setSelectedImage] = useState(null);

  const filteredItems =
    activeCategory === "all"
      ? GALLERY_ITEMS
      : GALLERY_ITEMS.filter((item) => item.category === activeCategory);

  return (
    <>
      <Header />
      <main>
        <PageBanner
          title="Campus Life & Gallery"
          breadcrumb={[{ label: "Gallery" }]}
        />

        <section className="section-padding bg-white">
          <div className="container">
            <SectionTitle
              subtitle="Campus Moments"
              title="A Visual Tour of"
              highlight="Al Qasim Institute"
              description="Real photos from our classrooms, computer lab, leadership, and community workshops."
            />

            <div className="d-flex flex-wrap justify-content-center gap-2 mb-5">
              {CATEGORIES.map((cat) => {
                const isActive = activeCategory === cat.key;
                return (
                  <button
                    key={cat.key}
                    type="button"
                    onClick={() => setActiveCategory(cat.key)}
                    className="border-0 px-4 py-2 rounded-pill fw-semibold transition-all"
                    style={{
                      backgroundColor: isActive ? "#ebecff" : "#f8faff",
                      color: isActive ? "#2c7aff" : "#1a2d62",
                      border: isActive ? "1px solid #2c7aff" : "1px solid #eef2f6",
                      fontSize: "14px",
                      cursor: "pointer",
                      transition: "all 0.2s ease",
                    }}
                  >
                    {cat.label}
                  </button>
                );
              })}
            </div>

            <div className="row g-4">
              {filteredItems.map((item) => (
                <div key={item.id} className="col-lg-4 col-md-6 col-12">
                  <div
                    className="rounded-4 overflow-hidden border bg-white position-relative h-100 d-flex flex-column"
                    style={{
                      borderColor: "#eef2f6",
                      boxShadow: "0 10px 30px -5px rgba(26, 45, 98, 0.07)",
                      cursor: "pointer",
                    }}
                    onClick={() => setSelectedImage(item)}
                  >
                    <div
                      className="overflow-hidden position-relative"
                      style={{ height: "240px", backgroundColor: "#f8faff" }}
                    >
                      <img
                        src={item.image}
                        alt={item.title}
                        className="w-100 h-100"
                        style={{
                          objectFit: "cover",
                          transition: "transform 0.5s ease",
                        }}
                        onMouseEnter={(e) => (e.currentTarget.style.transform = "scale(1.08)")}
                        onMouseLeave={(e) => (e.currentTarget.style.transform = "scale(1)")}
                      />
                      <span
                        className="badge position-absolute top-0 end-0 mt-3 me-3 rounded-pill px-3 py-2 fw-medium shadow-sm"
                        style={{ backgroundColor: "rgba(26, 45, 98, 0.85)", color: "#ffffff" }}
                      >
                        {item.tag}
                      </span>
                      <div
                        className="position-absolute bottom-0 start-0 end-0 p-3 d-flex align-items-center justify-content-center text-white"
                        style={{
                          background: "linear-gradient(to top, rgba(0,0,0,0.6) 0%, transparent 100%)",
                        }}
                      >
                        <span className="small">
                          <i className="fa-solid fa-expand me-1"></i> Click to Enlarge
                        </span>
                      </div>
                    </div>

                    <div className="p-3 d-flex flex-column flex-grow-1 justify-content-between">
                      <h3 className="fs-6 fw-bold text-dark mb-1">{item.title}</h3>
                      <p className="text-muted small mb-0">{item.caption}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {selectedImage && (
          <div
            className="position-fixed top-0 start-0 w-100 h-100 d-flex align-items-center justify-content-center p-3"
            style={{
              backgroundColor: "rgba(0, 0, 0, 0.85)",
              zIndex: 9999,
            }}
            onClick={() => setSelectedImage(null)}
          >
            <div
              className="bg-white rounded-4 overflow-hidden shadow-lg position-relative"
              style={{ maxWidth: "800px", width: "100%" }}
              onClick={(e) => e.stopPropagation()}
            >
              <button
                type="button"
                className="btn-close position-absolute top-0 end-0 mt-3 me-3 z-3 bg-white p-2 rounded-circle shadow"
                aria-label="Close"
                onClick={() => setSelectedImage(null)}
              ></button>

              <div style={{ maxHeight: "500px", overflow: "hidden", backgroundColor: "#111" }}>
                <img
                  src={selectedImage.image}
                  alt={selectedImage.title}
                  className="w-100"
                  style={{ maxHeight: "500px", objectFit: "contain" }}
                />
              </div>

              <div className="p-4 bg-white">
                <span className="badge bg-primary rounded-pill px-3 py-1 mb-2">
                  {selectedImage.tag}
                </span>
                <h3 className="fs-5 fw-bold text-dark mb-1">{selectedImage.title}</h3>
                <p className="text-muted small mb-0">{selectedImage.caption}</p>
              </div>
            </div>
          </div>
        )}
      </main>
      <Footer />
    </>
  );
}
