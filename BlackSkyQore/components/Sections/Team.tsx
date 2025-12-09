import React, { useEffect, useState } from 'react';
import SectionWrapper from '../UI/SectionWrapper';
import { TEAM } from '../../constants';
import { Linkedin } from 'lucide-react';
import { supabase } from '../../lib/supabaseClient';
import { getAssetUrl } from '../../utils/assets';
import { TeamMember } from '../../types';

const Team: React.FC = () => {
  const [members, setMembers] = useState<TeamMember[]>(TEAM);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchTeam = async () => {
      try {
        const { data, error } = await supabase
          .from('team_members')
          .select('*')
          .order('display_order', { ascending: true });

        if (error) {
          console.warn('Error fetching team from Supabase, using fallback:', error.message);
          setMembers(TEAM);
        } else if (data && data.length > 0) {
          // Map database columns to TeamMember interface
          const dbMembers: TeamMember[] = data.map((m: any) => ({
            name: m.name,
            role: m.role,
            bio: m.bio,
            // If image_path is a full URL, use it. Otherwise treat it as a storage path.
            // We provide a generic fallback if the image fails to load.
            image: m.image_path.startsWith('http') 
              ? m.image_path 
              : getAssetUrl(m.image_path, 'https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&q=80&w=400'),
            linkedin: m.linkedin_url
          }));
          setMembers(dbMembers);
        } else {
          // Table exists but is empty
          setMembers(TEAM);
        }
      } catch (err) {
        console.error('Unexpected error fetching team:', err);
        setMembers(TEAM);
      } finally {
        setLoading(false);
      }
    };

    fetchTeam();
  }, []);

  return (
    <SectionWrapper id="team" className="bg-white dark:bg-bsq-midnight">
      <div className="text-center max-w-3xl mx-auto mb-16">
        <h2 className="text-sm font-bold tracking-widest text-bsq-blue uppercase mb-3">Leadership</h2>
        <h3 className="text-3xl md:text-4xl font-display font-bold text-bsq-midnight dark:text-white mb-4">
          Meet The Visionaries
        </h3>
        <p className="text-bsq-slate dark:text-bsq-pearl">
          Our diverse team of experts combines decades of experience in technology, finance, and social impact to drive BSQ's global mission.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        {members.map((member, index) => (
          <div key={index} className="group relative">
            <div className="relative overflow-hidden rounded-xl bg-bsq-cloud dark:bg-white/5 border border-bsq-pearl dark:border-white/10 aspect-[4/5]">
              <img 
                src={member.image} 
                alt={member.name} 
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110 filter grayscale group-hover:grayscale-0"
                onError={(e) => {
                  // Fallback if image fails to load
                  (e.target as HTMLImageElement).src = 'https://images.unsplash.com/photo-1633332755192-727a05c4013d?w=400&auto=format&fit=crop&q=60';
                }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-bsq-midnight/90 via-bsq-midnight/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6">
                <p className="text-white text-sm leading-relaxed translate-y-4 group-hover:translate-y-0 transition-transform duration-300 delay-100">
                  {member.bio}
                </p>
                {member.linkedin && (
                  <a href={member.linkedin} target="_blank" rel="noopener noreferrer" className="mt-4 inline-flex items-center gap-2 text-bsq-sky hover:text-white transition-colors text-sm font-medium">
                    <Linkedin className="w-4 h-4" /> Connect
                  </a>
                )}
              </div>
            </div>
            <div className="mt-4 text-center">
              <h4 className="text-xl font-bold text-bsq-midnight dark:text-white">{member.name}</h4>
              <p className="text-bsq-blue text-sm font-medium uppercase tracking-wide">{member.role}</p>
            </div>
          </div>
        ))}
      </div>
    </SectionWrapper>
  );
};

export default Team;