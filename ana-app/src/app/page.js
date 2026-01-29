import styles from "./page.module.css";

export default function Home() {
  const metrics = [
    {
      label: "Years Active",
      value: "2006 - Present",
      detail:
        "Launched in Havana at 16; now a fixture across Spanish television and Hollywood cinema.",
    },
    {
      label: "Languages",
      value: "Spanish / English",
      detail: "Performs seamlessly in both; often switches mid-scene to match character rhythms.",
    },
    {
      label: "Accolades",
      value: "Oscar & BAFTA Nominee",
      detail:
        "Best Actress recognition for her transformational portrayal of Marilyn Monroe in Blonde.",
    },
  ];

  const milestones = [
    {
      year: "2006",
      title: "Feature Film Debut",
      description:
        "Stars in the Cuban drama Una rosa de Francia, signaling a precocious on-screen presence and setting the stage for an international journey.",
    },
    {
      year: "2007",
      title: "Move to Madrid",
      description:
        "Relocates to Spain with a single suitcase and determination; soon lands Carolina Leal in the hit series El Internado.",
    },
    {
      year: "2015",
      title: "First U.S. Projects",
      description:
        "Shifts to Los Angeles and breaks into English-language films with thrillers such as Knock Knock and the dark comedy War Dogs.",
    },
    {
      year: "2017",
      title: "Global Breakthrough",
      description:
        "Portrays holographic companion Joi in Denis Villeneuve's Blade Runner 2049, winning acclaim for a nuanced, futuristic romance.",
    },
    {
      year: "2019",
      title: "Awards Momentum",
      description:
        "Steals the ensemble spotlight in Knives Out, earning Golden Globe and Critics Choice nominations for her empathetic turn as Marta Cabrera.",
    },
    {
      year: "2022",
      title: "Transformative Lead",
      description:
        "Embodies Marilyn Monroe in Blonde, achieving Academy Award, BAFTA, and SAG nominations for one of the year's boldest performances.",
    },
  ];

  const filmography = [
    {
      title: "Knives Out",
      year: 2019,
      role: "Marta Cabrera",
      highlight:
        "Balances mystery and heart as the moral compass of Rian Johnson's whodunit, anchoring an all-star ensemble.",
      badge: "Award Season Standout",
    },
    {
      title: "Blade Runner 2049",
      year: 2017,
      role: "Joi",
      highlight:
        "Crafts a layered sci-fi romance opposite Ryan Gosling, blending warmth and melancholy in a luminous performance.",
      badge: "Sci-Fi Icon",
    },
    {
      title: "No Time To Die",
      year: 2021,
      role: "Paloma",
      highlight:
        "Delivers scene-stealing charisma as a newly trained CIA agent, reenergising the James Bond franchise with wit and physicality.",
      badge: "Franchise Energiser",
    },
    {
      title: "Blonde",
      year: 2022,
      role: "Marilyn Monroe",
      highlight:
        "Takes on an emotionally demanding reinterpretation of an icon, blending vulnerability, fury, and tenderness.",
      badge: "Oscar Nominee",
    },
    {
      title: "War Dogs",
      year: 2016,
      role: "Iz",
      highlight:
        "Brings grounded humanity to Todd Phillips' dark comedy, hinting at future dramatic depth within a supporting turn.",
      badge: "Dramatic Pivot",
    },
    {
      title: "The Gray Man",
      year: 2022,
      role: "Dani Miranda",
      highlight:
        "Reunites with the Russo Brothers for a high-octane espionage showcase, proving her action credentials alongside Chris Evans and Ryan Gosling.",
      badge: "Action Flex",
    },
  ];

  const quotes = [
    {
      text: "A luminous performer who fuses classic movie-star magnetism with modern, naturalistic immediacy.",
      source: "The Hollywood Reporter",
    },
    {
      text: "She commands the frame with stillness - every glance lands like a plot twist.",
      source: "IndieWire",
    },
    {
      text: "Ana de Armas keeps reshaping expectations, crossing genres without losing the emotional truth of her characters.",
      source: "Sight & Sound",
    },
  ];

  const spotlights = [
    {
      heading: "Craft Notes",
      items: [
        "Graduated from Cuba's National Theatre School with a focus on physical storytelling and improvisation.",
        "Keeps detailed notebooks for every character, mapping emotional arcs, vocal cadence, and visual references.",
        "Champions collaborative sets, often translating Spanish-language nuance for bilingual ensembles.",
      ],
    },
    {
      heading: "What's Next",
      items: [
        "Set to headline the ballerina-led John Wick spin-off Ballerina, expanding her action repertoire.",
        "Developing producer-led projects spotlighting Cuban and Latin American voices in genre storytelling.",
        "Advocating for inclusive casting pipelines that reflect multilingual, multicultural narratives.",
      ],
    },
    {
      heading: "Beyond The Screen",
      items: [
        "Supports UNICEF initiatives focused on education access for young women across Latin America.",
        "Balances blockbuster work with indie films to champion emerging filmmakers and fresh perspectives.",
        "Speaks candidly about navigating immigration, language barriers, and representation in Hollywood.",
      ],
    },
  ];

  return (
    <div className={styles.page}>
      <main className={styles.main}>
        <section className={styles.hero} aria-labelledby="hero-title">
          <p className={styles.heroTopline}>Ana de Armas</p>
          <h1 id="hero-title" className={styles.heroTitle}>
            Cinematic alchemy from Havana to Hollywood.
          </h1>
          <p className={styles.heroSubtitle}>
            Cuban-born, Spanish-trained, and Hollywood-proven, Ana de Armas has become one of the
            era's most versatile screen presences, effortlessly shifting between genre thrills, auteur
            dramas, and awards-calibre transformations.
          </p>

          <div className={styles.metricsRow}>
            {metrics.map((metric) => (
              <div key={metric.label} className={styles.metricCard}>
                <span className={styles.metricLabel}>{metric.label}</span>
                <p className={styles.metricValue}>{metric.value}</p>
                <p className={styles.metricDetail}>{metric.detail}</p>
              </div>
            ))}
          </div>
        </section>

        <section className={styles.section} aria-labelledby="profile-heading">
          <div>
            <h2 id="profile-heading" className={styles.sectionHeading}>
              From Havana classrooms to global premieres
            </h2>
            <p className={styles.sectionDescription}>
              De Armas' toolkit blends classical training with improvisational instinct. She builds
              characters from physicality outward, studying gesture, musicality, and the emotional
              tempo of dialogue in both Spanish and English.
            </p>
          </div>
          <div className={styles.profileGrid}>
            <div className={styles.profileCard}>
              <strong>Essentials</strong>
              <ul className={styles.profileList}>
                <li>
                  <span>Origins</span>
                  Born in Santa Cruz del Norte, Cuba; holds dual Cuban-Spanish citizenship.
                </li>
                <li>
                  <span>Training</span>
                  National Theatre School of Cuba graduate with an emphasis on movement-driven storytelling.
                </li>
                <li>
                  <span>Breakout</span>
                  Eight-season arc on Antena 3's phenomenon El Internado, captivating Spanish audiences.
                </li>
              </ul>
            </div>
            <div className={styles.profileCard}>
              <strong>Signature Traits</strong>
              <ul className={styles.profileList}>
                <li>
                  <span>Emotional Range</span>
                  Oscillates between vulnerability and resolve, often within a single beat.
                </li>
                <li>
                  <span>Physical Commitment</span>
                  Performs extensive stunt and fight choreography; trained in tactical combat for No Time To Die and Ballerina.
                </li>
                <li>
                  <span>Accent Work</span>
                  Tailors cadence to each character while retaining the warmth of her bilingual voice.
                </li>
              </ul>
            </div>
            <div className={styles.profileCard}>
              <strong>Recent Focus</strong>
              <p>
                Building bridges between Latin American storytelling and mainstream studio projects, she
                seeks roles that foreground agency, complexity, and cultural specificity.
              </p>
              <p>
                Away from set, she elevates fellow Cuban creatives and uses her platform to spotlight educational access initiatives.
              </p>
            </div>
          </div>
        </section>

        <section className={styles.section} aria-labelledby="timeline-heading">
          <div>
            <h2 id="timeline-heading" className={styles.sectionHeading}>
              Milestones
            </h2>
            <p className={styles.sectionDescription}>
              A snapshot of the decisions and collaborations that have shaped Ana de Armas' ascent.
            </p>
          </div>

          <div className={styles.timeline}>
            {milestones.map((entry) => (
              <article key={entry.year} className={styles.timelineItem}>
                <span className={styles.timelineYear}>{entry.year}</span>
                <div className={styles.timelineContent}>
                  <h3>{entry.title}</h3>
                  <p>{entry.description}</p>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className={styles.section} aria-labelledby="filmography-heading">
          <div>
            <h2 id="filmography-heading" className={styles.sectionHeading}>
              Selected filmography
            </h2>
            <p className={styles.sectionDescription}>
              Genre-spanning performances that highlight her tonal agility-from grounded drama to futuristic romance and espionage spectacle.
            </p>
          </div>

          <div className={styles.filmographyGrid}>
            {filmography.map((film) => (
              <article key={film.title} className={styles.filmCard}>
                <span className={styles.badge}>{film.badge}</span>
                <h3 className={styles.filmTitle}>{film.title}</h3>
                <p className={styles.filmMeta}>
                  {film.year}  /  {film.role}
                </p>
                <p className={styles.filmDescription}>{film.highlight}</p>
              </article>
            ))}
          </div>
        </section>

        <section className={styles.section} aria-labelledby="voices-heading">
          <div>
            <h2 id="voices-heading" className={styles.sectionHeading}>
              Voices from the critics
            </h2>
            <p className={styles.sectionDescription}>
              Critics and collaborators consistently underline her magnetism, craft, and cross-genre instincts.
            </p>
          </div>
          <div className={styles.quoteGrid}>
            {quotes.map((quote) => (
              <figure key={quote.source} className={styles.quoteCard}>
                <blockquote className={styles.quoteText}>{quote.text}</blockquote>
                <figcaption className={styles.quoteSource}>{quote.source}</figcaption>
              </figure>
            ))}
          </div>
        </section>

        <section className={styles.section} aria-labelledby="spotlight-heading">
          <div>
            <h2 id="spotlight-heading" className={styles.sectionHeading}>
              Spotlight
            </h2>
            <p className={styles.sectionDescription}>
              Where Ana directs her energy next-and how she brings others along the way.
            </p>
          </div>
          <div className={styles.spotlightGrid}>
            {spotlights.map((item) => (
              <article key={item.heading} className={styles.spotlightCard}>
                <strong>{item.heading}</strong>
                <ul className={styles.spotlightList}>
                  {item.items.map((bullet) => (
                    <li key={bullet}>{bullet}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>

          <div className={styles.ctaPanel}>
            <h3 className={styles.sectionHeading}>Stay connected</h3>
            <p className={styles.sectionDescription}>
              Dive deeper into Ana de Armas' upcoming work, press coverage, and advocacy through the resources below.
            </p>
            <div className={styles.ctaActions}>
              <a
                className={`${styles.ctaButton} ${styles.primary}`}
                href="https://www.imdb.com/name/nm1869107/"
                target="_blank"
                rel="noopener noreferrer"
              >
                IMDb Profile
              </a>
              <a
                className={styles.ctaButton}
                href="https://www.instagram.com/ana_d_armas/"
                target="_blank"
                rel="noopener noreferrer"
              >
                Instagram
              </a>
              <a
                className={styles.ctaButton}
                href="https://www.youtube.com/watch?v=O1AGyCwI3M0"
                target="_blank"
                rel="noopener noreferrer"
              >
                Latest Featurette
              </a>
            </div>
          </div>
        </section>

        <p className={styles.footerNote}>
          Fan-made tribute. Information compiled from public interviews, press notes, and award records as of 2024.
        </p>
      </main>
    </div>
  );
}
