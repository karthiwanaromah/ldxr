import Artwork from "../Artwork";

export default function Process() {
  return (
    <section className="gutter approach" id="process">
      <small className="chip">Our process</small>
      <h2>How a project takes shape.</h2>
      <div className="process-grid">
        <article>
          <div className="process-art sketch" aria-hidden="true"><i /><i /><i /></div>
          <small>Discovery</small>
          <h3>Define the outcome</h3>
          <p>Understand your audience, workflow and goals, then choose the right XR or web platform.</p>
        </article>
        <article>
          <div className="process-art">
            <Artwork name="terrain" sizes="(max-width: 700px) 90vw, 32vw" alt="Wireframe terrain prototype" />
          </div>
          <small>Prototype</small>
          <h3>Build the experience</h3>
          <p>Develop the environments and interactions, then test the core experience with your team.</p>
        </article>
        <article>
          <div className="process-art">
            <Artwork name="aperture" sizes="(max-width: 700px) 90vw, 32vw" alt="Finished architectural concept" />
          </div>
          <small>Delivery</small>
          <h3>Launch with support</h3>
          <p>Validate on target devices, prepare deployment and help your team put the experience to use.</p>
        </article>
      </div>
    </section>
  );
}
