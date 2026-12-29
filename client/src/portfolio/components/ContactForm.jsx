import { useState } from "react";
import { ArrowUpRight, Send } from "lucide-react";
import { z } from "zod";
import { profile } from "../../data/profile.js";

const contactSchema = z.object({
  name: z.string().trim().min(2, "Please enter your name."),
  email: z.string().trim().email("Enter a valid email address."),
  message: z.string().trim().min(12, "Add a little more detail (12 characters minimum)."),
});

const emptyForm = { name: "", email: "", message: "" };

export default function ContactForm() {
  const [values, setValues] = useState(emptyForm);
  const [errors, setErrors] = useState({});
  const [feedback, setFeedback] = useState("");

  const updateField = (event) => {
    const { name, value } = event.target;
    setValues((current) => ({ ...current, [name]: value }));
    setErrors((current) => ({ ...current, [name]: undefined }));
    setFeedback("");
  };

  const submitForm = (event) => {
    event.preventDefault();
    const parsed = contactSchema.safeParse(values);
    if (!parsed.success) {
      const nextErrors = {};
      for (const issue of parsed.error.issues) {
        const key = issue.path[0];
        if (typeof key === "string" && !nextErrors[key]) nextErrors[key] = issue.message;
      }
      setErrors(nextErrors);
      setFeedback("Check the highlighted fields and try again.");
      return;
    }

    const subject = encodeURIComponent(`Portfolio message from ${parsed.data.name}`);
    const body = encodeURIComponent(
      `${parsed.data.message}\n\nReply to: ${parsed.data.email}`,
    );
    setFeedback("Your email app should open with a ready-to-send draft.");
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
  };

  return (
    <div className="contact-content">
      <div className="contact-links">
        <a href={`mailto:${profile.email}`}><span>Email</span><b>{profile.email}</b><ArrowUpRight size={16} /></a>
        <a href={profile.links.linkedin} target="_blank" rel="noreferrer"><span>LinkedIn</span><b>Connect professionally</b><ArrowUpRight size={16} /></a>
        <a href={profile.links.github} target="_blank" rel="noreferrer"><span>GitHub</span><b>Explore my work</b><ArrowUpRight size={16} /></a>
      </div>
      <form className="contact-form" onSubmit={submitForm} noValidate>
        <label>
          <span>Your name</span>
          <input name="name" autoComplete="name" value={values.name} onChange={updateField} aria-invalid={Boolean(errors.name)} aria-describedby={errors.name ? "contact-name-error" : undefined} />
          {errors.name && <small id="contact-name-error" className="field-error">{errors.name}</small>}
        </label>
        <label>
          <span>Email address</span>
          <input name="email" type="email" autoComplete="email" value={values.email} onChange={updateField} aria-invalid={Boolean(errors.email)} aria-describedby={errors.email ? "contact-email-error" : undefined} />
          {errors.email && <small id="contact-email-error" className="field-error">{errors.email}</small>}
        </label>
        <label>
          <span>What’s on your mind?</span>
          <textarea name="message" rows="3" value={values.message} onChange={updateField} aria-invalid={Boolean(errors.message)} aria-describedby={errors.message ? "contact-message-error" : undefined} />
          {errors.message && <small id="contact-message-error" className="field-error">{errors.message}</small>}
        </label>
        <button className="primary-action" type="submit">Prepare email <Send size={15} /></button>
        {feedback && <p className="form-feedback" role="status">{feedback}</p>}
      </form>
    </div>
  );
}
