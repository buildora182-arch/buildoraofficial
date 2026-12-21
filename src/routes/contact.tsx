import { createFileRoute } from "@tanstack/react-router";
import { Check, Copy, Mail, Pencil, Send } from "lucide-react";
import { useState, type FormEvent } from "react";

import { InstagramIcon, WhatsAppIcon } from "@/components/site/BrandIcons";
import { PageHeader } from "@/components/site/PageHeader";
import { WhatsAppButton } from "@/components/site/WhatsAppButton";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import {
  CONTACT_EMAIL,
  INQUIRY_SERVICE_GROUPS,
  INSTAGRAM_USERNAME,
  PREFERRED_MODES,
} from "@/config/siteConfig";
import {
  buildInquiryMessage,
  emailUrl,
  instagramDmUrl,
  instagramProfileUrl,
  validateInquiry,
  whatsappUrl,
  type Inquiry,
  type InquiryErrors,
} from "@/lib/inquiry";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact — BuilDora" },
      {
        name: "description",
        content:
          "Chat with BuilDora on WhatsApp, DM us on Instagram, email us, or send a quick inquiry about projects, internships and resumes.",
      },
      { property: "og:title", content: "Contact — BuilDora" },
      {
        property: "og:description",
        content: "Reach the BuilDora team on WhatsApp or Instagram, or send a project inquiry.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ContactPage,
});

const EMPTY: Record<keyof Inquiry, string> = {
  fullName: "",
  college: "",
  service: "",
  mode: "",
  message: "",
};

async function copyText(text: string): Promise<boolean> {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    const area = document.createElement("textarea");
    area.value = text;
    area.style.position = "fixed";
    area.style.opacity = "0";
    document.body.appendChild(area);
    area.select();
    const ok = document.execCommand("copy");
    area.remove();
    return ok;
  }
}

function FieldError({ id, message }: { id: string; message: string | undefined }) {
  if (!message) return null;
  return (
    <p id={id} role="alert" className="mt-1.5 text-sm text-destructive">
      {message}
    </p>
  );
}

function ContactPage() {
  const [values, setValues] = useState(EMPTY);
  const [errors, setErrors] = useState<InquiryErrors>({});
  const [sentMessage, setSentMessage] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  const update = (field: keyof Inquiry, value: string) => {
    setValues((current) => ({ ...current, [field]: value }));
    setErrors((current) => {
      const { [field]: _removed, ...rest } = current;
      return rest;
    });
  };

  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const result = validateInquiry(values);
    if (!result.ok) {
      setErrors(result.errors);
      return;
    }
    const message = buildInquiryMessage(result.data);
    setErrors({});
    setCopied(false);
    setSentMessage(message);
    window.open(whatsappUrl(message), "_blank", "noopener,noreferrer");
  };

  const onCopy = async () => {
    if (!sentMessage) return;
    setCopied(await copyText(sentMessage));
  };

  return (
    <>
      <PageHeader eyebrow="Contact" title="Let's start your next build">
        Message us directly, or fill in the inquiry and we will open WhatsApp with everything
        pre-filled — you only tap Send.
      </PageHeader>

      <div className="mx-auto grid max-w-6xl grid-cols-1 gap-6 px-4 py-10 sm:gap-8 sm:px-5 sm:py-16 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.35fr)]">
        <div className="min-w-0 space-y-5">
          <article className="surface-card p-5 sm:p-6">
            <span className="flex size-12 items-center justify-center rounded-xl bg-whatsapp/15 text-whatsapp">
              <WhatsAppIcon className="size-6" />
            </span>
            <h2 className="mt-4 text-xl font-semibold">Chat on WhatsApp</h2>
            <p className="mt-2 text-sm text-muted-foreground">
              The fastest way to reach us. Opens a chat with a greeting ready to send.
            </p>
            <WhatsAppButton size="lg" className="mt-5 w-full">
              Chat on WhatsApp
            </WhatsAppButton>
          </article>

          <article className="surface-card p-5 sm:p-6">
            <span className="flex size-12 items-center justify-center rounded-xl bg-gold/15 text-gold">
              <InstagramIcon className="size-6" />
            </span>
            <h2 className="mt-4 text-xl font-semibold">DM on Instagram</h2>
            <p className="mt-2 text-sm text-muted-foreground">
              Prefer Instagram? Send us a direct message.
            </p>
            <Button asChild variant="gold" size="lg" className="mt-5 w-full">
              <a href={instagramDmUrl} target="_blank" rel="noopener noreferrer">
                <InstagramIcon /> DM on Instagram
              </a>
            </Button>
            <p className="mt-3 text-center text-sm text-muted-foreground">
              DM link not opening?{" "}
              <a
                href={instagramProfileUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-primary underline-offset-4 hover:underline"
              >
                Visit @{INSTAGRAM_USERNAME}
              </a>
            </p>
          </article>

          <article className="surface-card p-5 sm:p-6">
            <span className="flex size-12 items-center justify-center rounded-xl bg-primary/15 text-primary">
              <Mail className="size-6" />
            </span>
            <h2 className="mt-4 text-xl font-semibold">Send an Email</h2>
            <p className="mt-2 text-sm text-muted-foreground">
              Prefer email? Write to us and we will reply from the same address.
            </p>
            <Button asChild size="lg" className="mt-5 w-full font-semibold">
              <a href={emailUrl()}>
                <Mail /> Email Us
              </a>
            </Button>
            <p className="mt-3 text-center text-sm break-all text-muted-foreground">
              {CONTACT_EMAIL}
            </p>
          </article>
        </div>

        <section
          aria-labelledby="inquiry-title"
          className="min-w-0 rounded-2xl border border-border bg-card p-5 sm:p-8"
        >
          {sentMessage ? (
            <div aria-live="polite">
              <span className="flex size-12 items-center justify-center rounded-full bg-whatsapp/15 text-whatsapp">
                <Check className="size-6" />
              </span>
              <h2 id="inquiry-title" className="mt-4 text-2xl font-bold">
                Your inquiry is ready
              </h2>
              <p className="mt-2 text-sm text-muted-foreground">
                WhatsApp should have opened in a new tab with your message filled in — just tap
                Send. If it did not open, use the button below, send it by email, or copy the
                message and paste it into an Instagram DM.
              </p>
              <pre className="mt-5 max-h-72 overflow-auto rounded-xl border border-border bg-background p-4 font-sans text-sm whitespace-pre-wrap text-foreground">
                {sentMessage}
              </pre>
              <div className="mt-5 grid gap-3 sm:grid-cols-2">
                <WhatsAppButton size="lg" message={sentMessage}>
                  Open WhatsApp
                </WhatsAppButton>
                <Button variant="outline" size="lg" onClick={onCopy}>
                  {copied ? <Check /> : <Copy />}
                  {copied ? "Message Copied" : "Copy Message"}
                </Button>
                <Button asChild variant="outline" size="lg">
                  <a href={instagramDmUrl} target="_blank" rel="noopener noreferrer">
                    <InstagramIcon /> Paste in Instagram DM
                  </a>
                </Button>
                <Button asChild variant="outline" size="lg">
                  <a href={emailUrl(sentMessage)}>
                    <Mail /> Send by Email
                  </a>
                </Button>
                <Button
                  variant="ghost"
                  size="lg"
                  className="sm:col-span-2"
                  onClick={() => setSentMessage(null)}
                >
                  <Pencil /> Edit inquiry
                </Button>
              </div>
            </div>
          ) : (
            <form onSubmit={onSubmit} noValidate className="space-y-5">
              <div>
                <h2 id="inquiry-title" className="text-2xl font-bold">
                  Send an inquiry
                </h2>
                <p className="mt-1 text-sm text-muted-foreground">
                  All fields are required. Nothing is stored on this site.
                </p>
              </div>

              <div>
                <Label htmlFor="fullName">Full Name</Label>
                <Input
                  id="fullName"
                  autoComplete="name"
                  maxLength={80}
                  className="mt-2 h-12"
                  value={values.fullName}
                  onChange={(event) => update("fullName", event.target.value)}
                  aria-invalid={Boolean(errors.fullName)}
                  aria-describedby="fullName-error"
                />
                <FieldError id="fullName-error" message={errors.fullName} />
              </div>

              <div>
                <Label htmlFor="college">College & Branch</Label>
                <Input
                  id="college"
                  placeholder="e.g. ABC College, BCA"
                  maxLength={120}
                  className="mt-2 h-12"
                  value={values.college}
                  onChange={(event) => update("college", event.target.value)}
                  aria-invalid={Boolean(errors.college)}
                  aria-describedby="college-error"
                />
                <FieldError id="college-error" message={errors.college} />
              </div>

              <div>
                <Label htmlFor="service">Service Interested In</Label>
                <Select value={values.service} onValueChange={(value) => update("service", value)}>
                  <SelectTrigger
                    id="service"
                    className="mt-2 h-12 w-full text-left text-base md:text-sm [&>span]:truncate"
                    aria-invalid={Boolean(errors.service)}
                    aria-describedby="service-error"
                  >
                    <SelectValue placeholder="Choose a service or tier" />
                  </SelectTrigger>
                  <SelectContent className="max-w-[calc(100vw-2rem)]">
                    {INQUIRY_SERVICE_GROUPS.map((group) => (
                      <SelectGroup key={group.label}>
                        <SelectLabel className="text-xs text-muted-foreground">
                          {group.label}
                        </SelectLabel>
                        {group.options.map((option) => (
                          <SelectItem key={option} value={option} className="py-2.5 whitespace-normal">
                            {option}
                          </SelectItem>
                        ))}
                      </SelectGroup>
                    ))}
                  </SelectContent>
                </Select>
                <FieldError id="service-error" message={errors.service} />
              </div>

              <fieldset>
                <legend className="text-sm font-medium">Preferred Mode</legend>
                <RadioGroup
                  value={values.mode}
                  onValueChange={(value) => update("mode", value)}
                  className="mt-3 grid gap-3 sm:grid-cols-3"
                  aria-describedby="mode-error"
                >
                  {PREFERRED_MODES.map((mode) => (
                    <Label
                      key={mode}
                      htmlFor={`mode-${mode}`}
                      className="flex min-h-12 cursor-pointer items-center gap-3 rounded-lg border border-border bg-background/60 px-4 py-3 font-normal has-data-[state=checked]:border-primary has-data-[state=checked]:text-primary"
                    >
                      <RadioGroupItem id={`mode-${mode}`} value={mode} />
                      {mode}
                    </Label>
                  ))}
                </RadioGroup>
                <FieldError id="mode-error" message={errors.mode} />
              </fieldset>

              <div>
                <Label htmlFor="message">Message</Label>
                <Textarea
                  id="message"
                  rows={5}
                  maxLength={800}
                  placeholder="Tell us about your project idea, deadline or what you need help with."
                  className="mt-2"
                  value={values.message}
                  onChange={(event) => update("message", event.target.value)}
                  aria-invalid={Boolean(errors.message)}
                  aria-describedby="message-error"
                />
                <FieldError id="message-error" message={errors.message} />
              </div>

              <Button type="submit" variant="whatsapp" size="lg" className="h-auto min-h-12 w-full py-3 whitespace-normal">
                <Send /> Send Inquiry via WhatsApp
              </Button>
            </form>
          )}
        </section>
      </div>
    </>
  );
}
