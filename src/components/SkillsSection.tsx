import { FlaskConical, Code, Brain, Languages } from 'lucide-react';

const skillCategories = [
  {
    title: 'Molecular Biology & Lab Techniques',
    icon: FlaskConical,
    skills: [
      'DNA/RNA Extraction',
      'PCR/qPCR',
      'Gel Electrophoresis',
      'ELISA',
      'Western Blot',
      'HPLC',
      'SDS-PAGE',
      'Flow Cytometry',
      'Sanger Sequencing',
      'NGS Library Preparation',
    ],
  },
  {
    title: 'Bioinformatics & Analysis',
    icon: Code,
    skills: [
      'RNA-Seq Analysis (FastQC, STAR, DESeq2)',
      'Molecular Docking (AutoDock, PyMOL)',
      'Sequence Alignment (BLAST, Clustal Omega)',
      'AlphaFold',
      'FlowJo',
      'GraphPad Prism',
    ],
  },
  {
    title: 'Programming & Software',
    icon: Code,
    skills: [
      'Python',
      'R',
      'ggplot2',
      'Seaborn',
      'Nanodrop',
      'Qubit',
      'UV-Vis Spectroscopy',
    ],
  },
  {
    title: 'Core Competencies',
    icon: Brain,
    skills: [
      'Scientific Writing & Publication',
      'Research Project Management',
      'Data Analysis & Visualization',
      'Cross-Functional Team Leadership',
      'Problem-Solving',
      'Critical Thinking',
    ],
  },
];

const languages = [
  { name: 'Arabic', level: 'Native', percentage: 100 },
  { name: 'English', level: 'B2 (Fluent)', percentage: 80 },
  { name: 'Italian', level: 'A2 (Elementary)', percentage: 30 },
];

const SkillsSection = () => {
  return (
    <section id="skills" className="py-20 bg-section-alt">
      <div className="section-container">
        <h2 className="section-title text-center">Skills & Competencies</h2>

        <div className="grid md:grid-cols-2 gap-6 max-w-5xl mx-auto mb-12">
          {skillCategories.map((category, index) => (
            <div
              key={index}
              className="bg-card rounded-xl p-6 shadow-sm border border-border card-hover"
            >
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
                  <category.icon className="h-5 w-5 text-primary" />
                </div>
                <h3 className="text-lg font-semibold text-foreground">{category.title}</h3>
              </div>
              <div className="flex flex-wrap gap-2">
                {category.skills.map((skill, sIndex) => (
                  <span
                    key={sIndex}
                    className="px-3 py-1.5 bg-secondary text-secondary-foreground text-sm rounded-md font-medium"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Languages */}
        <div className="max-w-xl mx-auto">
          <div className="bg-card rounded-xl p-6 shadow-sm border border-border">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 bg-accent/10 rounded-lg flex items-center justify-center">
                <Languages className="h-5 w-5 text-accent" />
              </div>
              <h3 className="text-lg font-semibold text-foreground">Language Proficiency</h3>
            </div>
            <div className="space-y-4">
              {languages.map((lang, index) => (
                <div key={index}>
                  <div className="flex justify-between mb-1">
                    <span className="text-sm font-medium text-foreground">{lang.name}</span>
                    <span className="text-sm text-muted-foreground">{lang.level}</span>
                  </div>
                  <div className="h-2 bg-secondary rounded-full overflow-hidden">
                    <div
                      className="h-full bg-primary rounded-full transition-all duration-500"
                      style={{ width: `${lang.percentage}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SkillsSection;