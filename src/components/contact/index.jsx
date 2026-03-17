import { useRef, useState } from "react"
import emailjs from "@emailjs/browser"
import { FaEnvelope, FaMapMarkerAlt, FaBriefcase, FaPaperPlane } from "react-icons/fa"
import "./index.css"

const SERVICE_ID  = "YOUR_SERVICE_ID"
const TEMPLATE_ID = "YOUR_TEMPLATE_ID"
const PUBLIC_KEY  = "YOUR_PUBLIC_KEY"

function Contact() {
  const formRef = useRef()
  const [status, setStatus] = useState("idle") 
  const [errors, setErrors] = useState({})

  const validate = (data) => {
    const e = {}
    if (!data.from_name.trim())  e.from_name  = "Name is required"
    if (!data.from_email.trim()) e.from_email = "Email is required"
    else if (!/\S+@\S+\.\S+/.test(data.from_email)) e.from_email = "Enter a valid email"
    if (!data.subject.trim())    e.subject    = "Subject is required"
    if (!data.message.trim())    e.message    = "Message is required"
    return e
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    const formData = Object.fromEntries(new FormData(formRef.current))
    const errs = validate(formData)
    if (Object.keys(errs).length) { setErrors(errs); return }

    setErrors({})
    setStatus("sending")

    try {
      await emailjs.sendForm(SERVICE_ID, TEMPLATE_ID, formRef.current, PUBLIC_KEY)
      setStatus("success")
      formRef.current.reset()
    } catch (err) {
      console.error(err)
      setStatus("error")
    }
  }

  return (
    <section className="cf-section" id="contact">
      <div className="cf-header">
        <p className="cf-label">// get in touch</p>
        <h2 className="cf-heading">Contact Me</h2>
        <p className="cf-sub">Have a project in mind or an opportunity? Let's talk.</p>
      </div>

      <div className="cf-layout">
        {/* ── Left info panel ── */}
        <div className="cf-info">
          <div className="cf-info-card">
            <div className="cf-info-icon ci-blue"><FaEnvelope /></div>
            <div>
              <p className="cf-info-label">email</p>
              <p className="cf-info-value">abishekabi.m.sc@gmail.com</p>
            </div>
          </div>
          <div className="cf-info-card">
            <div className="cf-info-icon ci-green"><FaMapMarkerAlt /></div>
            <div>
              <p className="cf-info-label">location</p>
              <p className="cf-info-value">Tamil Nadu, India</p>
            </div>
          </div>
          <div className="cf-info-card">
            <div className="cf-info-icon ci-purple"><FaBriefcase /></div>
            <div>
              <p className="cf-info-label">open to</p>
              <p className="cf-info-value">Full-time &amp; Freelance</p>
            </div>
          </div>
          <div className="cf-avail">
            <span className="cf-dot" />
            Available for new opportunities
          </div>
        </div>

        {/* ── Right form ── */}
        <div className="cf-form-card">
          {status === "success" ? (
            <div className="cf-success">
              <span className="cf-success-icon">🎉</span>
              <h3 className="cf-success-title">Message sent!</h3>
              <p className="cf-success-sub">
                Thanks for reaching out, I'll reply within 24 hours.
              </p>
              <button className="cf-send-btn" onClick={() => setStatus("idle")}>
                Send another
              </button>
            </div>
          ) : (
            <form ref={formRef} onSubmit={handleSubmit} noValidate>
              <div className="cf-row">
                <div className="cf-field">
                  <label className="cf-field-label">name *</label>
                  <input
                    type="text"
                    name="from_name"
                    className={`cf-input ${errors.from_name ? "cf-input-err" : ""}`}
                    placeholder="Your name"
                  />
                  {errors.from_name && <span className="cf-err-msg">{errors.from_name}</span>}
                </div>
                <div className="cf-field">
                  <label className="cf-field-label">email *</label>
                  <input
                    type="email"
                    name="from_email"
                    className={`cf-input ${errors.from_email ? "cf-input-err" : ""}`}
                    placeholder="your@email.com"
                  />
                  {errors.from_email && <span className="cf-err-msg">{errors.from_email}</span>}
                </div>
              </div>

              <div className="cf-field">
                <label className="cf-field-label">subject *</label>
                <input
                  type="text"
                  name="subject"
                  className={`cf-input ${errors.subject ? "cf-input-err" : ""}`}
                  placeholder="What's this about?"
                />
                {errors.subject && <span className="cf-err-msg">{errors.subject}</span>}
              </div>

              <div className="cf-field">
                <label className="cf-field-label">message *</label>
                <textarea
                  name="message"
                  className={`cf-textarea ${errors.message ? "cf-input-err" : ""}`}
                  placeholder="Tell me about your project or opportunity..."
                  rows={5}
                />
                {errors.message && <span className="cf-err-msg">{errors.message}</span>}
              </div>

              {status === "error" && (
                <p className="cf-send-error">
                  Something went wrong. Please email me directly at abishekabi.m.sc@gmail.com
                </p>
              )}

              <button
                type="submit"
                className="cf-send-btn"
                disabled={status === "sending"}
              >
                {status === "sending" ? "Sending…" : <><FaPaperPlane size={13} /> Send Message</>}
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  )
}

export default Contact