import Artwork from "./artwork";
import Lab, {Menu, Reel} from "./lab";

const services = [
  {title:"Unity app development",desc:"Give people a space to rehearse a task, explore a product or play with an idea. We build the interactions, environments and controls in Unity.",items:["Training & simulation","AR and VR applications","Interactive product demos"]},
  {title:"Website development",desc:"Give visitors a clear route from a first impression to the information they came for. We design and build responsive websites around your content.",items:["Company websites","Product launches","Interactive web experiences"]}
];

function Brand(){return <span className="brand"><i aria-hidden="true">✳</i> LDXR</span>}

export default function Home(){
  const email=process.env.NEXT_PUBLIC_CONTACT_EMAIL || "hello@ldxr.studio";
  return <><a className="skip" href="#main">Skip to content</a>
    <header className="gutter flex items-center justify-between" id="top"><a href="#top" aria-label="LDXR home"><Brand/></a><Menu/></header>
    <main id="main">
      <section className="gutter intro"><h1>Unity apps and websites,<br/>built around how people use them<span>.</span></h1><a className="intro-link" href="#lab">Explore our lab</a></section>
      <Reel/><Lab/>
      <section className="gutter expertise" id="services"><div className="section-label">Our expertise</div><div className="service-grid">{services.map((s,i)=><details name="expertise" key={s.title} open={i===0}><summary><small className="chip">0{i+1} / {i===0?'Real-time':'Web'}</small><h2>{s.title}</h2><span className="disclosure" aria-hidden="true"></span></summary><div className="service-body"><p>{s.desc}</p><ul>{s.items.map(v=><li key={v}>{v}</li>)}</ul><a href={'mailto:'+email+'?subject='+encodeURIComponent(s.title+' enquiry')} className="pill dark">Discuss a project</a></div></details>)}</div></section>
      <section className="gutter culture" id="studio"><div><small className="chip">Studio</small><h2>From a sketch<br/>to a working model.</h2></div><figure className="stack"><Artwork name="terrain" sizes="(max-width: 700px) 205px, 25vw" alt="" loading="lazy"/><Artwork name="aperture" sizes="(max-width: 700px) 205px, 25vw" alt="" loading="lazy"/><Artwork name="knot" sizes="(max-width: 700px) 205px, 25vw" alt="Copper loops forming the Knot Theory studio study" loading="lazy"/></figure><p>A training simulation and a company website begin with the same question. What should someone be able to do here? We prototype that moment with you first.</p></section>
      <section className="gutter approach" id="process"><small className="chip">Our process</small><h2>How a project takes shape.</h2><div className="process-grid">
        <article><div className="process-art sketch" aria-hidden="true"><i/><i/><i/></div><small>Discovery</small><h3>Map the interaction</h3><p>Identify the audience, the task and the device they will use.</p></article>
        <article><div className="process-art"><Artwork name="terrain" sizes="(max-width: 700px) 90vw, 32vw" loading="lazy" alt="Wireframe terrain prototype"/></div><small>Prototype</small><h3>Make it tangible</h3><p>Try the core flow together while it is still easy to change.</p></article>
        <article><div className="process-art"><Artwork name="aperture" sizes="(max-width: 700px) 90vw, 32vw" loading="lazy" alt="Finished architectural concept"/></div><small>Delivery</small><h3>Refine and release</h3><p>Test on target devices, polish the details and prepare the handover.</p></article>
      </div></section>
    </main>
    <footer id="contact"><div className="gutter"><small className="chip">Enquiries</small><h2>What are you<br/>working on?</h2><a className="pill contact-link" href={'mailto:'+email}>Start a project</a>
    <div className="footer-links"><div><b>Studio</b><a href="#lab">Lab studies</a><a href="#studio">About LDXR</a></div><div><b>Development</b><a href="#services">Our services</a><a href="#process">Our process</a></div><div><b>Get in touch</b><a href={'mailto:'+email}>{email}</a></div></div><div className="footer-end flex justify-between items-end"><a href="#top">Back to top</a><Brand/></div></div></footer></>;
}


