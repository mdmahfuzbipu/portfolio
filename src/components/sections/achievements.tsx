
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { AchievementCard } from "@/components/ui/achievement-card";
import { achievements } from "@/data/achievements";

export function Achievements() {
  return (
    <section
      id="achievements"
      className="border-b border-border py-16 sm:py-24"
    >
      <Container>
        <SectionHeading
          number="07"
          label="Achievements"
          title="Milestones along the way."
          description="Selected accomplishments from academic studies, competitive programming, and practical engineering projects."
        />

        <div className="grid gap-5 md:grid-cols-2">
          {achievements.map((achievement) => (
            <AchievementCard
              key={achievement.id}
              achievement={achievement}
            />
          ))}
        </div>
      </Container>
    </section>
  );
}
