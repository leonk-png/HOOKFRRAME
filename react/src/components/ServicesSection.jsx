import { SERVICES } from '../data';

export function ServicesSection() {
  return (
    <section id="services">
      <div className="head">
        <div>
          <h2 className="display">What you can order</h2>
        </div>
      </div>
      <ul className="services">
        {SERVICES.map((srv) => (
          <li key={srv.title}>
            <div>
              <h3>{srv.title}</h3>
              <p>{srv.description}</p>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
