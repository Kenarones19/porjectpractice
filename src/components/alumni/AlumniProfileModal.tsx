// src/components/alumni/AlumniProfileModal.tsx
import React from 'react';
import { Alumni } from '../../types';
import { X, Mail, Phone, Building, Briefcase, MapPin, Award, GraduationCap, ExternalLink } from 'lucide-react';

// Props interface for the AlumniProfileModal component
interface AlumniProfileModalProps {
  alumni: Alumni | null;
  onClose: () => void;
}

// AlumniProfileModal component displays detailed information about a selected alumni
const AlumniProfileModal: React.FC<AlumniProfileModalProps> = ({ alumni, onClose }) => {
  // If no alumni is selected, don't render anything
  if (!alumni) return null;

  return (
    <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4 animate-fade-in">
      <div 
        className="relative bg-white rounded-xl shadow-xl max-w-3xl w-full max-h-[90vh] overflow-y-auto animate-slide-up"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close button */}
        <button
          className="absolute top-4 right-4 text-neutral-500 hover:text-neutral-800 z-10"
          onClick={onClose}
        >
          <X className="h-6 w-6" />
        </button>

        {/* Header with profile image and basic info */}
        <div className="relative h-48 sm:h-64 bg-primary-700">
          <img 
            src={alumni.profileImage || 'https://images.pexels.com/photos/1462630/pexels-photo-1462630.jpeg?auto=compress&cs=tinysrgb&w=600'} 
            alt={`${alumni.firstName} ${alumni.lastName}`}
            className="w-full h-full object-cover object-center opacity-50"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent"></div>
          
          <div className="absolute bottom-4 left-4 text-white">
            <div className="text-sm font-medium">
              {alumni.batch || `Batch ${alumni.graduationYear}`}
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold">
              {alumni.firstName} {alumni.lastName}
            </h2>
            {alumni.currentOccupation && (
              <p className="text-neutral-200 mt-1">{alumni.currentOccupation}</p>
            )}
          </div>
        </div>

        {/* Content */}
        <div className="p-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Left column - Contact and basic details */}
            <div className="md:col-span-1 space-y-6">
              {/* Contact information */}
              <div className="bg-neutral-50 rounded-lg p-4 space-y-3">
                <h3 className="font-semibold text-neutral-800">Contact Information</h3>
                
                {alumni.email && (
                  <div className="flex items-start">
                    <Mail className="h-5 w-5 text-neutral-500 mr-2 mt-0.5" />
                    <div>
                      <a href={`mailto:${alumni.email}`} className="text-primary-600 hover:underline">
                        {alumni.email}
                      </a>
                    </div>
                  </div>
                )}
                
                {alumni.phone && (
                  <div className="flex items-start">
                    <Phone className="h-5 w-5 text-neutral-500 mr-2 mt-0.5" />
                    <div>
                      <a href={`tel:${alumni.phone}`} className="text-primary-600 hover:underline">
                        {alumni.phone}
                      </a>
                    </div>
                  </div>
                )}
                
                {alumni.address && (
                  <div className="flex items-start">
                    <MapPin className="h-5 w-5 text-neutral-500 mr-2 mt-0.5" />
                    <div>
                      <span className="text-neutral-700">{alumni.address}</span>
                    </div>
                  </div>
                )}
              </div>

              {/* Professional information */}
              {(alumni.currentOccupation || alumni.company) && (
                <div className="bg-neutral-50 rounded-lg p-4 space-y-3">
                  <h3 className="font-semibold text-neutral-800">Professional Information</h3>
                  
                  {alumni.currentOccupation && (
                    <div className="flex items-start">
                      <Briefcase className="h-5 w-5 text-neutral-500 mr-2 mt-0.5" />
                      <div>
                        <span className="text-neutral-700">{alumni.currentOccupation}</span>
                      </div>
                    </div>
                  )}
                  
                  {alumni.company && (
                    <div className="flex items-start">
                      <Building className="h-5 w-5 text-neutral-500 mr-2 mt-0.5" />
                      <div>
                        <span className="text-neutral-700">{alumni.company}</span>
                      </div>
                    </div>
                  )}
                </div>
              )}

              {/* Social links */}
              {alumni.socialLinks && Object.values(alumni.socialLinks).some(link => !!link) && (
                <div className="bg-neutral-50 rounded-lg p-4 space-y-3">
                  <h3 className="font-semibold text-neutral-800">Connect</h3>
                  
                  <div className="flex flex-wrap gap-2">
                    {alumni.socialLinks.facebook && (
                      <a 
                        href={alumni.socialLinks.facebook}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-outline !px-3 !py-1.5 text-sm"
                      >
                        Facebook
                      </a>
                    )}
                    
                    {alumni.socialLinks.linkedin && (
                      <a 
                        href={alumni.socialLinks.linkedin}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-outline !px-3 !py-1.5 text-sm"
                      >
                        LinkedIn
                      </a>
                    )}
                    
                    {alumni.socialLinks.twitter && (
                      <a 
                        href={alumni.socialLinks.twitter}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-outline !px-3 !py-1.5 text-sm"
                      >
                        Twitter
                      </a>
                    )}
                    
                    {alumni.socialLinks.instagram && (
                      <a 
                        href={alumni.socialLinks.instagram}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-outline !px-3 !py-1.5 text-sm"
                      >
                        Instagram
                      </a>
                    )}
                    
                    {alumni.socialLinks.website && (
                      <a 
                        href={alumni.socialLinks.website}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-outline !px-3 !py-1.5 text-sm flex items-center"
                      >
                        Website
                        <ExternalLink className="ml-1 h-3 w-3" />
                      </a>
                    )}
                  </div>
                </div>
              )}
            </div>

            {/* Right column - Bio, achievements, education */}
            <div className="md:col-span-2 space-y-6">
              {/* Bio */}
              {alumni.bio && (
                <div>
                  <h3 className="font-semibold text-neutral-800 mb-2">About</h3>
                  <p className="text-neutral-700">
                    {alumni.bio}
                  </p>
                </div>
              )}

              {/* Education */}
              {alumni.education && alumni.education.length > 0 && (
                <div>
                  <h3 className="font-semibold text-neutral-800 mb-3">Education</h3>
                  
                  <div className="space-y-4">
                    {alumni.education.map((edu) => (
                      <div key={edu.id} className="flex items-start">
                        <GraduationCap className="h-5 w-5 text-neutral-500 mr-3 mt-0.5" />
                        <div>
                          <div className="font-medium text-neutral-800">{edu.institution}</div>
                          <div className="text-neutral-600">
                            {edu.degree} in {edu.fieldOfStudy}
                          </div>
                          <div className="text-sm text-neutral-500">
                            {edu.startYear} - {edu.isOngoing ? 'Present' : edu.endYear}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Achievements */}
              {alumni.achievements && alumni.achievements.length > 0 && (
                <div>
                  <h3 className="font-semibold text-neutral-800 mb-3">Achievements</h3>
                  
                  <div className="space-y-4">
                    {alumni.achievements.map((achievement) => (
                      <div key={achievement.id} className="flex items-start">
                        <Award className="h-5 w-5 text-neutral-500 mr-3 mt-0.5" />
                        <div>
                          <div className="font-medium text-neutral-800">{achievement.title}</div>
                          <div className="text-neutral-600">{achievement.description}</div>
                          {achievement.year && (
                            <div className="text-sm text-neutral-500">{achievement.year}</div>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Footer with actions */}
        <div className="px-6 py-4 bg-neutral-50 rounded-b-xl border-t border-neutral-200">
          <div className="flex justify-between items-center">
            <button
              className="text-neutral-600 hover:text-neutral-800"
              onClick={onClose}
            >
              Close
            </button>
            
            <div className="flex space-x-3">
              {alumni.email && (
                <a 
                  href={`mailto:${alumni.email}`}
                  className="btn-primary"
                >
                  Contact
                </a>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AlumniProfileModal;