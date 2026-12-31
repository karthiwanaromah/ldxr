import ArrowIcon from "../ArrowIcon";
import Artwork from "../Artwork";

export default function Studio() {
  return (
    <section className="gutter culture" id="studio">
      <div>
        <small className="chip">Our studio</small>
        <h2>Curious minds.<br />Real-world thinking.</h2>
      </div>
      <figure className="stack">
        <Artwork name="terrain" sizes="(max-width: 700px) 205px, 25vw" alt="" />
        <Artwork name="aperture" sizes="(max-width: 700px) 205px, 25vw" alt="" />
        <Artwork name="knot" sizes="(max-width: 700px) 205px, 25vw" alt="Copper loops forming the Knot Theory studio study" />
      </figure>
      <div className="culture-copy">
        <p>LDXR brings creative thinking and technical craft to immersive experiences. We work from the audience out: what do people need to understand, try or do? Then we build around that.</p>
        <a className="pill accent" href="#process">How we work <ArrowIcon /></a>
      </div>
    </section>
  );
}
