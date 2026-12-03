"use client"

import { useEffect, useState } from "react"
import { ArrowUpRight, Check, Copy, Linkedin, Mail, MapPin, MessageCircle } from "lucide-react"

const EMAIL = "yugiindra40@gmail.com"

function formatWib() {
  return new Intl.DateTimeFormat("id-ID", {
    timeZone: "Asia/Jakarta",
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  }).format(new Date())
}

export function Footer() {
  const [copied, setCopied] = useState(false)
  const [wibTime, setWibTime] = useState<string>("")

  useEffect(() => {
    setWibTime(formatWib())
    const id = setInterval(() => setWibTime(formatWib()), 30000)
    return () => clearInterval(id)
  }, [])

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      window.location.href = `mailto:${EMAIL}`
    }
  }

  return (
    <footer id="contact" className="site-footer">
      <div className="contact-band">
        <div className="contact-copy">
          <p className="contact-status">
            <span className="status-dot" aria-hidden="true" /> Siap bergabung segera
            {wibTime ? ` · ${wibTime} WIB` : ""}
          </p>
          <h2 className="contact-title">
            Sedang mencari kandidat untuk tim Anda? <em>Hubungi saya langsung.</em>
          </h2>
          <p className="contact-location">
            <MapPin size={15} strokeWidth={1.75} aria-hidden="true" /> Cibinong, Kabupaten Bogor, Jawa Barat
          </p>
          <div className="contact-actions">
            <a href={`mailto:${EMAIL}`} className="btn btn-primary">
              <Mail size={16} strokeWidth={1.75} aria-hidden="true" /> Kirim Email
            </a>
            <button type="button" onClick={copyEmail} className="btn btn-secondary">
              {copied ? <Check size={16} strokeWidth={1.75} aria-hidden="true" /> : <Copy size={16} strokeWidth={1.75} aria-hidden="true" />}
              {copied ? "Email disalin" : EMAIL}
            </button>
          </div>
        </div>

        <ul className="contact-list">
          <li>
            <a href="https://wa.me/6289629749277" target="_blank" rel="noopener noreferrer" className="contact-row">
              <MessageCircle size={18} strokeWidth={1.75} className="contact-row-icon" aria-hidden="true" />
              <span className="contact-row-text">
                <strong>WhatsApp</strong>
                <span>Chat langsung</span>
              </span>
              <ArrowUpRight size={16} strokeWidth={1.75} className="contact-row-arrow" aria-hidden="true" />
            </a>
          </li>
          <li>
            <a href="https://www.linkedin.com/in/yugind/" target="_blank" rel="noopener noreferrer" className="contact-row">
              <Linkedin size={18} strokeWidth={1.75} className="contact-row-icon" aria-hidden="true" />
              <span className="contact-row-text">
                <strong>LinkedIn</strong>
                <span>linkedin.com/in/yugind</span>
              </span>
              <ArrowUpRight size={16} strokeWidth={1.75} className="contact-row-arrow" aria-hidden="true" />
            </a>
          </li>
        </ul>
      </div>

      <div className="footer-bottom">
        <span>Dossier · S1 Teknik Informatika, Universitas Gunadarma</span>
        <span>© 2026 Yugi Indra Prakasa</span>
      </div>
    </footer>
  )
}
