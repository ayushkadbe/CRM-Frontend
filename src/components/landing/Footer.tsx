import { Link } from "react-router-dom";

const sectionWrap = "mx-auto w-full max-w-[1180px] px-4 md:px-6";


const Footer = () => (
  <footer className="border-t border-[#E5E7EB] bg-white py-16">
    <div className={sectionWrap}>
      <div className="grid gap-8 md:grid-cols-2">
        {/* <div>
          <h3 className="mb-3 text-sm font-semibold text-[#111827]">Product</h3>
          <ul className="space-y-2 text-sm text-[#6B7280]">
            {["Bulk Message", "Bulk Add Contact", "Templates", "Safety Controls", "Run History", "Dashboard"].map((link) => (
              <li key={link}>{link}</li>
            ))}
          </ul>
        </div>
        <div>
          <h3 className="mb-3 text-sm font-semibold text-[#111827]">Solutions</h3>
          <ul className="space-y-2 text-sm text-[#6B7280]">
            {["Founders", "Marketers", "Agencies", "Sales Teams", "Recruiters", "Support Ops"].map((link) => (
              <li key={link}>{link}</li>
            ))}
          </ul>
        </div>
        <div>
          <h3 className="mb-3 text-sm font-semibold text-[#111827]">Resources</h3>
          <ul className="space-y-2 text-sm text-[#6B7280]">
            {["Workflow Demos", "Help Center", "Quick Start", "Run History", "Best Practices", "Setup Guides"].map((link) => (
              <li key={link}>{link}</li>
            ))}
          </ul>
        </div> */}
        <div>
          <h3 className="mb-3 text-sm font-semibold text-[#111827]">Company</h3>
          <ul className="space-y-2 text-sm text-[#6B7280]">
            <li>
              <Link to="/about-us" className="hover:text-[#169a4d]">
                About Us
              </Link>
            </li>
            <li>
              <a href="https://support.azumary.com" target="_blank" rel="noreferrer" className="hover:text-[#169a4d]">
                Support
              </a>
            </li>
            <li>
              <a href="https://azuwhat.azumary.com/feedback" target="_blank" rel="noreferrer" className="hover:text-[#169a4d]">
                Feedback
              </a>
            </li>
            <li>
              <a href="https://www.azumary.com/contact-us" target="_blank" rel="noreferrer" className="hover:text-[#169a4d]">
                Contact Us
              </a>
            </li>
          </ul>
        </div>
        <div>
          <h3 className="mb-3 text-sm font-semibold text-[#111827]">
            Legal
          </h3>
          <div className="space-y-4">
            <div>
              <h4 className="mb-2 text-xs font-semibold text-[#111827]">Chrome Extension Policies</h4>
              <ul className="space-y-2 text-sm text-[#6B7280]">
                <li>
                  <Link to="/policies" className="hover:text-[#169a4d]">
                    Chrome Extension Policies
                  </Link>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="mb-2 text-xs font-semibold text-[#111827]">AzuWhat Website Policies</h4>
              <ul className="space-y-2 text-sm text-[#6B7280]">
                <li>
                  <Link to="/privacy-policy" className="hover:text-[#169a4d]">
                    Privacy Policy
                  </Link>
                </li>
                <li>
                  <Link to="/privacy-policy-commitment" className="hover:text-[#169a4d]">
                    Privacy Policy Commitment
                  </Link>
                </li>
                <li>
                  <Link to="/terms-and-conditions" className="hover:text-[#169a4d]">
                    Terms & Conditions
                  </Link>
                </li>
                <li>
                  <Link to="/cookie-policy" className="hover:text-[#169a4d]">
                    Cookie Policy
                  </Link>
                </li>
                <li>
                  <Link to="/disclaimer" className="hover:text-[#169a4d]">
                    Disclaimer
                  </Link>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-10 flex flex-col items-start justify-between gap-4 border-t border-[#E5E7EB] pt-6 text-sm text-[#6B7280] md:flex-row md:items-center">
        <p>
          &copy; 2026 AzuWhat by{" "}
          <a href="https://www.azumary.com" target="_blank" rel="noreferrer" className="hover:text-[#169a4d]">
            Azumary
          </a>
          . All rights reserved.
        </p>
      </div>
    </div>
  </footer>
);

export default Footer;

