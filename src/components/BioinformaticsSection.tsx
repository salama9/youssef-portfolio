import { Database, Code2, FlaskConical, Microscope, BookOpen, Dna, BarChart3, Server } from 'lucide-react';

const educationAndTraining = [
  {
    title: 'University Bioinformatics Coursework',
    institution: 'October University for Modern Sciences and Arts (MSA)',
    focus: 'Fundamentals of bioinformatics, sequence analysis, and computational approaches to biological data interpretation',
  },
  {
    title: 'RNA-Seq Analysis & Transcriptomics',
    institution: 'Practical Training / Research Project',
    focus: 'Gene expression analysis using DESeq2, data normalization, differential expression analysis, and visualization techniques',
  },
  {
    title: 'Structural Bioinformatics & Molecular Docking',
    institution: 'Research Project Training',
    focus: 'Protein structure prediction using AlphaFold, molecular docking with AutoDock, ligand-receptor interaction analysis',
  },
];

const programmingSkills = [
  {
    category: 'Programming Languages',
    icon: Code2,
    skills: ['R', 'Python', 'Linux Command-Line'],
  },
  {
    category: 'Data Analysis',
    icon: BarChart3,
    skills: [
      'Gene Expression Analysis',
      'Data Cleaning & Preprocessing',
      'Statistical Analysis',
      'Data Visualization (ggplot2, Seaborn)',
      'Differential Expression Analysis',
    ],
  },
  {
    category: 'Bioinformatics Databases & Tools',
    icon: Database,
    skills: [
      'ENSEMBL Database',
      'ZINC Database',
      'NCBI / GEO Datasets',
      'AlphaFold',
      'AutoDock / AGFR',
      'PyMOL',
      'DESeq2',
      'FastQC',
    ],
  },
];

const project = {
  title: 'Targeting Adaptive Immunity and Neuroinflammation in Elderly MS: A Structural Bioinformatics Approach',
  objective: 'Investigate how aging influences peripheral immune responses in EAE (Experimental Autoimmune Encephalomyelitis), a standard mouse model for multiple sclerosis, through transcriptomic analysis and computational drug discovery.',
  role: 'Contributed to RNA-seq data analysis, differential gene expression identification, protein structure modeling, and molecular docking experiments.',
  tools: ['R', 'DESeq2', 'AlphaFold', 'AutoDock', 'PyMOL', 'Linux', 'ENSEMBL', 'ZINC Database'],
  dataType: 'RNA sequencing data from GSE227650 dataset; transcriptomic profiles from splenocytes of young (8 weeks) and aged (40 weeks) mice',
  outcomes: [
    'Identified differentially expressed genes (DEGs) associated with T and B cell functions in aging',
    'Performed variance-stabilizing transformation and created heatmaps of top 50 DEGs',
    'Modeled protein structure of GM12818 using AlphaFold',
    'Docked 140 ligands from ZINC database; identified ZINC1640162 as best candidate (-7.9 kcal/mol)',
    'Established computational pipeline for DEG-to-drug-target analysis',
  ],
};

const analyticalCapabilities = [
  {
    title: 'Computational Data Analysis',
    description: 'Ability to preprocess, normalize, and analyze large-scale biological datasets including RNA-seq data using established bioinformatics workflows.',
  },
  {
    title: 'Gene-Level & Pathway Interpretation',
    description: 'Experience in identifying differentially expressed genes and interpreting their biological significance in disease contexts.',
  },
  {
    title: 'Structural Bioinformatics',
    description: 'Practical experience with protein structure prediction and molecular docking to evaluate ligand-receptor interactions for drug discovery.',
  },
  {
    title: 'Data-to-Insight Translation',
    description: 'Capable of translating raw computational outputs into meaningful biological conclusions and actionable research insights.',
  },
];

const BioinformaticsSection = () => {
  return (
    <section id="bioinformatics" className="py-20 bg-section-alt">
      <div className="section-container">
        <h2 className="section-title text-center">Bioinformatics & Computational Biology</h2>
        <p className="text-muted-foreground text-center max-w-3xl mx-auto mb-12">
          As a biotechnology graduate with dedicated bioinformatics training, I have developed foundational competencies in computational biology, 
          data analysis, and structural bioinformatics methodologies.
        </p>

        {/* Education & Training */}
        <div className="mb-12">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
              <BookOpen className="h-5 w-5 text-primary" />
            </div>
            <h3 className="text-xl font-semibold text-foreground">Bioinformatics Education & Training</h3>
          </div>
          <div className="grid md:grid-cols-3 gap-4">
            {educationAndTraining.map((item, index) => (
              <div
                key={index}
                className="bg-card rounded-xl p-5 shadow-sm border border-border card-hover"
              >
                <h4 className="font-semibold text-foreground mb-2">{item.title}</h4>
                <p className="text-sm text-primary font-medium mb-2">{item.institution}</p>
                <p className="text-sm text-muted-foreground">{item.focus}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Programming & Computational Skills */}
        <div className="mb-12">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
              <Server className="h-5 w-5 text-primary" />
            </div>
            <h3 className="text-xl font-semibold text-foreground">Programming & Computational Skills</h3>
          </div>
          <div className="grid md:grid-cols-3 gap-4">
            {programmingSkills.map((category, index) => (
              <div
                key={index}
                className="bg-card rounded-xl p-5 shadow-sm border border-border card-hover"
              >
                <div className="flex items-center gap-2 mb-4">
                  <category.icon className="h-5 w-5 text-accent" />
                  <h4 className="font-semibold text-foreground">{category.category}</h4>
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
        </div>

        {/* Bioinformatics Project */}
        <div className="mb-12">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
              <Dna className="h-5 w-5 text-primary" />
            </div>
            <h3 className="text-xl font-semibold text-foreground">Bioinformatics Projects</h3>
          </div>
          <div className="bg-card rounded-xl p-6 shadow-sm border border-border">
            <div className="flex items-start gap-4 mb-4">
              <div className="w-12 h-12 bg-accent/10 rounded-lg flex items-center justify-center flex-shrink-0">
                <Microscope className="h-6 w-6 text-accent" />
              </div>
              <div>
                <h4 className="text-lg font-semibold text-foreground mb-1">{project.title}</h4>
                <p className="text-sm text-primary font-medium">Collaborative Research Project • Cairo University</p>
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <h5 className="font-medium text-foreground mb-2">Objective</h5>
                <p className="text-sm text-muted-foreground mb-4">{project.objective}</p>

                <h5 className="font-medium text-foreground mb-2">My Contribution</h5>
                <p className="text-sm text-muted-foreground mb-4">{project.role}</p>

                <h5 className="font-medium text-foreground mb-2">Data Type</h5>
                <p className="text-sm text-muted-foreground">{project.dataType}</p>
              </div>

              <div>
                <h5 className="font-medium text-foreground mb-2">Tools & Technologies</h5>
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.tools.map((tool, index) => (
                    <span
                      key={index}
                      className="px-3 py-1 bg-primary/10 text-primary text-sm rounded-md font-medium"
                    >
                      {tool}
                    </span>
                  ))}
                </div>

                <h5 className="font-medium text-foreground mb-2">Key Outcomes</h5>
                <ul className="space-y-1.5">
                  {project.outcomes.map((outcome, index) => (
                    <li key={index} className="text-sm text-muted-foreground flex items-start gap-2">
                      <span className="text-accent mt-1">•</span>
                      <span>{outcome}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>

        {/* Analytical & Research Capabilities */}
        <div>
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
              <FlaskConical className="h-5 w-5 text-primary" />
            </div>
            <h3 className="text-xl font-semibold text-foreground">Analytical & Research Capabilities</h3>
          </div>
          <div className="grid md:grid-cols-2 gap-4">
            {analyticalCapabilities.map((capability, index) => (
              <div
                key={index}
                className="bg-card rounded-xl p-5 shadow-sm border border-border card-hover"
              >
                <h4 className="font-semibold text-foreground mb-2">{capability.title}</h4>
                <p className="text-sm text-muted-foreground">{capability.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Positioning Statement */}
        <div className="mt-12 bg-primary/5 rounded-xl p-6 border border-primary/20">
          <p className="text-center text-muted-foreground italic">
            I position myself as a junior bioinformatics-capable biotechnologist with strong fundamentals in computational biology, 
            hands-on project experience, and a commitment to continuous learning in this rapidly evolving field.
          </p>
        </div>
      </div>
    </section>
  );
};

export default BioinformaticsSection;
