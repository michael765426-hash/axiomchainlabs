import type { Metadata } from "next";
import { ContactForm } from "@/components/contact/ContactForm";
import { Map } from "@/components/Map";
import { Container, SectionHeading } from "@/components/ui";
import { company } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact",
  description: `Partner with PayZero. Headquarters in ${company.hq.city}.`,
};

export default function ContactPage() {
  return (
    <div className="py-16 sm:py-24">
      <Container>
        <SectionHeading
          eyebrow="Contact"
          title="Institutional desk, New York hub."
          description="Use the form for partnership and issuing conversations. Visit or mail the physical headquarters when you need a registered address on the table."
        />
        <div className="mt-12 grid items-stretch gap-6 lg:grid-cols-2">
          <ContactForm />
          <Map />
        </div>
      </Container>
    </div>
  );
}
