import { useState } from 'react';
import useEmailFallback from '../hooks/useEmailFallback';
import styles from './Contact.module.css';
import SlidingText from './SlidingText';

const contactReasons = ['Business & technology consulting', 'Business systems analysis', 'Implementation', 'Technology delivery', 'Charlotte · Hybrid · Remote'];

export default function Contact() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');

  const { fallbackUrl, scheduleHint, resetHint } = useEmailFallback();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) {
      alert('Please fill out all fields before sending.');
      return;
    }

    const subject = encodeURIComponent('Professional inquiry - jakemagri.dev');
    const body = encodeURIComponent(`Hi Jake,\n\nName: ${name}\nEmail: ${email}\n\nOpportunity:\n${message}`);
    scheduleHint(`https://mail.google.com/mail/?view=cm&fs=1&to=jake.magri2%40gmail.com&su=${subject}&body=${body}`);
    window.location.href = `mailto:jake.magri2@gmail.com?subject=${subject}&body=${body}`;
  };

  return (
    <main className={styles.pageShell}>
      <section className={styles.heroSection}>
        <div className={styles.heroCopy}>
          <SlidingText
            direction="left"
            text={
              <>
                <p className={styles.eyebrow}>Let’s connect</p>
                <h1>Let’s solve useful business problems.</h1>
              </>
            }
          />
          <SlidingText
            direction="fade"
            text={
              <p className={styles.heroText}>
                I’m exploring business and technology consulting, analyst, implementation and technical delivery opportunities. I enjoy working with stakeholders and technical teams to understand problems, evaluate solutions and deliver reliable outcomes.
              </p>
            }
          />
          <p><a href="mailto:jake.magri2@gmail.com">jake.magri2@gmail.com</a></p><div className={styles.trustLine}>
            {contactReasons.map((reason) => <span key={reason}>{reason}</span>)}
          </div>
        </div>

        <div className={styles.contactCard}>
          <form className={styles.contactForm} onSubmit={handleSubmit} onChange={resetHint}>
            <label htmlFor="name">Name</label>
            <input
              className={styles.contactFormInput}
              placeholder="Your name"
              required
              type="text"
              id="name"
              name="Name"
              autoComplete="name"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />

            <label htmlFor="email">Email</label>
            <input
              className={styles.contactFormInput}
              placeholder="you@example.com"
              required
              type="email"
              id="email"
              name="Email"
              autoComplete="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />

            <label htmlFor="message">Opportunity or project details</label>
            <textarea
              className={styles.contactFormTextarea}
              placeholder="Tell me about your business problem, role, team or project."
              required
              id="message"
              name="Message"
              value={message}
              onChange={(e) => setMessage(e.target.value)}
            />

            <button className={styles.submitButton} type="submit">Open email draft</button>
            <div className={styles.emailHint} aria-live="polite">
              {fallbackUrl && <>Nothing opened? <a href={fallbackUrl}>Open in Gmail</a></>}
            </div>
            <p>This opens your email app with a draft. Nothing is sent until you send it there. You can also email me directly above.</p>
          </form>
        </div>
      </section>
    </main>
  );
}
