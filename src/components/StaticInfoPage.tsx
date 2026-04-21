import { Link } from "react-router-dom";
import { useEffect } from "react";
import Navbar from "@/components/landing/Navbar";
import Footer from "@/components/landing/Footer";
import React from "react";

type StaticInfoPageProps = {
  title: string;
  description: string;
  sections?: Array<{
    heading: string;
    body: (string | React.ReactNode)[];
  }>;
  customLayout?: React.ReactNode;
};

const StaticInfoPage = ({
  title,
  description,
  sections = [],
  customLayout,
}: StaticInfoPageProps) => {
  useEffect(() => {
    document.title = `${title} - AzuWhat`;
  }, [title]);

  return (
    <div className="min-h-screen bg-[#F6F7FB] text-[#1F2937]">
      <Navbar />

      <main className="py-16 md:py-20">
        <div className="mx-auto w-full max-w-4xl px-4 md:px-6">
          <Link to="/" className="text-sm font-medium text-[#169a4d] hover:underline">
            Back to Home
          </Link>

          <div className="mt-6 rounded-[24px] border border-[#E5E7EB] bg-white p-6 shadow-[0_20px_60px_rgba(0,0,0,0.06)] md:p-10">
            <h1 className="text-3xl font-bold tracking-tight text-[#111827] md:text-5xl">{title}</h1>
            <p className="mt-4 text-base leading-7 text-[#6B7280] md:text-lg">{description}</p>

            <div className="mt-10">
              {customLayout ? (
                customLayout
              ) : (
                <div className="space-y-8">
                  {sections.map((section) => (
                    <section key={section.heading}>
                      <h2 className="text-xl font-semibold text-[#111827] md:text-2xl">{section.heading}</h2>

                      <div className="mt-3 space-y-3 leading-7 text-[#374151]">
                        {section.body.map((paragraph, index) => (
                          <p key={index}>{paragraph}</p>
                        ))}
                      </div>
                    </section>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default StaticInfoPage;
