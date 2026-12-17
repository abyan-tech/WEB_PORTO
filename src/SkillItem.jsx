export default function SkillItem({ skill }) {
  return (
    <li className={`skill-item ${skill.mark ? 'has-mark' : ''}`}>
      {skill.mark && (
        <span className="skill-item-mark" aria-hidden="true">
          {skill.mark}
        </span>
      )}
      <span>{skill.name}</span>
    </li>
  );
}
