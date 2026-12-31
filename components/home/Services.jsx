import ArrowIcon from "../ArrowIcon";
import { expertise } from "../../lib/expertise";

export default function Services({ email }) {
  return (
    <section className="gutter expertise" id="services" aria-labelledby="expertise-title">
      <div className="expertise-heading">
        <h2 id="expertise-title">Our expertise</h2>
        <a className="pill" href={"mailto:" + email}>Find your starting point <ArrowIcon /></a>
      </div>
      <div className="expertise-panels">
        {expertise.map((group, index) => (
          <details className="expertise-panel" name="expertise" key={group.title} open={index === 0}>
            <summary>
              <span className="panel-progress" aria-hidden="true" />
              <span className="panel-index"><span aria-hidden="true">◩</span> {String(index + 1).padStart(2, "0")}</span>
              <h3>{group.title}</h3>
              <span className="panel-handle" aria-hidden="true"><span className="panel-percent">0%</span></span>
            </summary>
            <div className="expertise-body">
              <p>{group.description}</p>
              <div className="capability-list">
                {group.services.map((service) => (
                  <details className="capability-detail" key={service.title}>
                    <summary>{service.title}<ArrowIcon className="capability-arrow" /></summary>
                    <div>
                      <p>{service.description}</p>
                      <ul>{service.items.map((item) => <li key={item}>{item}</li>)}</ul>
                      <a href={"mailto:" + email + "?subject=" + encodeURIComponent(service.title + " enquiry")}>Discuss {service.title} <ArrowIcon /></a>
                    </div>
                  </details>
                ))}
              </div>
              <a className="pill dark" href={"mailto:" + email + "?subject=" + encodeURIComponent(group.title + " enquiry")}>Explore {group.title.toLowerCase()} <ArrowIcon /></a>
            </div>
          </details>
        ))}
      </div>
      <p className="expertise-hint">Choose a capability. Open a service to get into the details.</p>
      <button className="expertise-autoplay-control" type="button" hidden>Pause automatic panels</button>
    </section>
  );
}
