import ArrowIcon from "./ArrowIcon";
import { site } from "../lib/site";

export default function Footer() {
  return (
    <footer id="contact">
      <div className="gutter">
        <div className="footer-intro">
          <h2>New worlds to explore.<br />Real possibilities to build.</h2>
          <div className="footer-project"><span>Have an idea?</span><a className="pill contact-link" href={`mailto:${site.email}`}>Start a project <ArrowIcon /></a></div>
        </div>
        <div className="footer-status"><span>Independent thinking. Connected experiences.</span><span>XR / AI / DIGITAL</span></div>
        <div className="footer-links">
          <div>
            <b>Studio</b>
            <a href="#lab">Lab studies</a>
            <a href="#studio">About LDXR</a>
          </div>
          <div>
            <b>Development</b>
            <a href="#services">Our services</a>
            <a href="#process">Our process</a>
            <a href="#industries">Industries</a>
          </div>
          <div>
            <b>Get in touch</b>
            <a href={`mailto:${site.email}`}>{site.email}</a>
          </div>
        </div>
        <div className="footer-end flex justify-between items-end">
          <a href="#top">Back to top</a>
          <span>© {new Date().getFullYear()} LDXR Studio</span>
        </div>
        <a className="footer-wordmark" href="#top" aria-label="LDXR back to top" translate="no"><span className="wordmark-letters" aria-hidden="true">{[..."LDXR"].map((letter) => <span className="wordmark-letter" key={letter}>{letter}</span>)}</span><span className="wordmark-symbol" aria-hidden="true">✳</span></a>
      </div>
    </footer>
  );
}
