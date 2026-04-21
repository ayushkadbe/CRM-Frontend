import StaticInfoPage from "@/components/StaticInfoPage";
import { useEffect } from "react";

const ContactUs = () => {

  useEffect(() => {
    const script = document.createElement("script");
    script.src = "https://tally.so/widgets/embed.js";
    script.async = true;
    document.body.appendChild(script);

    return () => {
      document.body.removeChild(script);
    };
  }, []);

  return (
    <StaticInfoPage
      title="Contact Us"
      description="Reach out to the Azumary team for product questions, partnerships, or decision support inquiries."
      sections={[]}
      customLayout={
        <div className="grid md:grid-cols-2 gap-10 mt-12">

          {/* LEFT — FORM */}
          <div className="bg-white p-8 rounded-xl shadow-md border">
            <h2 className="text-2xl font-semibold mb-6">
              Start Us a Message
            </h2>

            <iframe
              data-tally-src="https://tally.so/embed/QKVR5l?alignLeft=1&hideTitle=1&transparentBackground=1&dynamicHeight=1&formEventsForwarding=1"
              loading="lazy"
              width="100%"
              height="500"
              frameBorder="0"
              title="Contact Form"
              className="border-none"
            />
          </div>

          {/* RIGHT — CONTACT DETAILS */}
          <div className="bg-white p-8 rounded-xl shadow-md border">
            <h2 className="text-2xl font-semibold mb-6">
              Get in Touch
            </h2>

            <div className="space-y-6 text-gray-700">

              <div>
                <p className="font-medium">Email</p>
                <p>contact@azumary.com</p>
              </div>

              <div>
                <p className="font-medium">Phone</p>
                <p>+91 7666105870</p>
              </div>

              <div>
                <p className="font-medium">Office</p>
                <p>
                  Floor 2, Plot No 48, Doye Layout,<br />
                  Geeta Nagar, Zingabai Takli,<br />
                  Nagpur - 440030
                </p>
              </div>

            </div>
          </div>

        </div>
      }
    />
  );
};

export default ContactUs;
