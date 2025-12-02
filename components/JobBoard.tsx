import React, { useEffect, useState } from 'react';
import { storageService } from '../services/storageService';
import { Job } from '../types';
import { MapPin, Briefcase, Clock, Phone, Banknote } from 'lucide-react';

export const JobBoard: React.FC = () => {
  const [jobs, setJobs] = useState<Job[]>([]);

  useEffect(() => {
    setJobs(storageService.getJobs());
  }, []);

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold text-gray-800">Available Jobs</h2>
        <span className="text-sm text-gray-500 bg-gray-100 px-3 py-1 rounded-full">{jobs.length} Active Listings</span>
      </div>
      
      {jobs.length === 0 ? (
        <div className="text-center py-12 bg-white rounded-xl shadow-sm">
          <p className="text-gray-500">No jobs posted yet.</p>
        </div>
      ) : (
        <div className="grid gap-4">
          {jobs.map((job) => (
            <div key={job.id} className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
              <div className="flex justify-between items-start mb-2">
                <div>
                  <h3 className="text-lg font-bold text-blue-600">{job.title}</h3>
                  <p className="text-gray-900 font-medium">{job.company}</p>
                </div>
                <span className="text-xs text-gray-400">
                  {new Date(job.postedAt).toLocaleDateString()}
                </span>
              </div>
              
              <div className="flex flex-wrap items-center gap-4 text-sm text-gray-500 mb-4">
                <div className="flex items-center">
                  <MapPin className="w-4 h-4 mr-1 text-gray-400" />
                  {job.location}
                </div>
                {job.salary && (
                    <div className="flex items-center text-green-600 font-medium">
                    <Banknote className="w-4 h-4 mr-1" />
                    {job.salary}
                    </div>
                )}
                 {job.contactPhone && (
                    <div className="flex items-center text-blue-600">
                    <Phone className="w-4 h-4 mr-1" />
                    {job.contactPhone}
                    </div>
                )}
                <div className="flex items-center">
                  <Clock className="w-4 h-4 mr-1 text-gray-400" />
                  Full-time
                </div>
              </div>

              <div className="bg-gray-50 p-3 rounded-lg text-sm text-gray-600 mb-4 whitespace-pre-wrap">
                {job.description}
              </div>

              <button className="text-sm font-medium text-blue-600 hover:text-blue-800 flex items-center">
                <Briefcase className="w-4 h-4 mr-1" />
                Apply Now
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};