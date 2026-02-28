"use client";

const footerLinks = [
  {
    heading: "Protocol",
    links: ["How It Works", "Science", "Results", "FAQ"],
  },
  {
    heading: "Company",
    links: ["About", "Team", "Careers", "Press"],
  },
  {
    heading: "Legal",
    links: ["Privacy", "Terms", "HIPAA", "Contact"],
  },
];

export default function Footer() {
  return (
    <footer
      style={{
        background: "#0A0B0C",
        borderRadius: "32px 32px 0 0",
        padding: "80px max(5vw, 40px) 40px",
      }}
    >
      <div className="mx-auto" style={{ maxWidth: 1440 }}>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          {/* Brand column */}
          <div>
            <h3 className="text-white font-semibold text-xl mb-3 tracking-tight">
              Robin<span style={{ color: "#D34E36" }}>.</span>
            </h3>
            <p style={{ fontSize: 16, lineHeight: 1.5, color: "#888888" }}>
              A private health protocol for those who refuse to leave longevity to chance.
            </p>
          </div>

          {/* Link columns */}
          {footerLinks.map((col) => (
            <div key={col.heading}>
              <h4
                className="text-white font-medium mb-4"
                style={{ fontSize: 14, letterSpacing: "0.02em" }}
              >
                {col.heading}
              </h4>
              <ul className="space-y-3">
                {col.links.map((link) => (
                  <li key={link}>
                    <a
                      href="#"
                      className="transition-colors duration-200 hover:text-white"
                      style={{ fontSize: 16, color: "#888888" }}
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom bar */}
        <div
          className="pt-8 flex flex-col md:flex-row items-center justify-between gap-4"
          style={{ borderTop: "1px solid rgba(255,255,255,0.1)" }}
        >
          <p style={{ fontSize: 14, color: "#666666" }}>
            &copy; {new Date().getFullYear()} Robin Delta. All rights reserved.
          </p>
          <p style={{ fontSize: 14, color: "#666666" }}>
            Built for the biology-first generation.
          </p>
        </div>
      </div>
    </footer>
  );
}
