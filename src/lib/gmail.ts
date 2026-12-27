import { PROFILE } from "@/data/profile";

interface DirectEmailPayload {
  name: string;
  email: string;
  topic: string;
  budget?: string;
  message: string;
  sourceLabel: "Portfolio Contact" | "Freelance Enquiry";
}

export interface DirectEmailLinks {
  gmailUrl: string;
  mailtoUrl: string;
}

export function validateContactInput({
  name,
  email,
  message,
}: Pick<DirectEmailPayload, "name" | "email" | "message">): string | null {
  if (name.trim().length < 2) {
    return "Please enter your name (at least 2 characters).";
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
    return "Please enter a valid email address.";
  }
  if (message.trim().length < 10) {
    return "Please include a brief description (at least 10 characters).";
  }
  return null;
}

export function buildDirectEmailLinks({
  name,
  email,
  topic,
  budget,
  message,
  sourceLabel,
}: DirectEmailPayload): DirectEmailLinks {
  const to = PROFILE.contacts.email.value;
  const subject = `[${sourceLabel}] ${topic} — ${name.trim()}`;
  const body = [
    `Name: ${name.trim()}`,
    `Email: ${email.trim()}`,
    `Topic: ${topic}`,
    ...(budget ? [`Budget: ${budget}`] : []),
    "",
    message.trim(),
  ].join("\n");

  const gmailUrl =
    `https://mail.google.com/mail/?view=cm&fs=1` +
    `&to=${encodeURIComponent(to)}` +
    `&su=${encodeURIComponent(subject)}` +
    `&body=${encodeURIComponent(body)}`;

  const mailtoUrl =
    `mailto:${encodeURIComponent(to)}` +
    `?subject=${encodeURIComponent(subject)}` +
    `&body=${encodeURIComponent(body)}`;

  return { gmailUrl, mailtoUrl };
}
