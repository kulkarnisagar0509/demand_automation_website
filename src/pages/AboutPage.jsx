import { about, brands, BRAND_DISCLAIMER } from '../content/site.js';
import { aboutPage } from '../content/pageContent.js';
import { pending, resolve } from '../content/confirm.js';
import { serviceById, serviceHref } from '../lib/links.js';
import SiteLayout from '../components/SiteLayout.jsx';
import PageHero from '../components/inner/PageHero.jsx';
import Sections from '../components/inner/Sections.jsx';
import ContactButtons from '../components/inner/ContactButtons.jsx';
import CtaBand from '../components/inner/CtaBand.jsx';

// About Us (content document 6.2). Founder story, team size, handover documents and a team
// photo are added once the client confirms them.
export default function AboutPage() {
  const brandList = resolve(brands);

  const sections = [
    { type: 'prose', title: aboutPage.story.title, paragraphs: aboutPage.story.paragraphs, image: 'mccLineup' },
    {
      type: 'links',
      title: 'What We Do',
      items: aboutPage.whatWeDo.map((item) => {
        const service = serviceById(item.service);
        return { href: serviceHref(service), title: item.text, text: service.title };
      }),
    },
    { type: 'grid', title: 'How We Work', items: aboutPage.howWeWork },
    { type: 'specs', title: 'Company Details', rows: aboutPage.facts },
    { type: 'grid', title: 'What We Stand For', items: about.values },
  ];
  if (brandList) {
    sections.push({
      type: 'list',
      title: 'Brands We Work With',
      intro: BRAND_DISCLAIMER,
      items: brandList.draft ? brandList.value.map((b) => pending(b, { note: brandList.note })) : brandList.value,
    });
  }

  return (
    <SiteLayout current="about">
      <PageHero current="About Us" title={aboutPage.title} lead={aboutPage.lead} image="engineerPanel">
        <ContactButtons location="about_hero" />
      </PageHero>
      <Sections sections={sections} />
      <CtaBand title={aboutPage.cta.title} lead={aboutPage.cta.lead} />
    </SiteLayout>
  );
}
