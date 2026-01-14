import { Award, Trophy, Medal, Users } from 'lucide-react';

const achievements = [
  {
    icon: Trophy,
    title: 'Top 5 Finalist – Bio I Challenge',
    organization: 'Innovators Support Fund (ISF)',
    date: 'April 2024',
    description: 'Developed a non-invasive glucose biosensor, ranking in the top 5 out of 1000+ applicants in the Proteinea Medical Biosensor Challenge.',
    color: 'text-amber-500',
    bgColor: 'bg-amber-50',
  },
  {
    icon: Medal,
    title: 'Silver Medalist – Minigem Competition',
    organization: 'Cairo University',
    date: 'September 2023',
    description: 'Led a synthetic biology project on spinal muscular atrophy, producing proteins to mitigate symptoms.',
    color: 'text-gray-400',
    bgColor: 'bg-gray-50',
  },
  {
    icon: Award,
    title: 'Finalist – 14th UGRF Competition',
    organization: 'Nile University',
    date: 'August 2022',
    description: 'Led a team of six to develop a nanocellulose-chitosan water filter for heavy metal removal.',
    color: 'text-primary',
    bgColor: 'bg-primary/5',
  },
  {
    icon: Award,
    title: 'Second Place – Junior Researcher Competition',
    organization: 'CEB',
    date: 'April 2022',
    description: 'Designed a novel concept using scorpion venom for ovarian cancer treatment.',
    color: 'text-accent',
    bgColor: 'bg-accent/10',
  },
];

const volunteering = [
  {
    title: 'Ambassador',
    organization: 'Zewail Science Festival',
    date: 'September 2022',
    description: 'Represented Zewail City of Science and Technology, facilitating public engagement.',
  },
  {
    title: 'Organizer & Facilitator',
    organization: 'Science Land Social Enterprise',
    date: 'November 2022',
    description: 'Delivered public science education and interactive workshops.',
  },
  {
    title: 'Molecular Biology Lab Assistant',
    organization: 'Cairo University',
    date: 'October 2023',
    description: 'Guided students in applying molecular biology techniques.',
  },
  {
    title: 'Psychological Support Volunteer',
    organization: "Children's Cancer Hospital Egypt 57357",
    date: 'October 2023',
    description: 'Provided emotional support to children undergoing cancer treatment.',
  },
];

const AchievementsSection = () => {
  return (
    <section id="achievements" className="py-20 bg-background">
      <div className="section-container">
        <h2 className="section-title text-center">Awards & Achievements</h2>

        {/* Awards Grid */}
        <div className="grid md:grid-cols-2 gap-6 max-w-5xl mx-auto mb-16">
          {achievements.map((achievement, index) => (
            <div
              key={index}
              className="bg-card rounded-xl p-6 shadow-sm border border-border card-hover"
            >
              <div className="flex items-start gap-4">
                <div className={`w-12 h-12 ${achievement.bgColor} rounded-lg flex items-center justify-center flex-shrink-0`}>
                  <achievement.icon className={`h-6 w-6 ${achievement.color}`} />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-foreground mb-1">
                    {achievement.title}
                  </h3>
                  <p className="text-sm text-primary font-medium mb-1">
                    {achievement.organization}
                  </p>
                  <p className="text-xs text-muted-foreground mb-3">{achievement.date}</p>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {achievement.description}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Volunteering */}
        <div className="max-w-4xl mx-auto">
          <h3 className="text-xl font-semibold text-foreground mb-6 flex items-center gap-2 justify-center">
            <Users className="h-5 w-5 text-accent" />
            Volunteering & Leadership
          </h3>
          <div className="grid sm:grid-cols-2 gap-4">
            {volunteering.map((vol, index) => (
              <div
                key={index}
                className="bg-card rounded-lg p-5 border border-border card-hover"
              >
                <h4 className="font-semibold text-foreground mb-1">{vol.title}</h4>
                <p className="text-sm text-primary font-medium mb-1">{vol.organization}</p>
                <p className="text-xs text-muted-foreground mb-2">{vol.date}</p>
                <p className="text-sm text-muted-foreground">{vol.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default AchievementsSection;