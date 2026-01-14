import { Target, BookOpen, FlaskConical } from 'lucide-react';

const AboutSection = () => {
  return (
    <section id="about" className="py-20 bg-background">
      <div className="section-container">
        <h2 className="section-title text-center">About Me</h2>
        
        <div className="max-w-4xl mx-auto">
          <p className="text-lg text-foreground/80 leading-relaxed mb-12 text-center">
            I am a recent graduate in Biotechnology and Biomolecular Chemistry from Cairo University 
            with a strong academic foundation (GPA: 3.52) and hands-on experience in molecular diagnostics, 
            genetic analysis, and bioinformatics. My background spans molecular biology techniques, 
            next-generation sequencing, and research project leadership.
          </p>

          <div className="grid md:grid-cols-3 gap-8">
            {/* Academic Background */}
            <div className="bg-card rounded-xl p-6 shadow-sm border border-border card-hover">
              <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                <BookOpen className="h-6 w-6 text-primary" />
              </div>
              <h3 className="text-lg font-semibold text-foreground mb-2">Academic Background</h3>
              <p className="text-muted-foreground text-sm leading-relaxed">
                B.Sc. in Biotechnology and Biomolecular Chemistry from Faculty of Science, 
                Cairo University. Strong foundation in molecular biology, genetics, and biochemistry.
              </p>
            </div>

            {/* Specialization */}
            <div className="bg-card rounded-xl p-6 shadow-sm border border-border card-hover">
              <div className="w-12 h-12 bg-accent/10 rounded-lg flex items-center justify-center mb-4">
                <FlaskConical className="h-6 w-6 text-accent" />
              </div>
              <h3 className="text-lg font-semibold text-foreground mb-2">Specialization</h3>
              <p className="text-muted-foreground text-sm leading-relaxed">
                Molecular diagnostics, NGS data analysis, bioinformatics pipelines, and immunological 
                research with focus on translational applications.
              </p>
            </div>

            {/* Career Objective */}
            <div className="bg-card rounded-xl p-6 shadow-sm border border-border card-hover">
              <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                <Target className="h-6 w-6 text-primary" />
              </div>
              <h3 className="text-lg font-semibold text-foreground mb-2">Career Objective</h3>
              <p className="text-muted-foreground text-sm leading-relaxed">
                To contribute to innovative research and diagnostics in academic, clinical, or 
                industrial settings while advancing molecular biology and genomics applications.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;