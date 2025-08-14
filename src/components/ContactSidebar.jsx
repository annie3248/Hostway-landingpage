import {
  Phone,
  Mail,
  Facebook,
  Twitter,
  Instagram,
  Linkedin,
} from "lucide-react";

export default function ContactSidebar({ contactInfo }) {
  return (
    <div className="bg-[#FCFCF8] rounded-lg p-6 border-2 border-[#f4c430]">
      <h3 className="text-xl font-bold mb-6">CONTACT</h3>
      <div className="space-y-4">
        <div className="flex items-center gap-3">
          <Mail className="h-5 w-5 text-gray-600" />
          <span className="text-sm">{contactInfo.email}</span>
        </div>
        <div className="flex items-center gap-3">
          <Phone className="h-5 w-5 text-gray-600" />
          <span className="text-sm">{contactInfo.phone}</span>
        </div>
        <div className="flex items-center gap-4 pt-4">
          {contactInfo.socialMedia.facebook && (
            <a
              href={contactInfo.socialMedia.facebook}
              className="text-gray-600 hover:text-[#f4c430]"
            >
              <Facebook className="h-5 w-5" />
            </a>
          )}
          {contactInfo.socialMedia.twitter && (
            <a
              href={contactInfo.socialMedia.twitter}
              className="text-gray-600 hover:text-[#f4c430]"
            >
              <Twitter className="h-5 w-5" />
            </a>
          )}
          {contactInfo.socialMedia.instagram && (
            <a
              href={contactInfo.socialMedia.instagram}
              className="text-gray-600 hover:text-[#f4c430]"
            >
              <Instagram className="h-5 w-5" />
            </a>
          )}
          {contactInfo.socialMedia.linkedin && (
            <a
              href={contactInfo.socialMedia.linkedin}
              className="text-gray-600 hover:text-[#f4c430]"
            >
              <Linkedin className="h-5 w-5" />
            </a>
          )}
        </div>
      </div>
    </div>
  );
}
