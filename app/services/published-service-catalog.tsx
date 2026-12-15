import ScopeExample from "./ScopeExample";
import { fleetServices } from "../fleet-data";
import handoffs from "./additional-service-handoffs.json";
import Image from "next/image";
import Link from "next/link";
import { serviceBriefs, type ServiceBrief } from "./published-service-data";
import "./published-service-catalog.css";

const groups: Record<string, string> = {"intake": "Legal intake and client communications", "litigation": "Litigation and research support", "matter": "Matter coordination and case calendars", "records": "Legal records and digitization", "corporate": "Contracts, diligence and legal administration"};
const additionalServiceHandoffs: Record<string, (typeof handoffs)[keyof typeof handoffs]> = handoffs;
const catalog = Object.entries(serviceBriefs);
const contact = "/contact-us";

export function PublishedServiceDirectory() {
  return (
    <section className="sp-directory" id="mapped-service-catalog" data-service-catalog="legal">
      <header className="sp-directory-heading">
        <h2>Administrative support by practice workflow</h2>
        <nav aria-label="Browse service categories">
          {Object.entries(groups).map(([id, name]) => <a key={id} href={`#catalog-${id}`}>{name}</a>)}
        </nav>
      </header>
      {Object.entries(groups).map(([id, name]) => (
        <section id={`catalog-${id}`} className="sp-category" key={id} aria-labelledby={`catalog-${id}-heading`}>
          <h3 id={`catalog-${id}-heading`}>{name}</h3>
          <ul>
            {catalog.filter(([, entry]) => entry.group === id).map(([slug, entry]) => (
              <li key={slug}>
                <Link href={`/services/${slug}`} className="sp-card">
                  <span className="sp-card-photo"><Image unoptimized src={entry.photo} alt={entry.alt} width={720} height={480} /></span>
                  <span className="sp-card-copy"><strong>{entry.title}</strong><span>{entry.deliverable}</span></span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </section>
  );
}

function ServiceWorkflow({ service }: { service: ServiceBrief }) {
  return (
    <>
      <nav className="sp-jumps" aria-label="Service section links">
        <a href="#mapped-workflow">Workflow</a><a href="#mapped-example">Example</a>
        <a href="#mapped-handoff">Handoff</a><a href="#mapped-faq">FAQ</a>
      </nav>
      <section id="mapped-workflow" className="sp-band" aria-labelledby="mapped-workflow-title">
        <h2 id="mapped-workflow-title">Scope and working sequence</h2>
        <p>{service.intro}</p>
        <ol>{service.workflow.map((item) => <li key={item.title}><strong>{item.title}</strong><p>{item.description}</p></li>)}</ol>
      </section>
      <section id="mapped-example" className="sp-band sp-example" aria-labelledby="mapped-example-title">
        <h2 id="mapped-example-title">A worked example</h2>
        <p>{service.example}</p>
        {service.additionalExample && <p>{service.additionalExample}</p>}
      </section>
      <section id="mapped-handoff" className="sp-band" aria-labelledby="mapped-handoff-title">
        <h2 id="mapped-handoff-title">What comes back to your team</h2>
        <p>{service.deliverable}</p>
        <p>{service.owner}</p>
      </section>
      <ScopeExample id={service.title}/><section id="mapped-faq" className="sp-band sp-faq" aria-labelledby="mapped-faq-title">
        <h2 id="mapped-faq-title">Questions before you start</h2>
        {service.questions.map(({ question, answer }) => (
          <details key={question}><summary>{question}</summary><p>{answer}</p></details>
        ))}
      </section>
      <section className="sp-band sp-close" aria-labelledby="mapped-cta-title">
        <h2 id="mapped-cta-title">Scope the first handoff</h2>
        <p>{service.start}</p>
        <Link href={contact} className="sp-action">Discuss this service</Link>
      </section>
    </>
  );
}

export function NewPublishedService({ service }: { service: ServiceBrief }) {
  const guide = service.guide;

  return (
    <main id="main-content" tabIndex={-1} className="service-detail-page mapped-legal-guide">
      <section className="service-hero">
        <div className="container service-hero-grid">
          <div>
            <nav className="cf-breadcrumb" aria-label="Breadcrumb">
              <Link href="/">Home</Link><span aria-hidden="true"> / </span>
              <Link href="/services">Services</Link><span aria-hidden="true"> / </span><span>{service.title}</span>
            </nav>
            <p className="eyebrow">Philippines-based legal operations support</p>
            <h1>{service.title}</h1>
            <p className="lead">{service.deliverable}</p>
            <Link className="btn primary" href={contact}>Discuss this service</Link>
          </div>
          <figure>
            <Image unoptimized src={service.photo} alt={service.alt} width={1000} height={700} priority />
          </figure>
        </div>
      </section>

      {guide ? (
        <>
          <nav className="service-jump" aria-label="On this page">
            <a href="#mapped-overview">Overview</a>
            <a href="#scope">Scope</a>
            <a href="#mapped-workflow">Workflow</a>
            <a href="#mapped-quality">Quality</a>
            <a href="#mapped-example">Examples</a>
            <a href="#mapped-handoff">Handoff</a>
            <a href="#mapped-faq">FAQ</a>
            <Link href="/services#service-directory">All services</Link>
          </nav>

          <section className="cf-service-facts" aria-label="Service snapshot">
            <div className="container cf-service-facts-grid">
              <article><span>Prepared output</span><strong>{service.deliverable}</strong></article>
              <article><span>Starting input</span><strong>{guide.inputs[0]}</strong></article>
              <article><span>Review owner</span><strong>The firm’s designated reviewer accepts the work</strong></article>
            </div>
          </section>

          <section id="mapped-overview" className="container service-intro">
            <div><h2>Who this service is for</h2><p>{guide.audience}</p><p>{service.intro}</p></div>
            <aside><strong>Prepare for the first handoff</strong><p>{service.start}</p></aside>
          </section>

          <section id="scope" className="service-scope">
            <div className="container service-scope-grid">
              <div><h2>What enters the workflow</h2><ul>{guide.inputs.map(item => <li key={item}>{item}</li>)}</ul></div>
              <div>
                <h2>What the role performs</h2>
                <ul>{service.workflow.slice(0, 3).map(item => <li key={item.title}>{item.title}</li>)}</ul>
              </div>
              <div><h2>What comes out</h2><ul><li>{service.deliverable}</li></ul></div>
            </div>
          </section>

          <section id="mapped-workflow" className="container service-workflow">
            <header><h2>Scope and working sequence</h2></header>
            <ol>{service.workflow.map(item => (
              <li key={item.title}><strong>{item.title}</strong><p>{item.description}</p></li>
            ))}</ol>
          </section>

          <section id="mapped-quality" className="service-boundaries">
            <div className="container service-boundaries-grid">
              <div><h2>Quality controls the firm can see</h2><ul>{guide.checks.map(check => <li key={check}>{check}</li>)}</ul></div>
              <div id="mapped-handoff">
                <h2>What comes back to your team</h2>
                <p>{service.deliverable}</p><p>{service.owner}</p>
              </div>
            </div>
          </section>

          <section id="mapped-example" className="container service-scenarios">
            <h2>Worked examples</h2>
            <div>
              <article><h3>Common starting scenario</h3><p>{service.example}</p>{service.additionalExample && <p>{service.additionalExample}</p>}</article>
              <article><h3>{guide.scenario.title}</h3><p>{guide.scenario.text}</p></article>
            </div>
          </section>

          <div className="container mapped-legal-reference"><ScopeExample id={service.title} /></div>

          <section id="mapped-faq" className="container service-faq">
            <h2>Questions before you start</h2>
            {service.questions.map(({ question, answer }) => (
              <details key={question}><summary>{question}</summary><p>{answer}</p></details>
            ))}
          </section>

          <section className="container related-services">
            <h2>Related legal support services</h2>
            <div>{guide.related.map(slug => {
              const brief = serviceBriefs[slug];
              const legacy = fleetServices.find(item => item.slug === slug);
              return (
                <Link href={`/services/${slug}`} key={slug}>
                  <strong>{brief?.title ?? legacy?.title}</strong><span>{brief?.deliverable ?? legacy?.desc}</span>
                </Link>
              );
            })}</div>
          </section>

          <section className="cf-cta">
            <div className="cf-container cf-cta-inner">
              <div>
                <h2>Scope the first handoff</h2>
                <p>Bring a redacted sample, the expected output, and the name of the person who reviews the work.</p>
              </div>
              <div className="cf-cta-actions"><Link href={contact} className="cf-btn">Request a support plan</Link></div>
            </div>
          </section>
        </>
      ) : (
        <article className="sp-service" data-service-catalog="legal"><ServiceWorkflow service={service} /></article>
      )}
    </main>
  );
}

export function MappedServiceBrief({ slug }: { slug: string }) {
  const service = serviceBriefs[slug];
  if (!service) {
    const handoff = additionalServiceHandoffs[slug];
    if (!handoff) return null;

    return (
      <article className="sp-service sp-existing" data-service-catalog="legal" aria-labelledby="additional-handoff-title">
        <section id="additional-handoff" className="sp-band">
          <h2 id="additional-handoff-title">{handoff.heading}</h2>
          <p>{handoff.setup}</p>
          <p>{handoff.review}</p>
        </section>
        <section className="sp-band sp-faq" aria-label="Service handoff question">
          <details><summary>{handoff.question}</summary><p>{handoff.answer}</p></details>
        </section>
      </article>
    );
  }
  if (!service.existing) return null;
  return (
    <article className="sp-service sp-existing" data-service-catalog="legal" aria-label="Detailed service brief">
      <header className="sp-brief-heading"><h2>{service.title}</h2></header>
      <ServiceWorkflow service={service} />
    </article>
  );
}
