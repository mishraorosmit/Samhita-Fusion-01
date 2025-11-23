import React from 'react';
import { ArrowLeft, Mail, Phone, MapPin } from 'lucide-react';
import SocialGrid from './SocialGrid';

interface ContactPageProps {
  onBack: () => void;
}

const ContactPage: React.FC<ContactPageProps> = ({ onBack }) => {
  const team = [
    {
      name: 'Orosmit Mishra',
      role: 'Project Management',
      details: 'ITER SOA 1st Year AI & ML',
      color: 'bg-blue-100 text-blue-800'
    },
    {
      name: 'Abhinab Jena',
      role: 'UI/UX Designer',
      details: 'ITER SOA 1st Year AI & ML',
      color: 'bg-purple-100 text-purple-800'
    },
    {
      name: 'Smruti Nag',
      role: 'Project Presentation',
      details: 'ITER SOA 1st Year AI & ML',
      color: 'bg-pink-100 text-pink-800'
    },
    {
      name: 'Dhrubajyoti Mohapatra',
      role: 'Project Management',
      details: 'ITER SOA 1st Year AI & ML',
      color: 'bg-orange-100 text-orange-800'
    }
  ];

  return (
    <div className="min-h-screen bg-[var(--bg-primary)] text-[var(--text-main)] overflow-y-auto">
      {/* Navbar / Header */}
      <div className="bg-[var(--bg-secondary)] border-b border-[var(--border-color)] px-6 py-4 sticky top-0 z-50 flex items-center justify-between shadow-sm">
        <div className="flex items-center gap-4">
          <button 
            onClick={onBack}
            className="p-2 rounded-full hover:bg-[var(--bg-tertiary)] transition-colors text-[var(--text-muted)] hover:text-[var(--text-main)]"
          >
            <ArrowLeft size={24} />
          </button>
          <h1 className="text-xl font-bold">Contact & Team</h1>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-6 py-12 space-y-16">
        
        {/* Section 1: Contact Info */}
        <section className="bg-[var(--bg-secondary)] rounded-2xl p-8 md:p-12 shadow-[var(--card-shadow)] border border-[var(--border-color)]">
          <h2 className="text-3xl font-bold text-[var(--accent-deep)] mb-8 text-center">Get in Touch</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="flex flex-col items-center text-center p-6 rounded-xl hover:bg-[var(--bg-tertiary)] transition-colors">
              <div className="w-16 h-16 rounded-full bg-blue-50 flex items-center justify-center text-blue-500 mb-4 shadow-sm">
                <Mail size={32} />
              </div>
              <h3 className="font-semibold text-lg mb-1">Email Us</h3>
              <p className="text-[var(--text-muted)]">connect@samhitafusion.org</p>
            </div>
            
            <div className="flex flex-col items-center text-center p-6 rounded-xl hover:bg-[var(--bg-tertiary)] transition-colors">
              <div className="w-16 h-16 rounded-full bg-emerald-50 flex items-center justify-center text-emerald-500 mb-4 shadow-sm">
                <Phone size={32} />
              </div>
              <h3 className="font-semibold text-lg mb-1">Call Us</h3>
              <p className="text-[var(--text-muted)]">+91 80 4567 8900</p>
            </div>

            <div className="flex flex-col items-center text-center p-6 rounded-xl hover:bg-[var(--bg-tertiary)] transition-colors">
              <div className="w-16 h-16 rounded-full bg-orange-50 flex items-center justify-center text-orange-500 mb-4 shadow-sm">
                <MapPin size={32} />
              </div>
              <h3 className="font-semibold text-lg mb-1">Visit Us</h3>
              <p className="text-[var(--text-muted)]">Health Tech Park, Bangalore</p>
            </div>
          </div>
        </section>

        {/* Section 2: Developer Team */}
        <section>
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-[var(--text-main)]">Meet the Minds</h2>
            <p className="text-[var(--text-muted)] mt-2">The team behind Samhita Fusion</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {team.map((member, idx) => (
              <div key={idx} className="bg-[var(--bg-secondary)] rounded-xl overflow-hidden shadow-[var(--card-shadow)] border border-[var(--border-color)] hover:-translate-y-1 transition-transform duration-300">
                <div className={`h-2 ${member.color.split(' ')[0]}`}></div>
                <div className="p-6">
                  <div className={`w-12 h-12 rounded-lg ${member.color} flex items-center justify-center font-bold text-lg mb-4`}>
                    {member.name.split(' ').map(n => n[0]).join('')}
                  </div>
                  <h3 className="font-bold text-lg text-[var(--text-main)] mb-1">{member.name}</h3>
                  <div className={`inline-block px-2 py-0.5 rounded text-xs font-semibold mb-3 ${member.color}`}>
                    {member.role}
                  </div>
                  <p className="text-sm text-[var(--text-muted)] leading-relaxed">
                    {member.details}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Section 3: Social Grid */}
        <section className="flex flex-col items-center pt-8 border-t border-[var(--border-color)]">
          <h3 className="text-xl font-bold text-[var(--text-muted)] mb-8 tracking-wider uppercase">Connect Socially</h3>
          <SocialGrid />
        </section>

      </div>
    </div>
  );
};

export default ContactPage;
