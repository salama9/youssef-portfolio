import { GraduationCap, FileText } from 'lucide-react';

const EducationSection = () => {
  return (
    <section id="education" className="py-20 bg-section-alt">
      <div className="section-container">
        <h2 className="section-title text-center">Education</h2>

        <div className="max-w-3xl mx-auto">
          {/* Degree Card */}
          <div className="bg-card rounded-xl p-8 shadow-sm border border-border">
            <div className="flex items-start gap-4">
              <div className="w-14 h-14 bg-primary rounded-lg flex items-center justify-center flex-shrink-0">
                <GraduationCap className="h-7 w-7 text-primary-foreground" />
              </div>
              <div className="flex-1">
                <h3 className="text-xl font-bold text-foreground mb-1">
                  Bachelor of Science in Biotechnology and Biomolecular Chemistry
                </h3>
                <p className="text-primary font-medium mb-2">
                  Faculty of Science, Cairo University
                </p>
                <div className="flex flex-wrap gap-4 text-sm text-muted-foreground mb-4">
                  <span>September 2021 – July 2025</span>
                  <span className="font-semibold text-accent">GPA: 3.52</span>
                </div>

                {/* Graduation Project */}
                <div className="mt-6 p-4 bg-section-alt rounded-lg border border-border">
                  <div className="flex items-center gap-2 mb-2">
                    <FileText className="h-4 w-4 text-primary" />
                    <h4 className="font-semibold text-foreground">Graduation Project</h4>
                  </div>
                  <p className="text-sm font-medium text-foreground mb-2">
                    Differential Immune Response Across Gender During Murine Schistosomiasis
                  </p>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    This study utilized flow cytometry to compare immune responses in male and female 
                    mice during acute schistosomiasis. The results highlight sex-based differences in 
                    immunity and the need for gender-specific approaches in schistosomiasis intervention design.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Publications */}
          <div className="mt-8">
            <h3 className="text-lg font-semibold text-foreground mb-4 flex items-center gap-2">
              <FileText className="h-5 w-5 text-primary" />
              Publications
            </h3>
            <div className="space-y-4">
              <div className="bg-card rounded-lg p-5 border border-border">
                <p className="text-sm text-foreground mb-2">
                  <span className="font-medium">Salama, Y. W.</span>, Abd‑Ellatef, G. F., Hathout, A., et al. (2024). 
                  <em> Nanotechnology as a New Revolution for Cancer Therapy.</em>
                </p>
                <p className="text-xs text-muted-foreground">
                  Journal of Clinical Research and Reports, 16(4). 
                  <a 
                    href="https://doi.org/10.31579/2690-1919/401" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="text-accent hover:underline ml-1"
                  >
                    DOI: 10.31579/2690‑1919/401
                  </a>
                </p>
              </div>
              <div className="bg-card rounded-lg p-5 border border-border">
                <p className="text-sm text-foreground mb-2">
                  Abdelmawgood, I. A., <span className="font-medium">Salama, Y. W.</span>, et al. (Under Review). 
                  <em> Role of Hydroxybenzoic Acids in the Management of Inflammatory Diseases: 
                  Pathophysiological Insights and Therapeutic Approaches.</em>
                </p>
                <p className="text-xs text-muted-foreground">
                  Inflammation Research (IR)
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default EducationSection;