export default function Skills() {
  const skillGroups = [
    {
      title: 'Frontend',
      skills: ['Angular', 'Vue.js', 'React', 'Next.js', 'JavaScript', 'ES6', 'TypeScript', 'HTML & CSS'],
      color: 'badge-primary'
    },
    {
      title: 'Backend',
      skills: ['Node.js', 'NestJS', 'Java', 'PHP', 'Laravel', 'Python', 'ASP.NET', '.NET Web APIs', 'C#'],
      color: 'badge-secondary'
    },
    {
      title: 'Databases',
      skills: ['MongoDB', 'SQL', 'MySQL', 'LINQ', 'EF Core'],
      color: 'badge-accent'
    },
    {
      title: 'DevOps / Tools',
      skills: ['Bash Script', 'Unix', 'Git'],
      color: 'badge-neutral'
    }
  ]

  return (
    <section id="skills" className="py-16 bg-base-200">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl font-bold text-center mb-12">Skills</h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {skillGroups.map((group) => (
            <div key={group.title} className="card bg-base-100">
              <div className="card-body">
                <h3 className="card-title text-xl mb-4">{group.title}</h3>
                <div className="flex flex-wrap gap-2">
                  {group.skills.map((skill) => (
                    <span key={skill} className={`badge ${group.color} badge-lg`}>
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
