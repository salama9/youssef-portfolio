import { Briefcase, Calendar, MapPin } from 'lucide-react';

const experiences = [
  {
    title: 'Intern – Molecular Diagnostics',
    organization: 'Colours Medical Labs (CML)',
    period: 'October 2024 – February 2025',
    highlights: [
      'Selected among 1,700+ applicants for a competitive molecular diagnostics internship',
      'Performed DNA/RNA extraction and quantification using Nanodrop and Qubit with ≥98% purity',
      'Executed PCR/qPCR analysis, troubleshooting, and result validation',
      'Conducted Sanger sequencing and applied NGS workflows (library preparation, quality control, data analysis)',
    ],
  },
  {
    title: 'Intern – Medical Molecular Genetics',
    organization: 'Generations Genetics Labs',
    period: 'September 2024',
    highlights: [
      'Completed intensive training in medical molecular genetics',
      'Covered next-generation sequencing (NGS), preimplantation genetic testing for aneuploidy (PGT-A)',
      'Learned strip assay interpretation, cytogenetic karyotyping, and genetic counseling',
    ],
  },
  {
    title: 'Research Trainee – Flow Cytometry',
    organization: 'Microanalytical Center, Cairo University',
    period: 'June 2025',
    highlights: [
      'Operated and calibrated flow cytometer for immune cell profiling in murine schistosomiasis models',
      'Conducted multi-parametric data acquisition and analysis using FlowJo, R, and GraphPad Prism',
      'Evaluated surface markers, transcription factors, and cytokine production profiles',
    ],
  },
  {
    title: 'Research Trainee – Animal House',
    organization: 'Theodor Bilharz Research Institute',
    period: 'March 2025',
    highlights: [
      'Conducted in vivo experiments for graduation project',
      'Performed murine injections, treatment administration, and sample collection',
      'Ensured ethical compliance and biosafety while maintaining reproducibility of immunological assays',
    ],
  },
  {
    title: 'Trainee – Parasitology & Pharmacology',
    organization: 'Theodor Bilharz Research Institute',
    period: 'August 2024',
    highlights: [
      'Applied parasitology, pharmacology, malacology, and histopathology techniques',
      'Research focused on schistosomiasis and related diseases',
    ],
  },
  {
    title: 'Trainee – Biotechnology Techniques Program',
    organization: 'AGERI (Agricultural Genetic Engineering Research Institute)',
    period: 'May 2023',
    highlights: [
      'Performed DNA and protein extraction, agarose gel electrophoresis',
      'Executed ELISA and SDS-PAGE for molecular and proteomic applications',
    ],
  },
];

const ExperienceSection = () => {
  return (
    <section id="experience" className="py-20 bg-background">
      <div className="section-container">
        <h2 className="section-title text-center">Internships & Training</h2>

        <div className="max-w-4xl mx-auto">
          <div className="relative">
            {/* Timeline Line */}
            <div className="absolute left-0 md:left-1/2 top-0 bottom-0 w-px bg-border md:-translate-x-1/2" />

            {experiences.map((exp, index) => (
              <div
                key={index}
                className={`relative mb-8 last:mb-0 ${
                  index % 2 === 0 ? 'md:pr-8 md:text-right md:mr-auto md:w-1/2' : 'md:pl-8 md:ml-auto md:w-1/2'
                }`}
              >
                {/* Timeline Dot */}
                <div
                  className={`absolute w-4 h-4 bg-primary rounded-full top-6 ${
                    index % 2 === 0 ? 'left-0 md:left-auto md:-right-2' : 'left-0 md:-left-2'
                  } -translate-x-1/2 md:translate-x-0 z-10`}
                />

                {/* Card */}
                <div className="ml-6 md:ml-0 bg-card rounded-xl p-6 shadow-sm border border-border card-hover">
                  <div className={`flex items-center gap-2 mb-2 ${index % 2 === 0 ? 'md:justify-end' : ''}`}>
                    <Briefcase className="h-4 w-4 text-primary" />
                    <span className="text-sm font-medium text-primary">{exp.organization}</span>
                  </div>
                  <h3 className="text-lg font-semibold text-foreground mb-2">{exp.title}</h3>
                  <div className={`flex items-center gap-2 text-sm text-muted-foreground mb-4 ${index % 2 === 0 ? 'md:justify-end' : ''}`}>
                    <Calendar className="h-4 w-4" />
                    <span>{exp.period}</span>
                  </div>
                  <ul className={`space-y-2 ${index % 2 === 0 ? 'md:text-right' : ''}`}>
                    {exp.highlights.map((highlight, hIndex) => (
                      <li key={hIndex} className="text-sm text-muted-foreground leading-relaxed">
                        {highlight}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ExperienceSection;