import { profile } from '@/content/profile';
import {
  ArrowDownIcon,
  ArrowUpIcon,
  LinkedInIcon,
  MailIcon,
  WhatsAppIcon,
} from '@/components/ui/icons';
import { CopyEmailButton } from './CopyEmailButton';
import { FallText } from './FallText';

/** #contact (dark): big headline, contact actions; followed by the site footer. */
export function Contact() {
  return (
    <section id="contact" className="contact on-dark" aria-labelledby="contact-title">
      <div className="contact-inner">
        <p className="eyebrow">{'// 06 — Contact'}</p>
        <h2 id="contact-title" className="contact-title" data-fall>
          <span className="sr-only">Let&apos;s build something that moves.</span>
          <span aria-hidden="true">
            <FallText text="Let's build something that" />{' '}
            <span className="muted-word">
              <FallText text="moves." start={23} />
            </span>
          </span>
        </h2>
        <p className="contact-sub">{profile.contactSubline}</p>

        <ul className="contact-actions">
          <li className="contact-email">
            <a
              href={`mailto:${profile.email}`}
              className="btn btn-light magnetic"
              data-track="contact_email"
            >
              <MailIcon width={18} height={18} />
              {profile.email}
            </a>
            <CopyEmailButton email={profile.email} />
          </li>
          <li>
            <a
              href={profile.whatsappUrl}
              className="btn btn-ghost magnetic"
              target="_blank"
              rel="noopener noreferrer"
              data-track="contact_whatsapp"
            >
              <WhatsAppIcon width={18} height={18} />
              WhatsApp
            </a>
          </li>
          <li>
            <a
              href={profile.linkedinUrl}
              className="btn btn-ghost magnetic"
              target="_blank"
              rel="noopener noreferrer"
              data-track="contact_linkedin"
            >
              <LinkedInIcon width={18} height={18} />
              LinkedIn
            </a>
          </li>
          <li>
            <a
              href={profile.cvPath}
              download={profile.cvFileName}
              className="btn btn-ghost magnetic"
              data-track="cta_download_cv"
            >
              Download CV
              <ArrowDownIcon width={18} height={18} />
            </a>
          </li>
        </ul>
      </div>
    </section>
  );
}

export function SiteFooter() {
  return (
    <footer className="site-footer on-dark">
      <p>© 2026 {profile.fullName} · Built with Next.js &amp; Tailwind CSS</p>
      <a href="#top" className="footer-top link-sweep" data-jump="home">
        Back to top <ArrowUpIcon width={16} height={16} />
      </a>
    </footer>
  );
}
