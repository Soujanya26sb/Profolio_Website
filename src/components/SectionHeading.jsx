
import {
  UserRound,
  GraduationCap,
  Code2,
  BriefcaseBusiness,
  Workflow,
  FolderKanban,
  Award,
  Mail
} from "lucide-react";

const icons = {
  summary: UserRound,
  education: GraduationCap,
  skills: Code2,
  experience: BriefcaseBusiness,
  client: Workflow,
  projects: FolderKanban,
  certificates: Award,
  contact: Mail
};

export default function SectionHeading({ icon, title }) {
  const Icon = icons[icon];

  return (
    <div className="section-heading-wrap">
      <h2 className="section-title section-heading">
        <span className="section-heading-icon">
          {Icon && <Icon size={27} strokeWidth={2.2} />}
        </span>

        <span className="section-heading-text">
          {title}
        </span>
      </h2>

      <div className="section-heading-line"></div>
    </div>
  );
}
