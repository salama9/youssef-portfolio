import { Target, CheckCircle } from 'lucide-react';

const careerCategories = [
  {
    title: 'Biotechnology & Biomedical',
    roles: [
      'Biotechnology Research Assistant',
      'Molecular Biologist',
      'NGS / Genomics Analyst',
      'Bioinformatics Analyst',
      'Laboratory Scientist',
      'Clinical Research Assistant',
    ],
  },
  {
    title: 'Diagnostics, Quality & Regulatory',
    roles: [
      'Quality Control (QC) Analyst',
      'Quality Assurance (QA) Associate',
      'Regulatory Affairs Assistant',
      'Laboratory Compliance Officer',
    ],
  },
  {
    title: 'Environmental & Sustainability',
    roles: [
      'Environmental Consultant',
      'Environmental Impact Assessment Assistant',
      'Water Quality Analyst',
      'Sustainability Analyst',
    ],
  },
  {
    title: 'Research & Academic',
    roles: [
      'Environmental Research Assistant',
      'Teaching Assistant',
      'Scientific Content Specialist',
      'Technical Writer',
    ],
  },
];

const CareerInterestsSection = () => {
  return (
    <section className="py-20 bg-section-alt">
      <div className="section-container">
        <div className="text-center mb-12">
          <div className="flex items-center justify-center gap-2 mb-4">
            <Target className="h-6 w-6 text-accent" />
            <h2 className="section-title mb-0">Career Interests</h2>
          </div>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            I am actively seeking opportunities in the following areas where I can apply my 
            expertise in biotechnology, molecular biology, and bioinformatics.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
          {careerCategories.map((category, index) => (
            <div
              key={index}
              className="bg-card rounded-xl p-6 shadow-sm border border-border"
            >
              <h3 className="text-lg font-semibold text-primary mb-4 pb-2 border-b border-border">
                {category.title}
              </h3>
              <ul className="space-y-3">
                {category.roles.map((role, rIndex) => (
                  <li key={rIndex} className="flex items-start gap-2">
                    <CheckCircle className="h-4 w-4 text-accent mt-0.5 flex-shrink-0" />
                    <span className="text-sm text-foreground">{role}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CareerInterestsSection;